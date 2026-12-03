import { os } from '@orpc/server'
import * as z from 'zod'
import { RevisionDetailSchema } from '../components'

export const postRevisionsInfo = os
  .route({
    method: 'POST',
    path: '/revisions.info',
    tags: ['Revisions'],
    summary: 'Retrieve a revision',
    description:
      'A revision is a snapshot of a document at a specific point in time. This endpoint allows you to retrieve a specific version of a document by its unique identifier.',
  })
  .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the revision.' }) }))
  .output(z.object({ data: RevisionDetailSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
