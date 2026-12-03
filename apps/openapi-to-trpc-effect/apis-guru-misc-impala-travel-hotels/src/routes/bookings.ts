import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(Schema.Struct({})),
          end: Schema.optionalKey(Schema.Struct({})),
          created: Schema.optionalKey(Schema.Struct({})),
          updated: Schema.optionalKey(Schema.Struct({})),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          offset: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          sortBy: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('createdAt:asc')),
          ).annotate({ jsonSchemaExamples: ['createdAt:desc,updatedAt:asc'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(BookingSchema), pagination: PaginationSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookings: t.procedure
    .input(Schema.toStandardSchemaV1(BookingRequestSchema))
    .output(Schema.toStandardSchemaV1(BookingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookingsBookingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookingId: Schema.String })))
    .output(Schema.toStandardSchemaV1(BookingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBookingsBookingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ bookingId: Schema.String, body: UpdateBookingRequestSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBookingsBookingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookingId: Schema.String })))
    .output(Schema.toStandardSchemaV1(BookingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBookingsBookingIdBookingContact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookingId: Schema.String,
          bookingContact: PersonInfoSchema,
          updateBookingVersionAtTimestamp: UpdateBookingVersionAtTimestampSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
