import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListS3BucketsResponseSchema } from '../components'

export const postS3Buckets = os
  .route({
    method: 'POST',
    path: '/s3Buckets',
    description: 'The list of S3 buckets in your account.',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({ nextToken: v.pipe(v.string(), v.description('Reserved for future use.')) }),
    ),
  )
  .output(ListS3BucketsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
