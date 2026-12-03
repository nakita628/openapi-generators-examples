import { os } from '@orpc/server'
import * as z from 'zod'
import { ListS3BucketsResponseSchema } from '../components'

export const postS3Buckets = os
  .route({
    method: 'POST',
    path: '/s3Buckets',
    description: 'The list of S3 buckets in your account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().meta({ description: 'Reserved for future use.' }).exactOptional(),
    }),
  )
  .output(ListS3BucketsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
