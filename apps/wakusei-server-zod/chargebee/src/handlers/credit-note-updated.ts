import { os } from '@orpc/server'
import { CreditNoteUpdatedEventSchema } from '../components'

export const postCreditNoteUpdated = os
  .route({
    method: 'POST',
    path: '/credit_note_updated',
    summary: 'Triggered when a credit note is updated.',
    description: 'Triggered when a credit note is updated.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CreditNoteUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
