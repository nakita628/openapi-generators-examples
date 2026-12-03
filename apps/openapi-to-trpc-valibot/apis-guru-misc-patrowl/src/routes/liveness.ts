import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const livenessRouter = t.router({
  getLiveness: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
