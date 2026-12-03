import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'format?': "'outline-markdown' | 'json' | 'html' | 'okf'",
      'includeAttachments?': type('boolean').describe(
        'Whether to include attachments in the export.',
      ),
      'includePrivate?': type('boolean').describe(
        'Whether to include private collections in the export.',
      ),
    }),
  )
  .output(type({ 'data?': type({ 'fileOperation?': FileOperationSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
