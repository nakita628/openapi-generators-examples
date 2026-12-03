import { os } from '@orpc/server'
import { DeleteModelExplainabilityJobDefinitionRequestSchema } from '../components'

export const postXAmzTargetSageMakerDeleteModelExplainabilityJobDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition',
    description: 'Deletes an Amazon SageMaker model explainability job definition.',
    successDescription: 'Success',
  })
  .input(DeleteModelExplainabilityJobDefinitionRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
