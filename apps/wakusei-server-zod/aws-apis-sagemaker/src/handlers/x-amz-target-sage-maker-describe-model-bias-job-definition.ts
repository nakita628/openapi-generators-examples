import { os } from '@orpc/server'
import {
  DescribeModelBiasJobDefinitionRequestSchema,
  DescribeModelBiasJobDefinitionResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeModelBiasJobDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition',
    description: 'Returns a description of a model bias job definition.',
    successDescription: 'Success',
  })
  .input(DescribeModelBiasJobDefinitionRequestSchema)
  .output(DescribeModelBiasJobDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
