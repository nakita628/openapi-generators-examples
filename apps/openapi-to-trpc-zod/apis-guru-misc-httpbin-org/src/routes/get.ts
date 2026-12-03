import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const getRouter = t.router({
  getGet: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
