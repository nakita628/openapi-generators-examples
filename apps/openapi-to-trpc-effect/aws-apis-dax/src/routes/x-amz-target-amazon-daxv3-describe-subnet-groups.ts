import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeSubnetGroupsRequestSchema,
  DescribeSubnetGroupsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3DescribeSubnetGroupsRouter = t.router({
  postXAmzTargetAmazonDAXV3DescribeSubnetGroups: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeSubnetGroupsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeSubnetGroupsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
