import { os } from '@orpc/server'
import { DescribeFaqRequestSchema, DescribeFaqResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceDescribeFaq = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.DescribeFaq',
    description: 'Gets information about an FAQ list.',
    successDescription: 'Success',
  })
  .input(DescribeFaqRequestSchema)
  .output(DescribeFaqResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
