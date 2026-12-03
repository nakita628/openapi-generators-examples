import { os } from '@orpc/server'
import { type } from 'arktype'

export const postAuthLogin = os
  .route({
    method: 'POST',
    path: '/auth/login',
    summary: ' Login',
    description: 'Authenticate user via email/password and return access/refresh tokens.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthLogout = os
  .route({
    method: 'GET',
    path: '/auth/logout',
    summary: ' Logout',
    description: 'Log out of every browser session by revoking its tokens, and clear the cookies.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthRefresh = os
  .route({
    method: 'POST',
    path: '/auth/refresh',
    summary: ' Refresh Tokens',
    description: 'Refresh access and refresh tokens.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthPasswordResetEmail = os
  .route({
    method: 'POST',
    path: '/auth/password-reset-email',
    summary: ' Initiate Password Reset',
    description: 'Send password reset email to user.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthPasswordReset = os
  .route({
    method: 'POST',
    path: '/auth/password-reset',
    summary: ' Reset Password',
    description: 'Reset user password using a valid reset token.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthLdapLogin = os
  .route({
    method: 'POST',
    path: '/auth/ldap/login',
    summary: ' Ldap Login',
    description: 'Authenticate user via LDAP and return access/refresh tokens.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
