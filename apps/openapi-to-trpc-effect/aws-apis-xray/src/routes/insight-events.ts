import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetInsightEventsResultSchema } from '../components'

const t = initTRPC.create()

export const InsightEventsRouter = t.router({
  postInsightEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          InsightId: Schema.String.check(
            Schema.isPattern(
              /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/,
            ),
          ).annotate({
            description:
              "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetInsightEventsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
