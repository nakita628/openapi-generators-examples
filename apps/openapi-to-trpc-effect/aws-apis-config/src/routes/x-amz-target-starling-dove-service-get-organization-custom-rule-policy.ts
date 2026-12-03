import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetOrganizationCustomRulePolicyRequestSchema,
  GetOrganizationCustomRulePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetOrganizationCustomRulePolicyRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetOrganizationCustomRulePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(GetOrganizationCustomRulePolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(GetOrganizationCustomRulePolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
