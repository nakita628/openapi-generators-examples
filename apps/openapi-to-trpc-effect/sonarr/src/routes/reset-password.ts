import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const resetPasswordRouter = t.router({
  postResetPasswordRequest: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postResetPassword: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
