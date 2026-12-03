import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeResourcePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DescribeResourcePolicyRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DescribeResourcePolicy: t.procedure
    .output(Schema.toStandardSchemaV1(DescribeResourcePolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
