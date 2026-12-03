import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          PipelineNamePrefix: v.intersect([
            PipelineNameSchema,
            v.pipe(v.any(), v.description('The prefix of the pipeline name.')),
          ]),
          CreatedAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns the pipelines that were created after a specified time.',
              ),
            ),
          ]),
          CreatedBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns the pipelines that were created before a specified time.',
              ),
            ),
          ]),
          SortBy: v.intersect([
            SortPipelinesBySchema,
            v.pipe(
              v.any(),
              v.description(
                'The field by which to sort results. The default is <code>CreatedTime</code>.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(v.any(), v.description('The sort order for results.')),
          ]),
        }),
      ),
    )
    .output(ListPipelinesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
