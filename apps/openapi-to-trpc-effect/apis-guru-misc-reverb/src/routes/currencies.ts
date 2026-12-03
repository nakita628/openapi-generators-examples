import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const currenciesRouter = t.router({
  getCurrenciesDisplay: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCurrenciesListing: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
