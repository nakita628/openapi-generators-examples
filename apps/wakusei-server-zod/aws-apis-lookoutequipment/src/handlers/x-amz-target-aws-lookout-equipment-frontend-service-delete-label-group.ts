import { os } from '@orpc/server'
import { DeleteLabelGroupRequestSchema } from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabelGroup',
    description: ' Deletes a group of labels. ',
    successDescription: 'Success',
  })
  .input(DeleteLabelGroupRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
