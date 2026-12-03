import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const languagesRouter = t.router({
  getLanguages: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
