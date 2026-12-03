import { os } from '@orpc/server'
import * as z from 'zod'

export const getIndexPhpAppsFilesTrashbinPreview = os
  .route({
    method: 'GET',
    path: '/index.php/apps/files_trashbin/preview',
    tags: ['preview'],
    summary: 'Get the preview for a file',
    successDescription: 'Preview returned',
  })
  .input(
    z.object({
      fileId: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
      x: z.coerce.bigint().pipe(z.int64()).default(32n).exactOptional(),
      y: z.coerce.bigint().pipe(z.int64()).default(32n).exactOptional(),
      a: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
