import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LoginSchema, PasswordResetResponseSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthLogin: t.procedure.input(LoginSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthLoginTotpSetup: t.procedure
    .input(z.object({ email: z.string(), password: z.string() }))
    .output(z.object({ secret: z.string(), otpauth_url: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthLoginTotpEnable: t.procedure
    .input(z.object({ email: z.string(), password: z.string(), code: z.string() }))
    .output(z.object({ recovery_codes: z.array(z.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthIsSmtpConfigured: t.procedure.output(z.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthIsPasswordLoginDisabled: t.procedure.output(z.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthRequestPasswordReset: t.procedure
    .input(z.object({ email: z.email() }))
    .output(PasswordResetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthLoginLinkToken: t.procedure
    .input(z.object({ token: z.string(), rd: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthResetPassword: t.procedure
    .input(z.object({ token: z.string(), new_password: z.string() }))
    .output(PasswordResetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
