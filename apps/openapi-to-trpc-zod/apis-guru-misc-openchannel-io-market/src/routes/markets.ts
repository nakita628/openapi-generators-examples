import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const marketsRouter = t.router({
  getMarketsThis: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
