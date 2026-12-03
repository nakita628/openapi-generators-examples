import { os } from '@orpc/server'
import { CreditNoteCreatedEventSchema } from '../components'

export const postCreditNoteCreated = os
  .route({
    method: 'POST',
    path: '/credit_note_created',
    summary: 'Triggered when a credit note is created.',
    description: 'Triggered when a credit note is created.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CreditNoteCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
