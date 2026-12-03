import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const websocketRouter = t.router({
  getWebsocket: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
