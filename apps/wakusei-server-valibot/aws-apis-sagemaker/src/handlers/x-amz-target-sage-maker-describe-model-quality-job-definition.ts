import { os } from '@orpc/server'
import {
  DescribeModelQualityJobDefinitionRequestSchema,
  DescribeModelQualityJobDefinitionResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeModelQualityJobDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition',
    description: 'Returns a description of a model quality job definition.',
    successDescription: 'Success',
  })
  .input(DescribeModelQualityJobDefinitionRequestSchema)
  .output(DescribeModelQualityJobDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
