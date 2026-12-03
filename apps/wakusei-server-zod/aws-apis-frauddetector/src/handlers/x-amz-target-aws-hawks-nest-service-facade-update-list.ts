import { os } from '@orpc/server'
import { UpdateListRequestSchema, UpdateListResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateList = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateList',
    description: ' Updates a list. ',
    successDescription: 'Success',
  })
  .input(UpdateListRequestSchema)
  .output(UpdateListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
