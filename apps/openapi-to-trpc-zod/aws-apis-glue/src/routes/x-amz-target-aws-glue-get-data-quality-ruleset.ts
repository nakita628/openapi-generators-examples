import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetDataQualityRulesetRequestSchema,
  GetDataQualityRulesetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetDataQualityRulesetRouter = t.router({
  postXAmzTargetAWSGlueGetDataQualityRuleset: t.procedure
    .input(GetDataQualityRulesetRequestSchema)
    .output(GetDataQualityRulesetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
