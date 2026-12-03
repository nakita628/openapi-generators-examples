import { os } from '@orpc/server'
import * as z from 'zod'

export const getFileDownloadFileId = os
  .route({
    method: 'GET',
    path: '/file/download/{file_id}',
    tags: ['other'],
    summary: 'Public File Download',
    description: 'Starts the download of a file',
  })
  .input(z.object({ file_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
