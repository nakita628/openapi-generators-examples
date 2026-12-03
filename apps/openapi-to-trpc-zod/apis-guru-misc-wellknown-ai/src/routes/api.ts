import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiPlugins: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
