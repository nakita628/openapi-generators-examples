import { os } from '@orpc/server'
import { DeleteModelBiasJobDefinitionRequestSchema } from '../components'

export const postXAmzTargetSageMakerDeleteModelBiasJobDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition',
    description: 'Deletes an Amazon SageMaker model bias job definition.',
    successDescription: 'Success',
  })
  .input(DeleteModelBiasJobDefinitionRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
