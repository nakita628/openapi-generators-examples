import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const openapiRouter = t.router({
  getOpenapi: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
