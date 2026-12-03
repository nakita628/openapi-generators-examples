import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const countriesRouter = t.router({
  getCountries: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
