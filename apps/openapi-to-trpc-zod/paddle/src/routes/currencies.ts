import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CurrencyDefinitionSchema, MetaSchema } from '../components'

const t = initTRPC.create()

export const currenciesRouter = t.router({
  getCurrencies: t.procedure
    .output(z.object({ data: z.array(CurrencyDefinitionSchema), meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
