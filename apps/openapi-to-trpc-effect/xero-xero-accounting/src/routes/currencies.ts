import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CurrenciesSchema, CurrencySchema } from '../components'

const t = initTRPC.create()

export const CurrenciesRouter = t.router({
  getCurrencies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CurrenciesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCurrencies: t.procedure
    .input(Schema.toStandardSchemaV1(CurrencySchema))
    .output(Schema.toStandardSchemaV1(CurrenciesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
