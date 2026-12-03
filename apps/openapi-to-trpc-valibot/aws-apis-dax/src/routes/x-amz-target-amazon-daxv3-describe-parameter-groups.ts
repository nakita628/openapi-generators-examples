import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeParameterGroupsRequestSchema,
  DescribeParameterGroupsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3DescribeParameterGroupsRouter = t.router({
  postXAmzTargetAmazonDAXV3DescribeParameterGroups: t.procedure
    .input(DescribeParameterGroupsRequestSchema)
    .output(DescribeParameterGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
