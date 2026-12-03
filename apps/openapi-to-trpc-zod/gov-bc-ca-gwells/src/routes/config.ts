import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const configRouter = t.router({
  getConfig: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
