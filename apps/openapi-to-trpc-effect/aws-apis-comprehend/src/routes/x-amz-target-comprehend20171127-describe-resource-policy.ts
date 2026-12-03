import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeResourcePolicyRequestSchema,
  DescribeResourcePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeResourcePolicyRouter = t.router({
  postXAmzTargetComprehend20171127DescribeResourcePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeResourcePolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeResourcePolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
