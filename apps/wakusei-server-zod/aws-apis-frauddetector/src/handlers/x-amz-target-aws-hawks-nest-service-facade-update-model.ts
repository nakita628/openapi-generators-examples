import { os } from '@orpc/server'
import { UpdateModelRequestSchema, UpdateModelResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateModel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateModel',
    description: 'Updates model description.',
    successDescription: 'Success',
  })
  .input(UpdateModelRequestSchema)
  .output(UpdateModelResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
