import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CountryDefinitionSchema, MetaSchema } from '../components'

const t = initTRPC.create()

export const countriesRouter = t.router({
  getCountries: t.procedure
    .output(v.object({ data: v.array(CountryDefinitionSchema), meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
