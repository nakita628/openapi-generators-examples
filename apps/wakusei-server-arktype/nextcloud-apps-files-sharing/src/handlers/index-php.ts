import { os } from '@orpc/server'
import { type } from 'arktype'
import { ShareInfoSchema } from '../components'

export const getIndexPhpSTokenPreview = os
  .route({
    method: 'GET',
    path: '/index.php/s/{token}/preview',
    tags: ['public_preview'],
    summary: 'Get a direct link preview for a shared file',
    successDescription: 'Preview returned',
  })
  .input(type({ token: type('string') }))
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
    type({
      token: type('string'),
      'file?': type('string'),
      'x?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'y?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'a?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'mimeFallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      t: type('string').describe('Token of the share'),
      'password?': type('string | null').describe('Password of the share'),
      'dir?': type('string | null').describe('Subdirectory to get info about'),
      'depth?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Maximum depth to get info about'),
    }),
  )
  .output(ShareInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
