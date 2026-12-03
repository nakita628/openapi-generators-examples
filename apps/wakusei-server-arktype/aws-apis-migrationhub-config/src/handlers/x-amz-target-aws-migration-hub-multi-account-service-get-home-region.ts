import { os } from '@orpc/server'
import { GetHomeRegionRequestSchema, GetHomeRegionResultSchema } from '../components'

export const postXAmzTargetAWSMigrationHubMultiAccountServiceGetHomeRegion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion',
    description:
      "Returns the calling account’s home region, if configured. This API is used by other AWS services to determine the regional endpoint for calling AWS Application Discovery Service and Migration Hub. You must call <code>GetHomeRegion</code> at least once before you call any other AWS Application Discovery Service and AWS Migration Hub APIs, to obtain the account's Migration Hub home region.",
    successDescription: 'Success',
  })
  .input(GetHomeRegionRequestSchema)
  .output(GetHomeRegionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
