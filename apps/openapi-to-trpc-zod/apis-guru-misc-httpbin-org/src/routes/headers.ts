import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const headersRouter = t.router({
  getHeaders: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
