import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CurrencySchema } from '../components'

const t = initTRPC.create()

export const currenciesRouter = t.router({
  getCurrencies: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CurrencySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCurrenciesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CurrencySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
