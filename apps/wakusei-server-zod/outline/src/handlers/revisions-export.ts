import { os } from '@orpc/server'
import * as z from 'zod'
import { FileOperationSchema } from '../components'

export const postRevisionsExport = os
  .route({
    method: 'POST',
    path: '/revisions.export',
    tags: ['Revisions'],
    summary: 'Export a revision',
    description:
      'Triggers an export of a single revision to a file. The endpoint returns a `FileOperation` that can be queried to track the progress of the export and get the url for the final file.',
  })
  .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the revision.' }) }))
  .output(
    z.object({
      data: z.object({ fileOperation: FileOperationSchema.exactOptional() }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
