import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeParameterGroupsRequestSchema,
  DescribeParameterGroupsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3DescribeParameterGroupsRouter = t.router({
  postXAmzTargetAmazonDAXV3DescribeParameterGroups: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeParameterGroupsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeParameterGroupsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
