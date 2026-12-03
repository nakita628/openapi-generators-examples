import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const partnersRouter = t.router({
  getPartners: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
