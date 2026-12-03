import { os } from '@orpc/server'
import {
  CreateModelQualityJobDefinitionRequestSchema,
  CreateModelQualityJobDefinitionResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerCreateModelQualityJobDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition',
    description:
      'Creates a definition for a job that monitors model quality and drift. For information about model monitor, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html">Amazon SageMaker Model Monitor</a>.',
    successDescription: 'Success',
  })
  .input(CreateModelQualityJobDefinitionRequestSchema)
  .output(CreateModelQualityJobDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
