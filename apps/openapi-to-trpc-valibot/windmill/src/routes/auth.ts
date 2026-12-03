import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LoginSchema, PasswordResetResponseSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthLogin: t.procedure.input(LoginSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthLoginTotpSetup: t.procedure
    .input(v.object({ email: v.string(), password: v.string() }))
    .output(v.object({ secret: v.string(), otpauth_url: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthLoginTotpEnable: t.procedure
    .input(v.object({ email: v.string(), password: v.string(), code: v.string() }))
    .output(v.object({ recovery_codes: v.array(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthIsSmtpConfigured: t.procedure.output(v.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthIsPasswordLoginDisabled: t.procedure.output(v.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthRequestPasswordReset: t.procedure
    .input(v.object({ email: v.pipe(v.string(), v.email()) }))
    .output(PasswordResetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthLoginLinkToken: t.procedure
    .input(v.object({ token: v.string(), rd: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthResetPassword: t.procedure
    .input(v.object({ token: v.string(), new_password: v.string() }))
    .output(PasswordResetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
