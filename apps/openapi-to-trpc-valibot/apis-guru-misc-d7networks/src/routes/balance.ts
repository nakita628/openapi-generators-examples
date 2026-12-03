import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const balanceRouter = t.router({
  getBalance: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
