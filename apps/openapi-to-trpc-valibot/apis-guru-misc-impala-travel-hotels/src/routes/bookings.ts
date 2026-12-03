import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BookingRequestSchema,
  BookingSchema,
  PaginationSchema,
  PersonInfoSchema,
  UpdateBookingRequestSchema,
  UpdateBookingVersionAtTimestampSchema,
} from '../components'

const t = initTRPC.create()

export const bookingsRouter = t.router({
  getBookings: t.procedure
    .input(
      v.object({
        start: v.optional(v.object({})),
        end: v.optional(v.object({})),
        created: v.optional(v.object({})),
        updated: v.optional(v.object({})),
        size: v.optional(v.number(), 100),
        offset: v.optional(v.number(), 0),
        sortBy: v.pipe(
          v.optional(v.string(), 'createdAt:asc'),
          v.metadata({ examples: ['createdAt:desc,updatedAt:asc'] }),
        ),
      }),
    )
    .output(v.object({ data: v.array(BookingSchema), pagination: PaginationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookings: t.procedure
    .input(BookingRequestSchema)
    .output(BookingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookingsBookingId: t.procedure
    .input(v.object({ bookingId: v.string() }))
    .output(BookingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBookingsBookingId: t.procedure
    .input(v.object({ bookingId: v.string(), body: UpdateBookingRequestSchema }))
    .output(BookingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBookingsBookingId: t.procedure
    .input(v.object({ bookingId: v.string() }))
    .output(BookingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBookingsBookingIdBookingContact: t.procedure
    .input(
      v.object({
        bookingId: v.string(),
        bookingContact: PersonInfoSchema,
        updateBookingVersionAtTimestamp: UpdateBookingVersionAtTimestampSchema,
      }),
    )
    .output(BookingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
