import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const requestApiKeyRouter = t.router({
  postRequestApiKey: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
