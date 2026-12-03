import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const robotsTxtRouter = t.router({
  getRobotsTxt: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
