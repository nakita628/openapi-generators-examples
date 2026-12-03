import { os } from '@orpc/server'
import { PutOutcomeRequestSchema, PutOutcomeResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadePutOutcome = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.PutOutcome',
    description: 'Creates or updates an outcome. ',
    successDescription: 'Success',
  })
  .input(PutOutcomeRequestSchema)
  .output(PutOutcomeResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
