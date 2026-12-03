import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetInsightResultSchema } from '../components'

const t = initTRPC.create()

export const InsightRouter = t.router({
  postInsight: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    .output(Schema.toStandardSchemaV1(GetInsightResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
