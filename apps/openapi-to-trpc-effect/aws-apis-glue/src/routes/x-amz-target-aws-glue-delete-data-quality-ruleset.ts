import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteDataQualityRulesetRequestSchema,
  DeleteDataQualityRulesetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteDataQualityRulesetRouter = t.router({
  postXAmzTargetAWSGlueDeleteDataQualityRuleset: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDataQualityRulesetRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteDataQualityRulesetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
