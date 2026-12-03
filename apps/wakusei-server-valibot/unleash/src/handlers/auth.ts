import { os } from '@orpc/server'
import {
  ChangePasswordSchemaSchema,
  EmailSchemaSchema,
  LoginSchemaSchema,
  TokenUserSchemaSchema,
  UserSchemaSchema,
  ValidatePasswordSchemaSchema,
} from '../components'

export const postAuthSimpleLogin = os
  .route({
    method: 'POST',
    path: '/auth/simple/login',
    tags: ['Auth'],
    summary: 'Log in',
    description: 'Logs in the user and creates an active session',
    successDescription: 'userSchema',
  })
  .input(LoginSchemaSchema)
  .output(UserSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthResetValidate = os
  .route({
    method: 'GET',
    path: '/auth/reset/validate',
    tags: ['Auth'],
    summary: 'Validates a token',
    description: 'If the token is valid returns the user that owns the token',
    successDescription: 'tokenUserSchema',
  })
  .output(TokenUserSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthResetPassword = os
  .route({
    method: 'POST',
    path: '/auth/reset/password',
    tags: ['Auth'],
    summary: 'Changes a user password',
    description:
      'Allows users with a valid reset token to reset their password without remembering their old password',
    successDescription: 'This response has no body.',
  })
  .input(ChangePasswordSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthResetValidatePassword = os
  .route({
    method: 'POST',
    path: '/auth/reset/validate-password',
    tags: ['Auth'],
    summary: 'Validates password',
    description:
      'Verifies that the password adheres to the [Unleash password guidelines](https://docs.getunleash.io/using-unleash/deploy/configuring-unleash#securing-unleash)',
    successDescription: 'This response has no body.',
  })
  .input(ValidatePasswordSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthResetPasswordEmail = os
  .route({
    method: 'POST',
    path: '/auth/reset/password-email',
    tags: ['Auth'],
    summary: 'Reset password',
    description:
      'Requests a password reset email for the user. This email can be used to reset the password for a user that has forgotten their password',
    successDescription: 'This response has no body.',
  })
  .input(EmailSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
