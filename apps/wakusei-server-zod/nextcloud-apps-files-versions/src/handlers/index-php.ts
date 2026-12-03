import { os } from '@orpc/server'
import * as z from 'zod'

export const getIndexPhpAppsFilesVersionsPreview = os
  .route({
    method: 'GET',
    path: '/index.php/apps/files_versions/preview',
    tags: ['preview'],
    summary: 'Get the preview for a file version',
    successDescription: 'Preview returned',
  })
  .input(
    z.object({
      file: z.string().default('').exactOptional(),
      x: z.coerce.bigint().pipe(z.int64()).default(44n).exactOptional(),
      y: z.coerce.bigint().pipe(z.int64()).default(44n).exactOptional(),
      version: z.string().default('').exactOptional(),
      mimeFallback: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
