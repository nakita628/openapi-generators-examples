import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionGetNetworkInsightsAccessScopeAnalysisFindingsRouter = t.router({
  getActionGetNetworkInsightsAccessScopeAnalysisFindings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          NetworkInsightsAccessScopeAnalysisId: Schema.String,
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('GetNetworkInsightsAccessScopeAnalysisFindings'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetNetworkInsightsAccessScopeAnalysisFindings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('GetNetworkInsightsAccessScopeAnalysisFindings'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
