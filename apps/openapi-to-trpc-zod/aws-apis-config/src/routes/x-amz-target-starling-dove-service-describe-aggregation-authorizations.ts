import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeAggregationAuthorizationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeAggregationAuthorizationsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeAggregationAuthorizations: t.procedure
    .input(z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }))
    .output(DescribeAggregationAuthorizationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
