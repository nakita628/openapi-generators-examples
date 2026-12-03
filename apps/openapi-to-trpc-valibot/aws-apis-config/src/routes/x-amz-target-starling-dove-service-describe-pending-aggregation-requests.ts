import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribePendingAggregationRequestsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribePendingAggregationRequestsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribePendingAggregationRequests: t.procedure
    .input(v.partial(v.object({ Limit: v.string(), NextToken: v.string() })))
    .output(DescribePendingAggregationRequestsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
