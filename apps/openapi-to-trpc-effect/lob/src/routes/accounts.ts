import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
