import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const logoutXAmzSsoBearerTokenRouter = t.router({
  postLogoutXAmzSsoBearerToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
