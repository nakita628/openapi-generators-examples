import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const livezRouter = t.router({
  getLivez: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
