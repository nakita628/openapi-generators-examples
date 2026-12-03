import { initTRPC, TRPCError } from '@trpc/server'
import { LogoutRequestSchema, LogoutResponseSchema } from '../components'

const t = initTRPC.create()

export const logoutRouter = t.router({
  postLogout: t.procedure
    .input(LogoutRequestSchema)
    .output(LogoutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
