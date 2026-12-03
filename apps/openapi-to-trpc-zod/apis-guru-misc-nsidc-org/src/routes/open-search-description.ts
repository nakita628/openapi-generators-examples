import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const OpenSearchDescriptionRouter = t.router({
  getOpenSearchDescription: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
