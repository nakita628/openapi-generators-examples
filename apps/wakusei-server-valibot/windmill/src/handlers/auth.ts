import { os } from '@orpc/server'
import * as v from 'valibot'
import { LoginSchema, PasswordResetResponseSchema } from '../components'

export const postAuthLogin = os
  .route({
    method: 'POST',
    path: '/auth/login',
    tags: ['user'],
    summary: 'login with password',
    successDescription:
      'Successfully authenticated. The session ID is returned in a cookie named `token` and as plaintext response. Preferred method of authorization is through the bearer token. The cookie is only for browser convenience.\n',
  })
  .input(LoginSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthLoginTotpSetup = os
  .route({
    method: 'POST',
    path: '/auth/login/totp/setup',
    tags: ['user'],
    summary: 'start the two-factor setup an instance requires, before a session exists',
    successDescription: 'the secret to register in an authenticator app',
  })
  .input(v.object({ email: v.string(), password: v.string() }))
  .output(v.object({ secret: v.string(), otpauth_url: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthLoginTotpEnable = os
  .route({
    method: 'POST',
    path: '/auth/login/totp/enable',
    tags: ['user'],
    summary: 'turn on the second factor started by loginTotpSetup and log in',
    successDescription:
      'Two-factor authentication is on and the session cookie is set. Returns the recovery codes, shown only once.\n',
  })
  .input(v.object({ email: v.string(), password: v.string(), code: v.string() }))
  .output(v.object({ recovery_codes: v.array(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthLogout = os
  .route({
    method: 'POST',
    path: '/auth/logout',
    tags: ['user'],
    summary: 'logout',
    successDescription: 'clear cookies and clear token (if applicable)',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthIsSmtpConfigured = os
  .route({
    method: 'GET',
    path: '/auth/is_smtp_configured',
    tags: ['user'],
    summary: 'check if SMTP is configured for password reset',
    successDescription: 'returns true if SMTP is configured',
  })
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthIsPasswordLoginDisabled = os
  .route({
    method: 'GET',
    path: '/auth/is_password_login_disabled',
    tags: ['user'],
    summary: 'check if password login is disabled instance-wide',
    successDescription: 'returns true if password login is disabled',
  })
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthRequestPasswordReset = os
  .route({
    method: 'POST',
    path: '/auth/request_password_reset',
    tags: ['user'],
    summary: 'request password reset email',
    successDescription: 'password reset email sent (if user exists)',
  })
  .input(v.object({ email: v.pipe(v.string(), v.email()) }))
  .output(PasswordResetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthLoginLinkToken = os
  .route({
    method: 'GET',
    path: '/auth/login_link/{token}',
    tags: ['user'],
    summary: 'consume a single-use login link, set the session cookie and redirect',
  })
  .input(v.object({ token: v.string(), rd: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthResetPassword = os
  .route({
    method: 'POST',
    path: '/auth/reset_password',
    tags: ['user'],
    summary: 'reset password using token',
    successDescription: 'password reset successfully',
  })
  .input(v.object({ token: v.string(), new_password: v.string() }))
  .output(PasswordResetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
