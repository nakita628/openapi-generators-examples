import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RecommendedRulesRequestSchema, RecommendedRulesSchema } from '../components'

const t = initTRPC.create()

export const microSegRouter = t.router({
  postMicroSegRecommendedRules: t.procedure
    .input(Schema.toStandardSchemaV1(RecommendedRulesRequestSchema))
    .output(Schema.toStandardSchemaV1(RecommendedRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMicroSegRecommendedRulesNsx: t.procedure
    .input(Schema.toStandardSchemaV1(RecommendedRulesRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
