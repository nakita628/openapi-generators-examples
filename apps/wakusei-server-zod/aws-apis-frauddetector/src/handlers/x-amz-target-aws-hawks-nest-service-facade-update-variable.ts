import { os } from '@orpc/server'
import { UpdateVariableRequestSchema, UpdateVariableResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateVariable = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateVariable',
    description: 'Updates a variable.',
    successDescription: 'Success',
  })
  .input(UpdateVariableRequestSchema)
  .output(UpdateVariableResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
