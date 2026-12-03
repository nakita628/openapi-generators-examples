import { os } from '@orpc/server'
import {
  DescribeFlowDefinitionRequestSchema,
  DescribeFlowDefinitionResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeFlowDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeFlowDefinition',
    description: 'Returns information about the specified flow definition.',
    successDescription: 'Success',
  })
  .input(DescribeFlowDefinitionRequestSchema)
  .output(DescribeFlowDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
