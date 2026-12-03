import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetSamplingStatisticSummariesResultSchema } from '../components'

const t = initTRPC.create()

export const SamplingStatisticSummariesRouter = t.router({
  postSamplingStatisticSummaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ NextToken: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(GetSamplingStatisticSummariesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
