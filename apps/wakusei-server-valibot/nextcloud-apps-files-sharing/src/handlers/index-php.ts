import { os } from '@orpc/server'
import * as v from 'valibot'
import { ShareInfoSchema } from '../components'

export const getIndexPhpSTokenPreview = os
  .route({
    method: 'GET',
    path: '/index.php/s/{token}/preview',
    tags: ['public_preview'],
    summary: 'Get a direct link preview for a shared file',
    successDescription: 'Preview returned',
  })
  .input(v.object({ token: v.string() }))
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
    v.object({
      token: v.string(),
      file: v.optional(v.optional(v.string(), '')),
      x: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '32',
        ),
      ),
      y: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '32',
        ),
      ),
      a: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      mimeFallback: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      t: v.pipe(v.string(), v.description('Token of the share')),
      password: v.pipe(
        v.optional(v.nullable(v.string()), null),
        v.description('Password of the share'),
      ),
      dir: v.pipe(
        v.optional(v.nullable(v.string()), null),
        v.description('Subdirectory to get info about'),
      ),
      depth: v.pipe(
        v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          -1n,
        ),
        v.description('Maximum depth to get info about'),
      ),
    }),
  )
  .output(ShareInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
