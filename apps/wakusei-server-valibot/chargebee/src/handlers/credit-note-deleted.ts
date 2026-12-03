import { os } from '@orpc/server'
import { CreditNoteDeletedEventSchema } from '../components'

export const postCreditNoteDeleted = os
  .route({
    method: 'POST',
    path: '/credit_note_deleted',
    summary: 'Triggered when a credit note is deleted.',
    description: 'Triggered when a credit note is deleted.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CreditNoteDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
