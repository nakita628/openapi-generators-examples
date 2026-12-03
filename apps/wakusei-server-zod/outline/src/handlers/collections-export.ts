import { os } from '@orpc/server'
import * as z from 'zod'
import { FileOperationSchema } from '../components'

export const postCollectionsExport = os
  .route({
    method: 'POST',
    path: '/collections.export',
    tags: ['Collections'],
    summary: 'Export a collection',
    description:
      'Triggers a bulk export of the collection in markdown format and their attachments. If documents are nested then they will be nested in folders inside the zip file. The endpoint returns a `FileOperation` that can be queried to track the progress of the export and get the url for the final file.',
  })
  .input(
    z.object({
      format: z.enum(['outline-markdown', 'json', 'html', 'okf']).exactOptional(),
      id: z.uuid(),
    }),
  )
  .output(
    z.object({
      data: z.object({ fileOperation: FileOperationSchema.exactOptional() }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
