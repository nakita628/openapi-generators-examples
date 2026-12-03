import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeGroupMembershipRequestSchema,
  DescribeGroupMembershipResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreDescribeGroupMembershipRouter = t.router({
  postXAmzTargetAWSIdentityStoreDescribeGroupMembership: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeGroupMembershipRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeGroupMembershipResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
