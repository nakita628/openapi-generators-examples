import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeResourceGroupsRequestSchema,
  DescribeResourceGroupsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceDescribeResourceGroupsRouter = t.router({
  postXAmzTargetInspectorServiceDescribeResourceGroups: t.procedure
    .input(DescribeResourceGroupsRequestSchema)
    .output(DescribeResourceGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
