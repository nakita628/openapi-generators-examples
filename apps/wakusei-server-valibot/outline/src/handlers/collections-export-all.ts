import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      format: v.optional(v.picklist(['outline-markdown', 'json', 'html', 'okf'])),
      includeAttachments: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Whether to include attachments in the export.'),
      ),
      includePrivate: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Whether to include private collections in the export.'),
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.partial(v.object({ fileOperation: FileOperationSchema })) })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
