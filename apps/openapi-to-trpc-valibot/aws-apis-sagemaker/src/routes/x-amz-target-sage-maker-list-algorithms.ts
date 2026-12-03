import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AlgorithmSortBySchema,
  CreationTimeSchema,
  ListAlgorithmsOutputSchema,
  NameContainsSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListAlgorithmsRouter = t.router({
  postXAmzTargetSageMakerListAlgorithms: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          CreationTimeAfter: v.intersect([
            CreationTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only algorithms created after the specified time (timestamp).',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            CreationTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only algorithms created before the specified time (timestamp).',
              ),
            ),
          ]),
          NameContains: v.intersect([
            NameContainsSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string in the algorithm name. This filter returns only algorithms whose name contains the specified string.',
              ),
            ),
          ]),
          SortBy: v.intersect([
            AlgorithmSortBySchema,
            v.pipe(
              v.any(),
              v.description(
                'The parameter by which to sort the results. The default is <code>CreationTime</code>.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description(
                'The sort order for the results. The default is <code>Ascending</code>.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListAlgorithmsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
