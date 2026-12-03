import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const openapiShaRouter = t.router({
  getOpenapiSha: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
