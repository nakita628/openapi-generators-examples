import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListPipelineExecutionStepsResponseSchema,
  PipelineExecutionArnSchema,
  SortOrderSchema,
} from '../components'

export const postXAmzTargetSageMakerListPipelineExecutionSteps = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListPipelineExecutionSteps',
    description: 'Gets a list of <code>PipeLineExecutionStep</code> objects.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      PipelineExecutionArn: z
        .intersection(
          PipelineExecutionArnSchema,
          z
            .any()
            .meta({ description: 'The Amazon Resource Name (ARN) of the pipeline execution.' }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(
          SortOrderSchema,
          z
            .any()
            .meta({
              description:
                'The field by which to sort results. The default is <code>CreatedTime</code>.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListPipelineExecutionStepsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
