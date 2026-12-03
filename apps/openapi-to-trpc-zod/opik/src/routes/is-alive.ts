import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const isAliveRouter = t.router({
  getIsAlivePing: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIsAliveVer: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
