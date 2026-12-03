import { os } from '@orpc/server'
import {
  DescribeModelExplainabilityJobDefinitionRequestSchema,
  DescribeModelExplainabilityJobDefinitionResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeModelExplainabilityJobDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition',
    description: 'Returns a description of a model explainability job definition.',
    successDescription: 'Success',
  })
  .input(DescribeModelExplainabilityJobDefinitionRequestSchema)
  .output(DescribeModelExplainabilityJobDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
