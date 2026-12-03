import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribePendingAggregationRequestsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribePendingAggregationRequestsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribePendingAggregationRequests: t.procedure
    .input(z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }))
    .output(DescribePendingAggregationRequestsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
