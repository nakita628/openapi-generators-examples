import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribePolicyRequestSchema, DescribePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DescribePolicyRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DescribePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DescribePolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribePolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
