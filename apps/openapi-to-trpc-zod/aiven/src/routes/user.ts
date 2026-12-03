import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CheckPasswordStrengthNewUserRequestBodySchema,
  CheckPasswordStrengthNewUserResponseSchema,
  UserPasswordResetRequestRequestBodySchema,
  UserPasswordResetRequestResponseSchema,
  UserPasswordResetResponseSchema,
  UserVerifyEmailResponseSchema,
  ValidateCreditCodeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  postUserPasswordStrength: t.procedure
    .input(CheckPasswordStrengthNewUserRequestBodySchema)
    .output(CheckPasswordStrengthNewUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserId: t.procedure.input(z.object({ user_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserPasswordResetVerificationCode: t.procedure
    .input(
      z.object({
        verification_code: z.string(),
        new_password: z.string().max(256).meta({ description: 'New password' }),
      }),
    )
    .output(UserPasswordResetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserPasswordResetRequest: t.procedure
    .input(UserPasswordResetRequestRequestBodySchema)
    .output(UserPasswordResetRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserVerifyEmailVerificationCode: t.procedure
    .input(z.object({ verification_code: z.string() }))
    .output(UserVerifyEmailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserCreditCodeCreditCode: t.procedure
    .input(z.object({ credit_code: z.string() }))
    .output(ValidateCreditCodeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
