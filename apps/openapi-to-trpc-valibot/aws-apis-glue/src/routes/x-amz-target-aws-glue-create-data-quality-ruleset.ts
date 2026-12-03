import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateDataQualityRulesetRequestSchema,
  CreateDataQualityRulesetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateDataQualityRulesetRouter = t.router({
  postXAmzTargetAWSGlueCreateDataQualityRuleset: t.procedure
    .input(CreateDataQualityRulesetRequestSchema)
    .output(CreateDataQualityRulesetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
