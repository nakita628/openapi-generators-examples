import { os } from '@orpc/server'
import { UpdateRuleVersionRequestSchema, UpdateRuleVersionResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateRuleVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateRuleVersion',
    description:
      'Updates a rule version resulting in a new rule version. Updates a rule version resulting in a new rule version (version 1, 2, 3 ...). ',
    successDescription: 'Success',
  })
  .input(UpdateRuleVersionRequestSchema)
  .output(UpdateRuleVersionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
