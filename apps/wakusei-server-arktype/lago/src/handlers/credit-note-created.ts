import { os } from '@orpc/server'
import { type } from 'arktype'
import { CreditNoteExtendedObjectSchema } from '../components'

export const postCreditNoteCreated = os
  .route({
    method: 'POST',
    path: '/credit_note_created',
    summary: 'A new credit note has been created',
    description: 'A new credit note has been created',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'credit_note.created'",
      object_type: "'credit_note'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      credit_note: CreditNoteExtendedObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
