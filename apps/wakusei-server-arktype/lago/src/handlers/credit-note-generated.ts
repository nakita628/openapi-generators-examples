import { os } from '@orpc/server'
import { type } from 'arktype'
import { CreditNoteExtendedObjectSchema } from '../components'

export const postCreditNoteGenerated = os
  .route({
    method: 'POST',
    path: '/credit_note_generated',
    summary: 'A new credit note PDF has been generated',
    description: 'A new credit note PDF has been generated',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'credit_note.generated'",
      object_type: "'credit_note'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      credit_note: CreditNoteExtendedObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
