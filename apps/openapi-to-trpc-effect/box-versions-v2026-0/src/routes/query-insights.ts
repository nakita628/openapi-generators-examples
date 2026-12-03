import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { QueryInsightsRequestBodySchema, QueryInsightsSchema } from '../components'

const t = initTRPC.create()

export const queryInsightsRouter = t.router({
  postQueryInsights: t.procedure
    .input(Schema.toStandardSchemaV1(QueryInsightsRequestBodySchema))
    .output(Schema.toStandardSchemaV1(QueryInsightsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
