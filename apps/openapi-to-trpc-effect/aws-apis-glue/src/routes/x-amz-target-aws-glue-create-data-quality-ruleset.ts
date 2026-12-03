import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateDataQualityRulesetRequestSchema,
  CreateDataQualityRulesetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateDataQualityRulesetRouter = t.router({
  postXAmzTargetAWSGlueCreateDataQualityRuleset: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDataQualityRulesetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDataQualityRulesetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
