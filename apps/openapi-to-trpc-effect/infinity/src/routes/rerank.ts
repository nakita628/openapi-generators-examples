import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ReRankResultSchema, RerankInputSchema } from '../components'

const t = initTRPC.create()

export const rerankRouter = t.router({
  postRerank: t.procedure
    .input(Schema.toStandardSchemaV1(RerankInputSchema))
    .output(Schema.toStandardSchemaV1(ReRankResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
