import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CurrencyDefinitionSchema, MetaSchema } from '../components'

const t = initTRPC.create()

export const currenciesRouter = t.router({
  getCurrencies: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(CurrencyDefinitionSchema), meta: MetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
