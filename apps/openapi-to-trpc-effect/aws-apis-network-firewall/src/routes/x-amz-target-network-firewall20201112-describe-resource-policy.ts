import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeResourcePolicyRequestSchema,
  DescribeResourcePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DescribeResourcePolicyRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DescribeResourcePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeResourcePolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeResourcePolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
