import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateDataQualityRulesetRequestSchema,
  UpdateDataQualityRulesetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateDataQualityRulesetRouter = t.router({
  postXAmzTargetAWSGlueUpdateDataQualityRuleset: t.procedure
    .input(UpdateDataQualityRulesetRequestSchema)
    .output(UpdateDataQualityRulesetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
