import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const countriesRouter = t.router({
  getCountriesType: t.procedure
    .input(v.object({ type: v.picklist(['movies', 'shows']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
