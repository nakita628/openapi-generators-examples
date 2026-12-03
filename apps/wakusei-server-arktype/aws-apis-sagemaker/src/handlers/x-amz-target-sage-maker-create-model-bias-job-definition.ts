import { os } from '@orpc/server'
import {
  CreateModelBiasJobDefinitionRequestSchema,
  CreateModelBiasJobDefinitionResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerCreateModelBiasJobDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition',
    description: 'Creates the definition for a model bias job.',
    successDescription: 'Success',
  })
  .input(CreateModelBiasJobDefinitionRequestSchema)
  .output(CreateModelBiasJobDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
