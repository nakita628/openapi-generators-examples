import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const brotliRouter = t.router({
  getBrotli: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
