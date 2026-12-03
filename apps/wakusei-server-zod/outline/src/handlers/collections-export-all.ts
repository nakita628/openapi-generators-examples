import { os } from '@orpc/server'
import * as z from 'zod'
import { FileOperationSchema } from '../components'

export const postCollectionsExportAll = os
  .route({
    method: 'POST',
    path: '/collections.export_all',
    tags: ['Collections'],
    summary: 'Export all collections',
    description:
      'Triggers a bulk export of multiple collections and their documents. The endpoint returns a `FileOperation` that can be queried through the fileOperations endpoint to track the progress of the export and get the url for the final file.',
  })
  .input(
    z.object({
      format: z.enum(['outline-markdown', 'json', 'html', 'okf']).exactOptional(),
      includeAttachments: z
        .boolean()
        .default(true)
        .meta({ description: 'Whether to include attachments in the export.' })
        .exactOptional(),
      includePrivate: z
        .boolean()
        .default(true)
        .meta({ description: 'Whether to include private collections in the export.' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.object({ fileOperation: FileOperationSchema.exactOptional() }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
