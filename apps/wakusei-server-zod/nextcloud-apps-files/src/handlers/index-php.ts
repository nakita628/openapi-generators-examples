import { os } from '@orpc/server'
import * as z from 'zod'

export const getIndexPhpAppsFilesApiV1ThumbnailXYFile = os
  .route({
    method: 'GET',
    path: '/index.php/apps/files/api/v1/thumbnail/{x}/{y}/{file}',
    tags: ['api'],
    summary: 'Gets a thumbnail of the specified file',
    deprecated: true,
    successDescription: 'Thumbnail returned',
  })
  .input(
    z.object({
      x: z.coerce.bigint().pipe(z.int64()),
      y: z.coerce.bigint().pipe(z.int64()),
      file: z.string().regex(/^.+$/),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
