import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ExchangeRequestSchema, ExchangeResponseSchema } from '../components'

const t = initTRPC.create()

export const exchangeRouter = t.router({
  postExchange: t.procedure
    .input(Schema.toStandardSchemaV1(ExchangeRequestSchema))
    .output(Schema.toStandardSchemaV1(ExchangeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
