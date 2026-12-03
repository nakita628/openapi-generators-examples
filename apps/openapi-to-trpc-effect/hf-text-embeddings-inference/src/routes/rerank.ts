import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RerankRequestSchema, RerankResponseSchema } from '../components'

const t = initTRPC.create()

export const rerankRouter = t.router({
  postRerank: t.procedure
    .input(Schema.toStandardSchemaV1(RerankRequestSchema))
    .output(Schema.toStandardSchemaV1(RerankResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
