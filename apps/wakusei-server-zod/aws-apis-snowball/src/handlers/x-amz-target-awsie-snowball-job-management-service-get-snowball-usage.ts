import { os } from '@orpc/server'
import { GetSnowballUsageRequestSchema, GetSnowballUsageResultSchema } from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage',
    description:
      '<p>Returns information about the Snow Family service limit for your account, and also the number of Snow devices your account has in use.</p> <p>The default service limit for the number of Snow devices that you can have at one time is 1. If you want to increase your service limit, contact Amazon Web Services Support.</p>',
    successDescription: 'Success',
  })
  .input(GetSnowballUsageRequestSchema)
  .output(GetSnowballUsageResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
