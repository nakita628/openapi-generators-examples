import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      s3Bucket: type('string')
        .and(/^[a-zA-Z0-9.\-_]{1,255}$/)
        .describe('Start export request s3 bucket.'),
      's3BucketOwner?': type('string')
        .and(/[0-9]{12,}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
        .describe('Start export request s3 bucket owner.'),
      s3Key: type('string')
        .and(/^[^\x00]{1,1020}\.csv$/)
        .describe('Start export request s3key.'),
    }),
  )
  .output(StartExportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
