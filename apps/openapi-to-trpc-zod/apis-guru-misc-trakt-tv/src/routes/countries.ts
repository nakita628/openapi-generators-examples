import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const countriesRouter = t.router({
  getCountriesType: t.procedure.input(z.object({ type: z.enum(['movies', 'shows']) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
