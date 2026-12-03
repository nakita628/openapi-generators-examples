import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const deflateRouter = t.router({
  getDeflate: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
