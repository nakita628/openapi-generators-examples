import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      x: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      y: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      file: v.pipe(v.string(), v.regex(/^.+$/)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
