import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CurrencyDefinitionSchema, MetaSchema } from '../components'

const t = initTRPC.create()

export const currenciesRouter = t.router({
  getCurrencies: t.procedure
    .output(v.object({ data: v.array(CurrencyDefinitionSchema), meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
