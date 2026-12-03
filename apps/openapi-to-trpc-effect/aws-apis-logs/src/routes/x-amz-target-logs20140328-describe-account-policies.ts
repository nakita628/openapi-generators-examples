import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeAccountPoliciesRequestSchema,
  DescribeAccountPoliciesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DescribeAccountPoliciesRouter = t.router({
  postXAmzTargetLogs20140328DescribeAccountPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAccountPoliciesRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAccountPoliciesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
