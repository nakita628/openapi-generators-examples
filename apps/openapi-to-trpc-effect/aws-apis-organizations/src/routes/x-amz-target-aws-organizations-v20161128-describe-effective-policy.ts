import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeEffectivePolicyRequestSchema,
  DescribeEffectivePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DescribeEffectivePolicyRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DescribeEffectivePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEffectivePolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeEffectivePolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
