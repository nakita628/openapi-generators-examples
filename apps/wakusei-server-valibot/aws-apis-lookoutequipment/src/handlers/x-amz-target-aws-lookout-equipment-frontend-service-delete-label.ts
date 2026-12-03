import { os } from '@orpc/server'
import { DeleteLabelRequestSchema } from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabel',
    description: ' Deletes a label. ',
    successDescription: 'Success',
  })
  .input(DeleteLabelRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
