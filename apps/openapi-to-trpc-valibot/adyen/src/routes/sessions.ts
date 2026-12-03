import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateCheckoutSessionRequestSchema,
  CreateCheckoutSessionResponseSchema,
  SessionResultResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  postSessions: t.procedure
    .input(CreateCheckoutSessionRequestSchema)
    .output(CreateCheckoutSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSessionsSessionId: t.procedure
    .input(v.object({ sessionId: v.string(), sessionResult: v.string() }))
    .output(SessionResultResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
