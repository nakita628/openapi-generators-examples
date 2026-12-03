import { os } from '@orpc/server'
import {
  DeleteFlowDefinitionRequestSchema,
  DeleteFlowDefinitionResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDeleteFlowDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteFlowDefinition',
    description: 'Deletes the specified flow definition.',
    successDescription: 'Success',
  })
  .input(DeleteFlowDefinitionRequestSchema)
  .output(DeleteFlowDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
