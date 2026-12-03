import { os } from '@orpc/server'
import * as z from 'zod'
import { RevisionSchema } from '../components'

export const postRevisionsUpdate = os
  .route({
    method: 'POST',
    path: '/revisions.update',
    tags: ['Revisions'],
    summary: 'Update a revision',
    description:
      'Update the details of a revision. Currently only the name of the revision can be changed, which is used to label significant versions of a document.',
  })
  .input(
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the revision.' }),
      name: z
        .string()
        .max(255)
        .nullable()
        .meta({ description: 'The name of the revision, or `null` to remove an existing name.' }),
    }),
  )
  .output(z.object({ data: RevisionSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
