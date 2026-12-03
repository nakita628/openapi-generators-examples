import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetDataQualityRulesetRequestSchema,
  GetDataQualityRulesetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetDataQualityRulesetRouter = t.router({
  postXAmzTargetAWSGlueGetDataQualityRuleset: t.procedure
    .input(Schema.toStandardSchemaV1(GetDataQualityRulesetRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDataQualityRulesetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
