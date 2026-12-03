import { os } from '@orpc/server'
import { GetDiscoverySummaryRequestSchema, GetDiscoverySummaryResponseSchema } from '../components'

export const postXAmzTargetAWSPoseidonServiceV20151101GetDiscoverySummary = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary',
    description:
      '<p>Retrieves a short summary of discovered assets.</p> <p>This API operation takes no request parameters and is called as is at the command prompt as shown in the example.</p>',
    successDescription: 'Success',
  })
  .input(GetDiscoverySummaryRequestSchema)
  .output(GetDiscoverySummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
