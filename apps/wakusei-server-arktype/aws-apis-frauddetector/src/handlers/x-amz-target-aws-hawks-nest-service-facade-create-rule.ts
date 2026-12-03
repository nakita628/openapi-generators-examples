import { os } from '@orpc/server'
import { CreateRuleRequestSchema, CreateRuleResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeCreateRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateRule',
    description: 'Creates a rule for use with the specified detector. ',
    successDescription: 'Success',
  })
  .input(CreateRuleRequestSchema)
  .output(CreateRuleResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
