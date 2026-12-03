import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeSubnetGroupsRequestSchema,
  DescribeSubnetGroupsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3DescribeSubnetGroupsRouter = t.router({
  postXAmzTargetAmazonDAXV3DescribeSubnetGroups: t.procedure
    .input(DescribeSubnetGroupsRequestSchema)
    .output(DescribeSubnetGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
