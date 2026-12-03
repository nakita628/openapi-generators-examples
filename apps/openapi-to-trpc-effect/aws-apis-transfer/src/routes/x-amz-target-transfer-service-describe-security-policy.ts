import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeSecurityPolicyRequestSchema,
  DescribeSecurityPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDescribeSecurityPolicyRouter = t.router({
  postXAmzTargetTransferServiceDescribeSecurityPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeSecurityPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeSecurityPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
