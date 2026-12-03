import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const pluginsRouter = t.router({
  getPlugins: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
