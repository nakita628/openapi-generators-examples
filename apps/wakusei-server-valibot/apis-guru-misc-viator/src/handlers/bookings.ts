import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CancelBookingQuoteResponseSchema,
  CancelBookingResponseSchema,
  CancellationReasonsResponseSchema,
} from '../components'

export const getBookingsCancelReasons = os
  .route({
    method: 'GET',
    path: '/bookings/cancel-reasons',
    tags: ['Booking services'],
    summary: '/bookings/cancel-reasons',
    description:
      'Retrieves a dictionary of unique identification codes (`cancellationReasonCode`) and their associated natural-language descriptions (`cancellationReasonText`).\n\nFor information on how to use this service, see: [Cancellation API workflow](#section/Common-workflows-and-data-validation/Cancellation-API-workflow)\n\n**Note**: \n\n  * This service &lt;u&gt;requires&lt;/u&gt; [exp-api-key](#section/Authentication/exp-api-key) to be included as a header parameter. Please speak to your account manager if you have not yet been issued an exp-api-key.\n  * The base URL for the server for this endpoint is different from the older endpoints described in this document. Use `https://api.sandbox.viator.com/partner/cancel-reasons`\n',
    successDescription: 'Success',
  })
  .output(v.array(CancellationReasonsResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBookingsBookingReferenceCancel = os
  .route({
    method: 'POST',
    path: '/bookings/{booking-reference}/cancel',
    tags: ['Booking services'],
    summary: '/bookings/{booking-reference}/cancel',
    description:
      'Submits a cancellation request for the specified booking\n\nFor information on how to use this service, see: [Cancellation API workflow](#section/Common-workflows-and-data-validation/Cancellation-API-workflow)\n\n**Note**: \n\n  * This service &lt;u&gt;requires&lt;/u&gt; [exp-api-key](#section/Authentication/exp-api-key) to be included as a header parameter. Please speak to your account manager if you have not yet been issued an exp-api-key.\n  * The base URL for the server for this endpoint is different from the older endpoints described in this document. Use `https://api.sandbox.viator.com/partner/bookings/{booking-reference}/cancel`\n',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBookingsBookingReferenceCancelQuote = os
  .route({
    method: 'GET',
    path: '/bookings/{booking-reference}/cancel-quote',
    tags: ['Booking services'],
    summary: '/bookings/{booking-reference}/cancel-quote',
    description:
      'Retrieves a quote for the cancellation of a booking\n\nFor information on how to use this service, see: [Cancellation API workflow](#section/Common-workflows-and-data-validation/Cancellation-API-workflow)\n\n**Note**: \n\n  * This service &lt;u&gt;requires&lt;/u&gt; [exp-api-key](#section/Authentication/exp-api-key) to be included as a header parameter. Please speak to your account manager if you have not yet been issued an exp-api-key.\n  * The base URL for the server for this endpoint is different from the older endpoints described in this document. Use `https://api.sandbox.viator.com/partner/bookings/{booking-reference}/cancel-quote`\n',
    successDescription: 'Success',
  })
  .input(v.object({ 'booking-reference': v.string() }))
  .output(CancelBookingQuoteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
