import { os } from '@orpc/server'
import { BatchCreateVariableRequestSchema, BatchCreateVariableResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeBatchCreateVariable = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.BatchCreateVariable',
    description: 'Creates a batch of variables.',
    successDescription: 'Success',
  })
  .input(BatchCreateVariableRequestSchema)
  .output(BatchCreateVariableResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
