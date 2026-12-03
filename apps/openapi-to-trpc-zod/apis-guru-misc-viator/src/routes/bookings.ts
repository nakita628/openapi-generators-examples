import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CancelBookingQuoteResponseSchema,
  CancelBookingResponseSchema,
  CancellationReasonsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const bookingsRouter = t.router({
  getBookingsCancelReasons: t.procedure
    .output(z.array(CancellationReasonsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookingsBookingReferenceCancel: t.procedure
    .input(
      z.object({
        'booking-reference': z.string(),
        reasonCode: z
          .string()
          .meta({
            description:
              'Machine-interpretable identification code for this cancellation reason, retrieved from [cancellationReasons](#operation/cancellationReasons)',
            examples: ['Customer_Service.I_canceled_my_entire_trip'],
          })
          .exactOptional(),
      }),
    )
    .output(CancelBookingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookingsBookingReferenceCancelQuote: t.procedure
    .input(z.object({ 'booking-reference': z.string() }))
    .output(CancelBookingQuoteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
