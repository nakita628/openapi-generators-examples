import { initTRPC, TRPCError } from '@trpc/server'
import { ApplePaySessionRequestSchema, ApplePaySessionResponseSchema } from '../components'

const t = initTRPC.create()

export const applePayRouter = t.router({
  postApplePaySessions: t.procedure
    .input(ApplePaySessionRequestSchema)
    .output(ApplePaySessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
