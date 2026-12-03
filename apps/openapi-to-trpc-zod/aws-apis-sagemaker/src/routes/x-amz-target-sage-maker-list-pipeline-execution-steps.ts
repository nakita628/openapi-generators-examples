import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListPipelineExecutionStepsResponseSchema,
  PipelineExecutionArnSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListPipelineExecutionStepsRouter = t.router({
  postXAmzTargetSageMakerListPipelineExecutionSteps: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
