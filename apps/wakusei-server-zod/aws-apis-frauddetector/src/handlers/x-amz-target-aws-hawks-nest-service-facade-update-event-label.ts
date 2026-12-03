import { os } from '@orpc/server'
import { UpdateEventLabelRequestSchema, UpdateEventLabelResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateEventLabel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateEventLabel',
    description: 'Updates the specified event with a new label.',
    successDescription: 'Success',
  })
  .input(UpdateEventLabelRequestSchema)
  .output(UpdateEventLabelResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
