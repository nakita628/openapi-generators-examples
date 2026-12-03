import { os } from '@orpc/server'
import { UpdateLabelGroupRequestSchema } from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateLabelGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateLabelGroup',
    description: ' Updates the label group. ',
    successDescription: 'Success',
  })
  .input(UpdateLabelGroupRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
