import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const licensesRouter = t.router({
  getLicenses: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
