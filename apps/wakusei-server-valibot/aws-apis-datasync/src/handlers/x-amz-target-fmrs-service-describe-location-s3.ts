import { os } from '@orpc/server'
import { DescribeLocationS3RequestSchema, DescribeLocationS3ResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceDescribeLocationS3 = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.DescribeLocationS3',
    description: 'Returns metadata, such as bucket name, about an Amazon S3 bucket location.',
    successDescription: 'Success',
  })
  .input(DescribeLocationS3RequestSchema)
  .output(DescribeLocationS3ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
