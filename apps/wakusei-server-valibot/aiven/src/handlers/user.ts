import { os } from '@orpc/server'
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

export const postUserPasswordStrength = os
  .route({
    method: 'POST',
    path: '/user/password_strength',
    tags: ['Users'],
    summary: 'Check password strength for a new user',
    successDescription: 'Response',
  })
  .input(CheckPasswordStrengthNewUserRequestBodySchema)
  .output(CheckPasswordStrengthNewUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserId = os
  .route({
    method: 'DELETE',
    path: '/user/{user_id}',
    tags: ['Users'],
    summary: 'Delete user account',
    successStatus: 204,
    successDescription: 'Delete user account',
  })
  .input(v.object({ user_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserPasswordResetVerificationCode = os
  .route({
    method: 'POST',
    path: '/user/password_reset/{verification_code}',
    tags: ['Users'],
    summary: 'Confirm user password reset',
    successDescription: 'Response',
  })
  .input(
    v.object({
      verification_code: v.string(),
      new_password: v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('New password')),
    }),
  )
  .output(UserPasswordResetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserPasswordResetRequest = os
  .route({
    method: 'POST',
    path: '/user/password_reset_request',
    tags: ['Users'],
    summary: 'Request user password reset',
    description: "<p>Request a password reset code to be sent to the user's email address.</p>",
    successDescription: 'Response',
  })
  .input(UserPasswordResetRequestRequestBodySchema)
  .output(UserPasswordResetRequestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserVerifyEmailVerificationCode = os
  .route({
    method: 'POST',
    path: '/user/verify_email/{verification_code}',
    tags: ['Users'],
    summary: 'Confirm user email address',
    description:
      '<p>Confirm user email address after user has received the confirm code via email.</p>',
    successDescription: 'Response',
  })
  .input(v.object({ verification_code: v.string() }))
  .output(UserVerifyEmailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserCreditCodeCreditCode = os
  .route({
    method: 'GET',
    path: '/user/credit_code/{credit_code}',
    tags: ['Users'],
    summary: 'Validate campaign credit code',
    successDescription: 'Response',
  })
  .input(v.object({ credit_code: v.string() }))
  .output(ValidateCreditCodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
