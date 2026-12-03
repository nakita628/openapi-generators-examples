import { initTRPC, TRPCError } from '@trpc/server'
import { GetCountries200ResponseSchema } from '../components'

const t = initTRPC.create()

export const countriesRouter = t.router({
  getCountries: t.procedure.output(GetCountries200ResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
