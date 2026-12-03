import { os } from '@orpc/server'
import {
  AuthCodeCreateDtoSchema,
  AuthCodeExchangeDtoSchema,
  AuthCodeResponseDtoSchema,
  AuthStatusResponseDtoSchema,
  ChangePasswordDtoSchema,
  LoginCredentialDtoSchema,
  LoginResponseDtoSchema,
  LogoutResponseDtoSchema,
  PinCodeChangeDtoSchema,
  PinCodeResetDtoSchema,
  PinCodeSetupDtoSchema,
  SessionUnlockDtoSchema,
  SignUpDtoSchema,
  UserAdminResponseDtoSchema,
  ValidateAccessTokenResponseDtoSchema,
} from '../components'

export const postAuthAdminSignUp = os
  .route({
    method: 'POST',
    path: '/auth/admin-sign-up',
    tags: ['Authentication'],
    summary: 'Register admin',
    description: 'Create the first admin user in the system.',
    successStatus: 201,
  })
  .input(SignUpDtoSchema)
  .output(UserAdminResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthChangePassword = os
  .route({
    method: 'POST',
    path: '/auth/change-password',
    tags: ['Authentication'],
    summary: 'Change password',
    description: 'Change the password of the current user.',
  })
  .input(ChangePasswordDtoSchema)
  .output(UserAdminResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthCode = os
  .route({
    method: 'POST',
    path: '/auth/code',
    tags: ['Authentication'],
    summary: 'Create app login code',
    description: 'Create a one-time code that the mobile app exchanges for a session.',
    successStatus: 201,
  })
  .input(AuthCodeCreateDtoSchema)
  .output(AuthCodeResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthExchange = os
  .route({
    method: 'POST',
    path: '/auth/exchange',
    tags: ['Authentication'],
    summary: 'Exchange app login code',
    description: 'Exchange a one-time code and its code verifier for a session.',
    successStatus: 201,
  })
  .input(AuthCodeExchangeDtoSchema)
  .output(LoginResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthLogin = os
  .route({
    method: 'POST',
    path: '/auth/login',
    tags: ['Authentication'],
    summary: 'Login',
    description: 'Login with username and password and receive a session token.',
    successStatus: 201,
  })
  .input(LoginCredentialDtoSchema)
  .output(LoginResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthLogout = os
  .route({
    method: 'POST',
    path: '/auth/logout',
    tags: ['Authentication'],
    summary: 'Logout',
    description: 'Logout the current user and invalidate the session token.',
  })
  .output(LogoutResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthPinCode = os
  .route({
    method: 'POST',
    path: '/auth/pin-code',
    tags: ['Authentication'],
    summary: 'Setup pin code',
    description: 'Setup a new pin code for the current user.',
    successStatus: 204,
  })
  .input(PinCodeSetupDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthPinCode = os
  .route({
    method: 'PUT',
    path: '/auth/pin-code',
    tags: ['Authentication'],
    summary: 'Change pin code',
    description: 'Change the pin code for the current user.',
    successStatus: 204,
  })
  .input(PinCodeChangeDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthPinCode = os
  .route({
    method: 'DELETE',
    path: '/auth/pin-code',
    tags: ['Authentication'],
    summary: 'Reset pin code',
    description: 'Reset the pin code for the current user by providing the account password',
    successStatus: 204,
  })
  .input(PinCodeResetDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthSessionLock = os
  .route({
    method: 'POST',
    path: '/auth/session/lock',
    tags: ['Authentication'],
    summary: 'Lock auth session',
    description: 'Remove elevated access to locked assets from the current session.',
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthSessionUnlock = os
  .route({
    method: 'POST',
    path: '/auth/session/unlock',
    tags: ['Authentication'],
    summary: 'Unlock auth session',
    description:
      'Temporarily grant the session elevated access to locked assets by providing the correct PIN code.',
    successStatus: 204,
  })
  .input(SessionUnlockDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthStatus = os
  .route({
    method: 'GET',
    path: '/auth/status',
    tags: ['Authentication'],
    summary: 'Retrieve auth status',
    description:
      'Get information about the current session, including whether the user has a password, and if the session can access locked assets.',
  })
  .output(AuthStatusResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthValidateToken = os
  .route({
    method: 'POST',
    path: '/auth/validateToken',
    tags: ['Authentication'],
    summary: 'Validate access token',
    description: 'Validate the current authorization method is still valid.',
  })
  .output(ValidateAccessTokenResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
