import { os } from '@orpc/server'
import {
  CreateModelExplainabilityJobDefinitionRequestSchema,
  CreateModelExplainabilityJobDefinitionResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerCreateModelExplainabilityJobDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateModelExplainabilityJobDefinition',
    description: 'Creates the definition for a model explainability job.',
    successDescription: 'Success',
  })
  .input(CreateModelExplainabilityJobDefinitionRequestSchema)
  .output(CreateModelExplainabilityJobDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
