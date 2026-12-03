import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const cookiesRouter = t.router({
  getCookies: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
