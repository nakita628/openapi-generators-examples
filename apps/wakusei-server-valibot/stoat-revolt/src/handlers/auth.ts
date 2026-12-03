import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccountInfoSchema,
  DataAccountDeletionSchema,
  DataChangeEmailSchema,
  DataChangePasswordSchema,
  DataCreateAccountSchema,
  DataLoginSchema,
  DataPasswordResetSchema,
  DataResendVerificationSchema,
  DataSendPasswordResetSchema,
  MFAMethodSchema,
  MFAResponseSchema,
  MFATicketSchema,
  MultiFactorStatusSchema,
  ResponseLoginSchema,
  ResponseTotpSecretSchema,
  ResponseVerifySchema,
  SessionInfoSchema,
} from '../components'

export const postAuthAccountCreate = os
  .route({
    method: 'POST',
    path: '/auth/account/create',
    tags: ['Account'],
    summary: 'Create Account',
    description: 'Create a new account.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(DataCreateAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthAccountReverify = os
  .route({
    method: 'POST',
    path: '/auth/account/reverify',
    tags: ['Account'],
    summary: 'Resend Verification',
    description: 'Resend account creation verification email.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(DataResendVerificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthAccountDelete = os
  .route({
    method: 'POST',
    path: '/auth/account/delete',
    tags: ['Account'],
    summary: 'Delete Account',
    description: 'Request to have an account deleted.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthAccountDelete = os
  .route({
    method: 'PUT',
    path: '/auth/account/delete',
    tags: ['Account'],
    summary: 'Confirm Account Deletion',
    description: 'Schedule an account for deletion by confirming the received token.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(DataAccountDeletionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthAccount = os
  .route({
    method: 'GET',
    path: '/auth/account/',
    tags: ['Account'],
    summary: 'Fetch Account',
    description: 'Fetch account information from the current session.',
  })
  .output(AccountInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthAccountDisable = os
  .route({
    method: 'POST',
    path: '/auth/account/disable',
    tags: ['Account'],
    summary: 'Disable Account',
    description: 'Disable an account.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAuthAccountChangePassword = os
  .route({
    method: 'PATCH',
    path: '/auth/account/change/password',
    tags: ['Account'],
    summary: 'Change Password',
    description: 'Change the current account password.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(DataChangePasswordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAuthAccountChangeEmail = os
  .route({
    method: 'PATCH',
    path: '/auth/account/change/email',
    tags: ['Account'],
    summary: 'Change Email',
    description: 'Change the associated account email.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(DataChangeEmailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthAccountVerifyCode = os
  .route({
    method: 'POST',
    path: '/auth/account/verify/{code}',
    tags: ['Account'],
    summary: 'Verify Email',
    description: 'Verify an email address.',
  })
  .input(v.object({ code: v.string() }))
  .output(ResponseVerifySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthAccountResetPassword = os
  .route({
    method: 'POST',
    path: '/auth/account/reset_password',
    tags: ['Account'],
    summary: 'Send Password Reset',
    description: 'Send an email to reset account password.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(DataSendPasswordResetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAuthAccountResetPassword = os
  .route({
    method: 'PATCH',
    path: '/auth/account/reset_password',
    tags: ['Account'],
    summary: 'Password Reset',
    description: 'Confirm password reset and change the password.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(DataPasswordResetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthSessionLogin = os
  .route({
    method: 'POST',
    path: '/auth/session/login',
    tags: ['Session'],
    summary: 'Login',
    description: 'Login to an account.',
  })
  .input(DataLoginSchema)
  .output(ResponseLoginSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthSessionLogout = os
  .route({
    method: 'POST',
    path: '/auth/session/logout',
    tags: ['Session'],
    summary: 'Logout',
    description: 'Delete current session.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthSessionAll = os
  .route({
    method: 'GET',
    path: '/auth/session/all',
    tags: ['Session'],
    summary: 'Fetch Sessions',
    description: 'Fetch all sessions associated with this account.',
  })
  .output(v.array(SessionInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthSessionAll = os
  .route({
    method: 'DELETE',
    path: '/auth/session/all',
    tags: ['Session'],
    summary: 'Delete All Sessions',
    description: 'Delete all active sessions, optionally including current one.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      revoke_self: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthSessionId = os
  .route({
    method: 'DELETE',
    path: '/auth/session/{id}',
    tags: ['Session'],
    summary: 'Revoke Session',
    description: 'Delete a specific active session.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAuthSessionId = os
  .route({
    method: 'PATCH',
    path: '/auth/session/{id}',
    tags: ['Session'],
    summary: 'Edit Session',
    description: 'Edit current session information.',
  })
  .input(
    v.object({
      id: v.string(),
      friendly_name: v.pipe(v.string(), v.description('Session friendly name')),
    }),
  )
  .output(SessionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthMfaTicket = os
  .route({
    method: 'PUT',
    path: '/auth/mfa/ticket',
    tags: ['MFA'],
    summary: 'Create MFA ticket',
    description: 'Create a new MFA ticket or validate an existing one.',
  })
  .input(MFAResponseSchema)
  .output(MFATicketSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthMfa = os
  .route({
    method: 'GET',
    path: '/auth/mfa/',
    tags: ['MFA'],
    summary: 'MFA Status',
    description: 'Fetch MFA status of an account.',
  })
  .output(MultiFactorStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthMfaRecovery = os
  .route({
    method: 'POST',
    path: '/auth/mfa/recovery',
    tags: ['MFA'],
    summary: 'Fetch Recovery Codes',
    description: 'Fetch recovery codes for an account.',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAuthMfaRecovery = os
  .route({
    method: 'PATCH',
    path: '/auth/mfa/recovery',
    tags: ['MFA'],
    summary: 'Generate Recovery Codes',
    description: 'Re-generate recovery codes for an account.',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthMfaMethods = os
  .route({
    method: 'GET',
    path: '/auth/mfa/methods',
    tags: ['MFA'],
    summary: 'Get MFA Methods',
    description: 'Fetch available MFA methods.',
  })
  .output(v.array(MFAMethodSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthMfaTotp = os
  .route({
    method: 'POST',
    path: '/auth/mfa/totp',
    tags: ['MFA'],
    summary: 'Generate TOTP Secret',
    description: 'Generate a new secret for TOTP.',
  })
  .output(ResponseTotpSecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthMfaTotp = os
  .route({
    method: 'PUT',
    path: '/auth/mfa/totp',
    tags: ['MFA'],
    summary: 'Enable TOTP 2FA',
    description: 'Generate a new secret for TOTP.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(MFAResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthMfaTotp = os
  .route({
    method: 'DELETE',
    path: '/auth/mfa/totp',
    tags: ['MFA'],
    summary: 'Disable TOTP 2FA',
    description: 'Disable TOTP 2FA for an account.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
