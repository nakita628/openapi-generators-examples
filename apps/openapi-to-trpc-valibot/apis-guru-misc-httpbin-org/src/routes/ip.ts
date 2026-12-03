import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const ipRouter = t.router({
  getIp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
