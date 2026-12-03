import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateDataQualityRulesetRequestSchema,
  UpdateDataQualityRulesetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateDataQualityRulesetRouter = t.router({
  postXAmzTargetAWSGlueUpdateDataQualityRuleset: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDataQualityRulesetRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDataQualityRulesetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
