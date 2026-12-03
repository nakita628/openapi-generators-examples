import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListResourceEvaluationsResponseSchema,
  ResourceEvaluationFiltersSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceListResourceEvaluationsRouter = t.router({
  postXAmzTargetStarlingDoveServiceListResourceEvaluations: t.procedure
    .input(
      v.partial(
        v.object({
          Limit: v.string(),
          NextToken: v.string(),
          Filters: v.intersect([
            ResourceEvaluationFiltersSchema,
            v.pipe(
              v.any(),
              v.description('Returns a <code>ResourceEvaluationFilters</code> object.'),
            ),
          ]),
        }),
      ),
    )
    .output(ListResourceEvaluationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
