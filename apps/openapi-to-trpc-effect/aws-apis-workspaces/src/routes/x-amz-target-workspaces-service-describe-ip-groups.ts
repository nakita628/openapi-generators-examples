import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeIpGroupsRequestSchema, DescribeIpGroupsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeIpGroupsRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeIpGroups: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeIpGroupsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeIpGroupsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
