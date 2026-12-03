import { os } from '@orpc/server'
import { CreateLabelGroupRequestSchema, CreateLabelGroupResponseSchema } from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabelGroup',
    description: ' Creates a group of labels. ',
    successDescription: 'Success',
  })
  .input(CreateLabelGroupRequestSchema)
  .output(CreateLabelGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
