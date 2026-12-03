import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      PipelineExecutionArn: v.optional(
        v.intersect([
          PipelineExecutionArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the pipeline execution.'),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description(
              'The field by which to sort results. The default is <code>CreatedTime</code>.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListPipelineExecutionStepsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
