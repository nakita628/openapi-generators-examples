import { os } from '@orpc/server'
import { CreditNoteCreatedWithBackdatingEventSchema } from '../components'

export const postCreditNoteCreatedWithBackdating = os
  .route({
    method: 'POST',
    path: '/credit_note_created_with_backdating',
    summary:
      'Triggered when a credit note is created such that generated_at is a value in the past.',
    description:
      'Triggered when a credit note is created such that generated_at is a value in the past.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CreditNoteCreatedWithBackdatingEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
