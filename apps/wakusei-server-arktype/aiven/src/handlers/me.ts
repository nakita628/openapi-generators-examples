import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CheckPasswordStrengthExistingUserRequestBodySchema,
  CheckPasswordStrengthExistingUserResponseSchema,
  TwoFactorAuthConfigureOTPRequestBodySchema,
  TwoFactorAuthConfigureOTPResponseSchema,
  TwoFactorAuthConfigureRequestBodySchema,
  TwoFactorAuthConfigureResponseSchema,
  UserAccountInvitesAcceptResponseSchema,
  UserAccountInvitesListResponseSchema,
  UserAccountInvitesRejectResponseSchema,
  UserAuthenticationMethodDeleteResponseSchema,
  UserAuthenticationMethodsListResponseSchema,
  UserExpireTokensResponseSchema,
  UserInfoResponseSchema,
  UserLogoutResponseSchema,
  UserPasswordChangeRequestBodySchema,
  UserPasswordChangeResponseSchema,
  UserUpdateRequestBodySchema,
  UserUpdateResponseSchema,
  ValidateReferralCodeResponseSchema,
} from '../components'

export const postMePasswordStrength = os
  .route({
    method: 'POST',
    path: '/me/password_strength',
    tags: ['Users'],
    summary: 'Check password strength for an existing user',
    successDescription: 'Response',
  })
  .input(CheckPasswordStrengthExistingUserRequestBodySchema)
  .output(CheckPasswordStrengthExistingUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMe2fa = os
  .route({
    method: 'PUT',
    path: '/me/2fa',
    tags: ['Users'],
    summary: 'Configure two-factor authentication',
    successDescription: 'Response',
  })
  .input(TwoFactorAuthConfigureRequestBodySchema)
  .output(TwoFactorAuthConfigureResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMe2faOtp = os
  .route({
    method: 'PUT',
    path: '/me/2fa/otp',
    tags: ['Users'],
    summary: 'Complete one-time password configuration',
    successDescription: 'Response',
  })
  .input(TwoFactorAuthConfigureOTPRequestBodySchema)
  .output(TwoFactorAuthConfigureOTPResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeAccountInvitesAccept = os
  .route({
    method: 'POST',
    path: '/me/account/invites/accept',
    tags: ['Users'],
    summary: 'Accept all invites for a single account',
    description:
      '<p>The API endpoint /v1/me/account/invites/accept is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invitation/{user_email} instead. It will be removed on 2026-05-19.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .output(UserAccountInvitesAcceptResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeAccountInvites = os
  .route({
    method: 'GET',
    path: '/me/account/invites',
    tags: ['Users'],
    summary: 'List pending account invites',
    description:
      '<p>The API endpoint /v1/me/account/invites is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invitation instead. It will be removed on 2026-05-19.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .output(UserAccountInvitesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeAccountInvitesReject = os
  .route({
    method: 'POST',
    path: '/me/account/invites/reject',
    tags: ['Users'],
    summary: 'Reject invite to a team',
    description:
      '<p>The API endpoint /v1/me/account/invites/reject is deprecated and will be removed on 2026-04-21.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .output(UserAccountInvitesRejectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeAuthenticationMethodsUserAuthenticationMethodId = os
  .route({
    method: 'DELETE',
    path: '/me/authentication_methods/{user_authentication_method_id}',
    tags: ['Users'],
    summary: 'Delete linked authentication method, and revoke all associated access tokens',
    successDescription: 'Response',
  })
  .input(type({ user_authentication_method_id: type('string') }))
  .output(UserAuthenticationMethodDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeAuthenticationMethods = os
  .route({
    method: 'GET',
    path: '/me/authentication_methods',
    tags: ['Users'],
    summary: 'List linked authentication methods',
    successDescription: 'Response',
  })
  .output(UserAuthenticationMethodsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeExpireTokens = os
  .route({
    method: 'POST',
    path: '/me/expire_tokens',
    tags: ['Users'],
    summary: 'Expire all authorization tokens',
    successDescription: 'Response',
  })
  .output(UserExpireTokensResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMe = os
  .route({
    method: 'GET',
    path: '/me',
    tags: ['Users'],
    summary: "Get information for the current session's user",
    successDescription: 'Response',
  })
  .output(UserInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMe = os
  .route({
    method: 'PATCH',
    path: '/me',
    tags: ['Users'],
    summary: 'Edit profile',
    description:
      "<p>Updates details for the user. Returns user's updated information upon success.</p>",
    successDescription: 'Response',
  })
  .input(UserUpdateRequestBodySchema)
  .output(UserUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeLogout = os
  .route({
    method: 'POST',
    path: '/me/logout',
    tags: ['Users'],
    summary: 'Logout user, removing current authentication token',
    successDescription: 'Response',
  })
  .output(UserLogoutResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMePassword = os
  .route({
    method: 'PUT',
    path: '/me/password',
    tags: ['Users'],
    summary: 'Change user password',
    description:
      '<p>Sets a new password for the user. Immediately expires all existing authentication tokens.</p>',
    successDescription: 'Response',
  })
  .input(UserPasswordChangeRequestBodySchema)
  .output(UserPasswordChangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeReferralValidationReferralCode = os
  .route({
    method: 'GET',
    path: '/me/referral/validation/{referral_code}',
    tags: ['Users'],
    summary: 'Validate referral_code code',
    successDescription: 'Response',
  })
  .input(type({ referral_code: type('string') }))
  .output(ValidateReferralCodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
