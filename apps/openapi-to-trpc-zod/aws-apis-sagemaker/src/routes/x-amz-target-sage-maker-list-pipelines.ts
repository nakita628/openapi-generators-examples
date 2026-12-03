import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListPipelinesResponseSchema,
  PipelineNameSchema,
  SortOrderSchema,
  SortPipelinesBySchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListPipelinesRouter = t.router({
  postXAmzTargetSageMakerListPipelines: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        PipelineNamePrefix: z
          .intersection(
            PipelineNameSchema,
            z.any().meta({ description: 'The prefix of the pipeline name.' }),
          )
          .exactOptional(),
        CreatedAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns the pipelines that were created after a specified time.',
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
                  'A filter that returns the pipelines that were created before a specified time.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortPipelinesBySchema,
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
    .output(ListPipelinesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
