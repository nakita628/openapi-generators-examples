import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeAggregationAuthorizationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeAggregationAuthorizationsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeAggregationAuthorizations: t.procedure
    .input(v.partial(v.object({ Limit: v.string(), NextToken: v.string() })))
    .output(DescribeAggregationAuthorizationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
