import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CancelBookingQuoteResponseSchema,
  CancelBookingResponseSchema,
  CancellationReasonsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const bookingsRouter = t.router({
  getBookingsCancelReasons: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CancellationReasonsResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookingsBookingReferenceCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'booking-reference': Schema.String,
          reasonCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Machine-interpretable identification code for this cancellation reason, retrieved from [cancellationReasons](#operation/cancellationReasons)',
              jsonSchemaExamples: ['Customer_Service.I_canceled_my_entire_trip'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CancelBookingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookingsBookingReferenceCancelQuote: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'booking-reference': Schema.String })))
    .output(Schema.toStandardSchemaV1(CancelBookingQuoteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
