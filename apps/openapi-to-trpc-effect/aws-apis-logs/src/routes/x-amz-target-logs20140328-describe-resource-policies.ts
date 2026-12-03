import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeResourcePoliciesRequestSchema,
  DescribeResourcePoliciesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DescribeResourcePoliciesRouter = t.router({
  postXAmzTargetLogs20140328DescribeResourcePolicies: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeResourcePoliciesRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeResourcePoliciesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
