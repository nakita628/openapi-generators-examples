import { os } from '@orpc/server'
import { DeleteModelRequestSchema } from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteModel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteModel',
    description:
      'Deletes an ML model currently available for Amazon Lookout for Equipment. This will prevent it from being used with an inference scheduler, even one that is already set up. ',
    successDescription: 'Success',
  })
  .input(DeleteModelRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
