import { os } from '@orpc/server'
import {
  CreateDataQualityJobDefinitionRequestSchema,
  CreateDataQualityJobDefinitionResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerCreateDataQualityJobDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition',
    description:
      'Creates a definition for a job that monitors data quality and drift. For information about model monitor, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html">Amazon SageMaker Model Monitor</a>.',
    successDescription: 'Success',
  })
  .input(CreateDataQualityJobDefinitionRequestSchema)
  .output(CreateDataQualityJobDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
