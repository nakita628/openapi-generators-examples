import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccount: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
