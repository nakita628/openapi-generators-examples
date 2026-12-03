import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListPipelineExecutionsResponseSchema,
  PipelineNameOrArnSchema,
  SortOrderSchema,
  SortPipelineExecutionsBySchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListPipelineExecutionsRouter = t.router({
  postXAmzTargetSageMakerListPipelineExecutions: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        PipelineName: z.intersection(
          PipelineNameOrArnSchema,
          z.any().meta({ description: 'The name of the pipeline.' }),
        ),
        CreatedAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns the pipeline executions that were created after a specified time.',
              }),
          )
          .exactOptional(),
        CreatedBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns the pipeline executions that were created before a specified time.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortPipelineExecutionsBySchema,
            z
              .any()
              .meta({
                description:
                  'The field by which to sort results. The default is <code>CreatedTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z.any().meta({ description: 'The sort order for results.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListPipelineExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
