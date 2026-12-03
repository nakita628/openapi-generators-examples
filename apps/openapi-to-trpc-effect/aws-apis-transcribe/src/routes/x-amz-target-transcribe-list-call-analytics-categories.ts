import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListCallAnalyticsCategoriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeListCallAnalyticsCategoriesRouter = t.router({
  postXAmzTargetTranscribeListCallAnalyticsCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCallAnalyticsCategoriesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
