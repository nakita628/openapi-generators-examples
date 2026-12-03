import { os } from '@orpc/server'
import { CreateLabelRequestSchema, CreateLabelResponseSchema } from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabel',
    description: ' Creates a label for an event. ',
    successDescription: 'Success',
  })
  .input(CreateLabelRequestSchema)
  .output(CreateLabelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
