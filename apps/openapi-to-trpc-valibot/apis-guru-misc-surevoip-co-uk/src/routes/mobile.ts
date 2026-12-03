import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const mobileRouter = t.router({
  getMobile: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
