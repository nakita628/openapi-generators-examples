import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      webhook_type: "'credit_note.refund_failure'",
      object_type: "'credit_note_payment_provider_refund_error'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      credit_note_payment_provider_refund_error: CreditNotePaymentProviderRefundErrorSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
