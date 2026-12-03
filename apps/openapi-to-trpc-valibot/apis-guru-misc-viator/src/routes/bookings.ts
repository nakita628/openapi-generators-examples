import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CancelBookingQuoteResponseSchema,
  CancelBookingResponseSchema,
  CancellationReasonsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const bookingsRouter = t.router({
  getBookingsCancelReasons: t.procedure
    .output(v.array(CancellationReasonsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookingsBookingReferenceCancel: t.procedure
    .input(
      v.object({
        'booking-reference': v.string(),
        reasonCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Machine-interpretable identification code for this cancellation reason, retrieved from [cancellationReasons](#operation/cancellationReasons)',
            ),
            v.metadata({ examples: ['Customer_Service.I_canceled_my_entire_trip'] }),
          ),
        ),
      }),
    )
    .output(CancelBookingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookingsBookingReferenceCancelQuote: t.procedure
    .input(v.object({ 'booking-reference': v.string() }))
    .output(CancelBookingQuoteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
