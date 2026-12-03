import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  deleteUserUserId: t.procedure.input(v.object({ user_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserPasswordResetVerificationCode: t.procedure
    .input(
      v.object({
        verification_code: v.string(),
        new_password: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('New password'),
        ),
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
    .input(v.object({ verification_code: v.string() }))
    .output(UserVerifyEmailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserCreditCodeCreditCode: t.procedure
    .input(v.object({ credit_code: v.string() }))
    .output(ValidateCreditCodeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
