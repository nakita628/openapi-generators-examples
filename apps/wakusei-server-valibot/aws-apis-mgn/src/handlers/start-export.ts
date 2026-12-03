import { os } from '@orpc/server'
import * as v from 'valibot'
import { StartExportResponseSchema } from '../components'

export const postStartExport = os
  .route({
    method: 'POST',
    path: '/StartExport',
    description: 'Start export.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    v.object({
      s3Bucket: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9.\-_]{1,255}$/)),
        v.description('Start export request s3 bucket.'),
      ),
      s3BucketOwner: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[0-9]{12,}/), v.codePoints(12)),
          v.description('Start export request s3 bucket owner.'),
        ),
      ),
      s3Key: v.pipe(
        v.pipe(v.string(), v.regex(/^[^\x00]{1,1020}\.csv$/)),
        v.description('Start export request s3key.'),
      ),
    }),
  )
  .output(StartExportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
