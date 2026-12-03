import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CountryDefinitionSchema, MetaSchema } from '../components'

const t = initTRPC.create()

export const countriesRouter = t.router({
  getCountries: t.procedure
    .output(z.object({ data: z.array(CountryDefinitionSchema), meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
