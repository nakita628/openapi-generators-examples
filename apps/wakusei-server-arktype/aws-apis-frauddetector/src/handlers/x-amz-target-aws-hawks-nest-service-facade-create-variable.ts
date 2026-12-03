import { os } from '@orpc/server'
import { CreateVariableRequestSchema, CreateVariableResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeCreateVariable = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateVariable',
    description: 'Creates a variable.',
    successDescription: 'Success',
  })
  .input(CreateVariableRequestSchema)
  .output(CreateVariableResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
