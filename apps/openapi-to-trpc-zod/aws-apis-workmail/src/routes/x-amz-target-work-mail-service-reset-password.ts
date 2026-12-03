import { initTRPC, TRPCError } from '@trpc/server'
import { ResetPasswordRequestSchema, ResetPasswordResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceResetPasswordRouter = t.router({
  postXAmzTargetWorkMailServiceResetPassword: t.procedure
    .input(ResetPasswordRequestSchema)
    .output(ResetPasswordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
