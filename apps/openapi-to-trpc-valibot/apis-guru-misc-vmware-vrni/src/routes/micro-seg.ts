import { initTRPC, TRPCError } from '@trpc/server'
import { RecommendedRulesRequestSchema, RecommendedRulesSchema } from '../components'

const t = initTRPC.create()

export const microSegRouter = t.router({
  postMicroSegRecommendedRules: t.procedure
    .input(RecommendedRulesRequestSchema)
    .output(RecommendedRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMicroSegRecommendedRulesNsx: t.procedure.input(RecommendedRulesRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
