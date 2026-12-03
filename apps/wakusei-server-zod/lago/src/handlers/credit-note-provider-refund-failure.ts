import { os } from '@orpc/server'
import * as z from 'zod'
import { CreditNotePaymentProviderRefundErrorSchema } from '../components'

export const postCreditNoteProviderRefundFailure = os
  .route({
    method: 'POST',
    path: '/credit_note_provider_refund_failure',
    summary: 'The refund of a credit note has failed on a payment provider',
    description: 'The refund of a credit note has failed on a payment provider',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('credit_note.refund_failure'),
      object_type: z.literal('credit_note_payment_provider_refund_error'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      credit_note_payment_provider_refund_error: CreditNotePaymentProviderRefundErrorSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
