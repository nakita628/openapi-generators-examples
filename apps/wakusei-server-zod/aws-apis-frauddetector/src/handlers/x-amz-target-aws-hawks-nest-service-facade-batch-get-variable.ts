import { os } from '@orpc/server'
import { BatchGetVariableRequestSchema, BatchGetVariableResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeBatchGetVariable = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.BatchGetVariable',
    description: 'Gets a batch of variables.',
    successDescription: 'Success',
  })
  .input(BatchGetVariableRequestSchema)
  .output(BatchGetVariableResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
