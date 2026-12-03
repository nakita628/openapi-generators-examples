import { os } from '@orpc/server'
import { UpdateRuleMetadataRequestSchema, UpdateRuleMetadataResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateRuleMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateRuleMetadata',
    description: "Updates a rule's metadata. The description attribute can be updated.",
    successDescription: 'Success',
  })
  .input(UpdateRuleMetadataRequestSchema)
  .output(UpdateRuleMetadataResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
