import { initTRPC, TRPCError } from '@trpc/server'
import {
  AuthenticationSessionRequestSchema,
  AuthenticationSessionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  postSessions: t.procedure
    .input(AuthenticationSessionRequestSchema)
    .output(AuthenticationSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
