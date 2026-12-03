import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListS3BucketsResponseSchema } from '../components'

export const postS3Buckets = os
  .route({
    method: 'POST',
    path: '/s3Buckets',
    description: 'The list of S3 buckets in your account.',
    successDescription: 'Success',
  })
  .input(type({ 'nextToken?': type('string').describe('Reserved for future use.') }))
  .output(ListS3BucketsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
