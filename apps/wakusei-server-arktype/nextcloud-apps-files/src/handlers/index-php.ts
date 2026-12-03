import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      x: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      y: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      file: type('string').and(/^.+$/),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
