import { os } from '@orpc/server'
import { DeleteInferenceSchedulerRequestSchema } from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteInferenceScheduler = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteInferenceScheduler',
    description:
      'Deletes an inference scheduler that has been set up. Already processed output results are not affected. ',
    successDescription: 'Success',
  })
  .input(DeleteInferenceSchedulerRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
