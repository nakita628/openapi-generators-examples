import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const xProxyEnabledRouter = t.router({
  postXProxyEnabled: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchXProxyEnabled: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
