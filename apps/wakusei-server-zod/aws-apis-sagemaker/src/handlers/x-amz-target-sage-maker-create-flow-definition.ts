import { os } from '@orpc/server'
import {
  CreateFlowDefinitionRequestSchema,
  CreateFlowDefinitionResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerCreateFlowDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateFlowDefinition',
    description: 'Creates a flow definition.',
    successDescription: 'Success',
  })
  .input(CreateFlowDefinitionRequestSchema)
  .output(CreateFlowDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
