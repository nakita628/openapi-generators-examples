import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const versionsRouter = t.router({
  getVersions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
