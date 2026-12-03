import { os } from '@orpc/server'
import * as v from 'valibot'

export const getFileDownloadFileId = os
  .route({
    method: 'GET',
    path: '/file/download/{file_id}',
    tags: ['other'],
    summary: 'Public File Download',
    description: 'Starts the download of a file',
  })
  .input(
    v.object({
      file_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
