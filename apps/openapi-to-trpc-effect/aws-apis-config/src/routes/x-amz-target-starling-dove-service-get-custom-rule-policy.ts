import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetCustomRulePolicyRequestSchema, GetCustomRulePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetCustomRulePolicyRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetCustomRulePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(GetCustomRulePolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCustomRulePolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
