import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      PipelineExecutionArn: z.intersection(
        PipelineExecutionArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the pipeline execution.' }),
      ),
    }),
  )
  .output(ListPipelineParametersForExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
