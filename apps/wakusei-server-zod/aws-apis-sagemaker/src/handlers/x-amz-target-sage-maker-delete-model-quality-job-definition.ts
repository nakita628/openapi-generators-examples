import { os } from '@orpc/server'
import { DeleteModelQualityJobDefinitionRequestSchema } from '../components'

export const postXAmzTargetSageMakerDeleteModelQualityJobDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition',
    description: 'Deletes the secified model quality monitoring job definition.',
    successDescription: 'Success',
  })
  .input(DeleteModelQualityJobDefinitionRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
