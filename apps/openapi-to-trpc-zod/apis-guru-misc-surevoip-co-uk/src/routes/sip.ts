import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const sipRouter = t.router({
  getSip: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
