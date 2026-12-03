import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      webhook_type: z.literal('credit_note.created'),
      object_type: z.literal('credit_note'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      credit_note: CreditNoteExtendedObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
