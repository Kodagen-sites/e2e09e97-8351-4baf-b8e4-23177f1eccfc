import { FK_COL, KODAGEN_SCHEMA, BOOKING_SCHEMA, withSchema } from '@/lib/db-scope';
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getCurrentSite } from "@/lib/site-scope";
import { services } from "@kodagen/booking-engine";
import { loadSiteConfigFromDB } from "@/lib/load-site-config";
import { getSidebarCounts } from "@/lib/admin-counts";
import { getIndustryModule } from "@/lib/admin-types";
import type { Booking, Inquiry } from "@/lib/admin-types";
import DashboardView, { type DashboardData, type OrderLite } from "./dashboard-view";


const stateToStatus: Record<string, Booking["status"]> = {
  pending:   "pending",
  confirmed: "confirmed",
  active:    "checked_in",
  completed: "checked_out",
  cancelled: "cancelled",
  no_show:   "no_show",
};

// Order states that mean money changed hands (public.orders enum + engine
// transition states — three vocabularies exist in the wild, accept them all).
const PAID_ORDER_STATES = new Set(["paid", "preparing", "ready", "processing", "shipped", "delivered", "completed"]);

function startOfDay(d = new Date()) { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; }
function addDays(d: Date, n: number) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }

function timeAgo(d: Date): string {
  const sec = Math.max(1, Math.round((Date.now() - d.getTime()) / 1000));
  if (sec < 60) return `${sec}s ago`;
  const min = Math.round(sec / 60);
  if (min < 60) return `${min} min ago`;
  const hr = Math.round(min / 60);
  if (hr < 24) return `${hr} hour${hr === 1 ? "" : "s"} ago`;
  const day = Math.round(hr / 24);
  if (day === 1) return "Yesterday";
  if (day < 7) return `${day} days ago`;
  const wk = Math.round(day / 7);
  return `${wk} week${wk === 1 ? "" : "s"} ago`;
}

export default async function DashboardPage() {
  const ctx = await getCurrentSite();
  if (!ctx) redirect("/admin/login");

  // Authenticated cookie client — inquiries read via member RLS; engine reads
  // (booking or catalog) that this site doesn't use return empty under RLS
  // rather than erroring, so the dashboard renders without a service key.
  const supabase = await createClient();

  const today = startOfDay();
  const weekAgo = addDays(today, -7);
  const tomorrow = addDays(today, 1);

  const [
    allBookings, resources, customers, config, counts,
    { data: txRows }, { data: inquiryRows },
    { data: orderRows }, { data: productRows }, { data: orderTxRows },
  ] = await Promise.all([
    services.listBookings(supabase, ctx.siteId, { limit: 500 }),
    services.listResources(supabase, ctx.siteId),
    services.listCustomers(supabase, ctx.siteId, { limit: 500 }),
    loadSiteConfigFromDB(ctx.site.slug),
    getSidebarCounts(ctx.siteId),
    withSchema(supabase, BOOKING_SCHEMA).from("transactions")
      .select("amount_cents, status, created_at")
      .eq(FK_COL, ctx.siteId)
      .eq("status", "succeeded")
      .order("created_at", { ascending: false })
      .limit(500),
    withSchema(supabase, KODAGEN_SCHEMA).from("inquiries")
      .select("id, name, status, created_at")
      .eq(FK_COL, ctx.siteId)
      .eq("status", "new")
      .order("created_at", { ascending: false })
      .limit(50),
    // Catalog engine (public schema) — empty for booking sites under RLS.
    supabase.from("orders")
      .select("id, guest_name, items, total, notes, status, paid_at, created_at")
      .eq(FK_COL, ctx.siteId)
      .order("created_at", { ascending: false })
      .limit(200),
    supabase.from("products")
      .select("id, stock_quantity, in_stock, is_published")
      .eq(FK_COL, ctx.siteId)
      .limit(1000),
    supabase.from("transactions")
      .select("amount_cents, status, created_at")
      .eq(FK_COL, ctx.siteId)
      .eq("status", "succeeded")
      .order("created_at", { ascending: false })
      .limit(500),
  ]);

  const industryMod = getIndustryModule(config);
  const mode: DashboardData["mode"] = industryMod === "catalog" ? "catalog" : "booking";

  type ResRow = { id: string; type?: string; name?: string; attributes?: Record<string, unknown> };
  type CustRow = { id: string; full_name?: string; email?: string; phone?: string };
  const resourceById = new Map((resources as ResRow[]).map((r) => [r.id, r] as const));
  const customerById = new Map((customers as CustRow[]).map((c) => [c.id, c] as const));

  const mapBooking = (b: typeof allBookings[number]): Booking => {
    const resource = resourceById.get(b.resource_id);
    const customer = b.customer_id ? customerById.get(b.customer_id) : null;
    const checkIn = new Date(b.start_at);
    const checkOut = new Date(b.end_at);
    const nights = Math.max(1, Math.round((checkOut.getTime() - checkIn.getTime()) / 86_400_000));
    const fields = (b.fields ?? {}) as Record<string, unknown>;
    return {
      id: b.reference,
      guestName: (typeof fields.guest_name === "string" ? fields.guest_name : null) ?? customer?.full_name ?? "Walk-in guest",
      guestEmail: (typeof fields.guest_email === "string" ? fields.guest_email : null) ?? customer?.email ?? "",
      guestPhone: (typeof fields.guest_phone === "string" ? fields.guest_phone : null) ?? customer?.phone ?? "",
      roomType: resource?.type ?? "—",
      resourceId: b.resource_id,
      roomNumber: resource?.name ?? b.resource_id.slice(0, 6).toUpperCase(),
      checkIn: b.start_at,
      checkOut: b.end_at,
      nights,
      guests: b.guest_count,
      totalPrice: Math.round(b.total_cents / 100),
      status: stateToStatus[b.state] ?? "confirmed",
      specialRequests: typeof fields.special_requests === "string" ? fields.special_requests : undefined,
      bookingType: (() => {
        const attrs = (resource?.attributes ?? {}) as Record<string, unknown>;
        return attrs.category === "event" ? "event" as const : "room" as const;
      })(),
      paymentStatus: "unpaid" as const,
      createdAt: b.created_at,
    };
  };

  const all = allBookings.map(mapBooking);
  // Recent bookings sorted by created date (newest first)
  const recentBookings = [...all].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)).slice(0, 8);
  const currentGuests = all.filter((b) => b.status === "checked_in");

  const todaysBookings = allBookings.filter((b) => {
    const s = new Date(b.created_at);
    return s >= today && s < tomorrow;
  });

  // ── Catalog engine mapping ──
  type OrderRow = { id: string; guest_name: string | null; items: unknown; total: number | string; notes: string | null; status: string | null; paid_at: string | null; created_at: string };
  const orders = (orderRows ?? []) as OrderRow[];
  const mapOrder = (o: OrderRow): OrderLite => ({
    id: String(o.id),
    reference: String(o.id).slice(0, 8).toUpperCase(),
    customerName: o.guest_name || "Guest",
    totalCents: Number(o.total) || 0,
    status: o.status || "pending",
    itemCount: Array.isArray(o.items) ? o.items.length : 0,
    paid: Boolean(o.paid_at) || PAID_ORDER_STATES.has(o.status ?? ""),
    createdAt: o.created_at,
  });
  const recentOrders = orders.slice(0, 8).map(mapOrder);
  const ordersToday = orders.filter((o) => {
    const s = new Date(o.created_at);
    return s >= today && s < tomorrow;
  }).length;
  const paidOrders = orders.filter((o) => Boolean(o.paid_at) || PAID_ORDER_STATES.has(o.status ?? ""));
  const products = (productRows ?? []) as { id: string; stock_quantity: number | null; in_stock: boolean | null; is_published: boolean | null }[];
  const lowStock = products.filter((p) => p.in_stock === false || (typeof p.stock_quantity === "number" && p.stock_quantity <= 3)).length;

  // Revenue: the engine-appropriate transactions table; catalog falls back to
  // paid orders when no transaction rows landed (older webhook paths).
  type TxRow = { amount_cents: number; created_at: string };
  const revenueTx = (mode === "catalog" ? (orderTxRows ?? []) : (txRows ?? [])) as TxRow[];
  let totalRevenue = revenueTx.reduce((sum: number, t: TxRow) => sum + Math.round(t.amount_cents / 100), 0);
  let revenueToday = revenueTx
    .filter((t: TxRow) => new Date(t.created_at) >= today && new Date(t.created_at) < tomorrow)
    .reduce((sum: number, t: TxRow) => sum + Math.round(t.amount_cents / 100), 0);
  if (mode === "catalog" && revenueTx.length === 0 && paidOrders.length > 0) {
    totalRevenue = paidOrders.reduce((sum, o) => sum + Math.round((Number(o.total) || 0) / 100), 0);
    revenueToday = paidOrders
      .filter((o) => { const s = new Date(o.paid_at ?? o.created_at); return s >= today && s < tomorrow; })
      .reduce((sum, o) => sum + Math.round((Number(o.total) || 0) / 100), 0);
  }

  // 7-day charts — bookings or orders, by created date
  const bookings7d: number[] = new Array(7).fill(0);
  const revenue7d: number[] = new Array(7).fill(0);
  const volumeRows7d: { created_at: string }[] = mode === "catalog" ? orders : allBookings;
  for (const b of volumeRows7d) {
    const s = new Date(b.created_at);
    const dayIndex = Math.floor((s.getTime() - weekAgo.getTime()) / 86_400_000);
    if (dayIndex >= 0 && dayIndex < 7) {
      bookings7d[dayIndex] += 1;
    }
  }
  for (const t of revenueTx) {
    const s = new Date(t.created_at as string);
    const dayIndex = Math.floor((s.getTime() - weekAgo.getTime()) / 86_400_000);
    if (dayIndex >= 0 && dayIndex < 7) {
      revenue7d[dayIndex] += Math.round((t.amount_cents as number) / 100);
    }
  }

  // New unread inquiries
  const newInquiryCount = (inquiryRows ?? []).length;

  const activityFeed = mode === "catalog"
    ? recentOrders.slice(0, 10).map((o) => {
        const colorByStatus: Record<string, string> = {
          pending: "#f59e0b", paid: "#22c55e", preparing: "#3b82f6", processing: "#3b82f6",
          ready: "#a855f7", shipped: "#a855f7", delivered: "#64748b", completed: "#64748b", cancelled: "#ef4444",
        };
        const verb = o.status === "cancelled" ? "cancelled order"
          : o.paid ? "paid for order" : "placed order";
        return {
          text: `${o.customerName} ${verb} ${o.reference} (${o.itemCount} item${o.itemCount === 1 ? "" : "s"})`,
          time: timeAgo(new Date(o.createdAt)),
          color: colorByStatus[o.status] ?? "#64748b",
        };
      })
    : recentBookings.slice(0, 10).map((b) => {
        const colorByStatus: Record<string, string> = {
          confirmed:   "#22c55e",
          pending:     "#f59e0b",
          checked_in:  "#3b82f6",
          checked_out: "#64748b",
          cancelled:   "#ef4444",
        };
        const ago = timeAgo(new Date(b.createdAt));
        const isEvent = b.bookingType === "event";
        const verb = b.status === "checked_in"
          ? `checked in to ${b.roomType}`
          : b.status === "checked_out"
            ? `completed check-out`
            : b.status === "cancelled"
              ? `cancelled their booking`
              : isEvent
                ? `booked ${b.roomType} (event)`
                : `booked ${b.roomType}`;
        return {
          text: `${b.guestName} ${verb}`,
          time: ago,
          color: colorByStatus[b.status] ?? "#64748b",
        };
      });

  const data: DashboardData = {
    mode,
    recentBookings,
    currentGuests,
    recentOrders,
    newInquiries: [],
    stats: {
      totalRevenue,
      revenueToday,
      bookingsToday: mode === "catalog" ? ordersToday : todaysBookings.length,
      pageViews: 0,
      newInquiries: newInquiryCount,
      conversionRate: 0,
      paidOrders: paidOrders.length,
      productCount: products.length,
      lowStock,
    },
    charts: {
      revenue7d,
      bookings7d,
      pageViews7d: new Array(7).fill(0),
      inquiries7d: new Array(7).fill(0),
    },
    activityFeed,
  };

  return <DashboardView data={data} config={config} counts={counts} />;
}
