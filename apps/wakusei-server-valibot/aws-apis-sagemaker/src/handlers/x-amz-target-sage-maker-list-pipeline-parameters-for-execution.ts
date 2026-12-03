import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListPipelineParametersForExecutionResponseSchema,
  PipelineExecutionArnSchema,
} from '../components'

export const postXAmzTargetSageMakerListPipelineParametersForExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListPipelineParametersForExecution',
    description: 'Gets a list of parameters for a pipeline execution.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      PipelineExecutionArn: v.intersect([
        PipelineExecutionArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the pipeline execution.')),
      ]),
    }),
  )
  .output(ListPipelineParametersForExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
