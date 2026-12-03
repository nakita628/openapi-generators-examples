import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteNetworkInsightsAccessScopeAnalysisRouter = t.router({
  getActionDeleteNetworkInsightsAccessScopeAnalysis: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          NetworkInsightsAccessScopeAnalysisId: Schema.String,
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('DeleteNetworkInsightsAccessScopeAnalysis'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNetworkInsightsAccessScopeAnalysis: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteNetworkInsightsAccessScopeAnalysis'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
