import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeResourceGroupsRequestSchema,
  DescribeResourceGroupsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceDescribeResourceGroupsRouter = t.router({
  postXAmzTargetInspectorServiceDescribeResourceGroups: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeResourceGroupsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeResourceGroupsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
