/* eslint-disable @typescript-eslint/no-explicit-any */
// Stub engine — every service call resolves to an empty array. Used for
// engine aliases the current site does NOT use (e.g. an ecommerce site
// stubbing @kodagen/booking-engine to satisfy shared admin imports).

type ServiceFn = (...args: any[]) => Promise<any[]>;

export const services: Record<string, ServiceFn> = new Proxy(
  {} as Record<string, ServiceFn>,
  {
    get() {
      return async () => [];
    },
  },
);

export type BookingState = string;
export type Booking = any;
export type ContactSource = string;
export type ContactStatus = string;
export type ActivityType = string;
export type EventStatus = string;
export type TicketStatus = string;
export type TicketPriority = string;
export type RegistrationStatus = string;
