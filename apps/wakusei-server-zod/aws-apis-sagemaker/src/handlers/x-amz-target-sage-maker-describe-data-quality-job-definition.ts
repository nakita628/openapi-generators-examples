import { os } from '@orpc/server'
import {
  DescribeDataQualityJobDefinitionRequestSchema,
  DescribeDataQualityJobDefinitionResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeDataQualityJobDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition',
    description: 'Gets the details of a data quality monitoring job definition.',
    successDescription: 'Success',
  })
  .input(DescribeDataQualityJobDefinitionRequestSchema)
  .output(DescribeDataQualityJobDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
