import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const heartbeatRouter = t.router({
  getHeartbeat: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
