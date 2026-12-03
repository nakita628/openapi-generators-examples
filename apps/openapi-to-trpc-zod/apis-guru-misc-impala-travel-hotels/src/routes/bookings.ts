import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        start: z.object({}).exactOptional(),
        end: z.object({}).exactOptional(),
        created: z.object({}).exactOptional(),
        updated: z.object({}).exactOptional(),
        size: z.number().default(100).exactOptional(),
        offset: z.number().default(0).exactOptional(),
        sortBy: z
          .string()
          .default('createdAt:asc')
          .meta({ examples: ['createdAt:desc,updatedAt:asc'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(BookingSchema), pagination: PaginationSchema }))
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
    .input(z.object({ bookingId: z.string() }))
    .output(BookingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBookingsBookingId: t.procedure
    .input(z.object({ bookingId: z.string(), body: UpdateBookingRequestSchema }))
    .output(BookingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBookingsBookingId: t.procedure
    .input(z.object({ bookingId: z.string() }))
    .output(BookingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBookingsBookingIdBookingContact: t.procedure
    .input(
      z.object({
        bookingId: z.string(),
        bookingContact: PersonInfoSchema,
        updateBookingVersionAtTimestamp: UpdateBookingVersionAtTimestampSchema,
      }),
    )
    .output(BookingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
