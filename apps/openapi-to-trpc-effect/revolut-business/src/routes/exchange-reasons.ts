import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ExchangeReasonsSchema } from '../components'

const t = initTRPC.create()

export const exchangeReasonsRouter = t.router({
  getExchangeReasons: t.procedure
    .output(Schema.toStandardSchemaV1(ExchangeReasonsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
