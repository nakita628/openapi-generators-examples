import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListModelsOutputSchema,
  ModelNameContainsSchema,
  ModelSortKeySchema,
  OrderKeySchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListModelsRouter = t.router({
  postXAmzTargetSageMakerListModels: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          SortBy: v.intersect([
            ModelSortKeySchema,
            v.pipe(
              v.any(),
              v.description('Sorts the list of results. The default is <code>CreationTime</code>.'),
            ),
          ]),
          SortOrder: v.intersect([
            OrderKeySchema,
            v.pipe(
              v.any(),
              v.description('The sort order for results. The default is <code>Descending</code>.'),
            ),
          ]),
          NameContains: v.intersect([
            ModelNameContainsSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string in the model name. This filter returns only models whose name contains the specified string.',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only models created before the specified time (timestamp).',
              ),
            ),
          ]),
          CreationTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only models with a creation time greater than or equal to the specified time (timestamp).',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListModelsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
