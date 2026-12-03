import { os } from '@orpc/server'
import { type } from 'arktype'

export const getFileDownloadFileId = os
  .route({
    method: 'GET',
    path: '/file/download/{file_id}',
    tags: ['other'],
    summary: 'Public File Download',
    description: 'Starts the download of a file',
  })
  .input(
    type({
      file_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
