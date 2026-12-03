import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListPipelineExecutionStepsResponseSchema,
  PipelineExecutionArnSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListPipelineExecutionStepsRouter = t.router({
  postXAmzTargetSageMakerListPipelineExecutionSteps: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          PipelineExecutionArn: v.intersect([
            PipelineExecutionArnSchema,
            v.pipe(
              v.any(),
              v.description('The Amazon Resource Name (ARN) of the pipeline execution.'),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description(
                'The field by which to sort results. The default is <code>CreatedTime</code>.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListPipelineExecutionStepsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
