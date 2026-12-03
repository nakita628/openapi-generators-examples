import { os } from '@orpc/server'
import * as z from 'zod'
import { ShareInfoSchema } from '../components'

export const getIndexPhpSTokenPreview = os
  .route({
    method: 'GET',
    path: '/index.php/s/{token}/preview',
    tags: ['public_preview'],
    summary: 'Get a direct link preview for a shared file',
    successDescription: 'Preview returned',
  })
  .input(z.object({ token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexPhpAppsFilesSharingPublicpreviewToken = os
  .route({
    method: 'GET',
    path: '/index.php/apps/files_sharing/publicpreview/{token}',
    tags: ['public_preview'],
    summary: 'Get a preview for a public share',
    description:
      'For shares pointing to a single file, the file parameter is ignored. For folder shares, file must be the relative path to a file inside the shared folder.',
    successDescription: 'Preview returned',
  })
  .input(
    z.object({
      token: z.string(),
      file: z.string().default('').exactOptional(),
      x: z.coerce.bigint().pipe(z.int64()).default(32n).exactOptional(),
      y: z.coerce.bigint().pipe(z.int64()).default(32n).exactOptional(),
      a: z.stringbool().default(false).exactOptional(),
      mimeFallback: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexPhpAppsFilesSharingShareinfo = os
  .route({
    method: 'POST',
    path: '/index.php/apps/files_sharing/shareinfo',
    tags: ['share_info'],
    summary: 'Get the info about a share',
    successDescription: 'Share info returned',
  })
  .input(
    z.object({
      t: z.string().meta({ description: 'Token of the share' }),
      password: z
        .string()
        .nullable()
        .default(null)
        .meta({ description: 'Password of the share' })
        .exactOptional(),
      dir: z
        .string()
        .nullable()
        .default(null)
        .meta({ description: 'Subdirectory to get info about' })
        .exactOptional(),
      depth: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .default(-1n)
        .meta({ description: 'Maximum depth to get info about' })
        .exactOptional(),
    }),
  )
  .output(ShareInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
