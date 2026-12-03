import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const streamRouter = t.router({
  getStreamHep: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
