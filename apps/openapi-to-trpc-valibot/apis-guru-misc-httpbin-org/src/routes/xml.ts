import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const xmlRouter = t.router({
  getXml: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
