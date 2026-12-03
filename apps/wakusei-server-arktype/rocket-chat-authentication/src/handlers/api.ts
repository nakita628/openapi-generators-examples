import { os } from '@orpc/server'
import { type } from 'arktype'

export const postApiV1Login = os
  .route({
    method: 'POST',
    path: '/api/v1/login',
    tags: ['Authentication'],
    summary: 'Login with Username and Password',
    description:
      "-  Although none of the body parameters are required, it's mandatory to include  either the `user` AND `password`  or only the `resume` parameter.\n\n- To authenticate a request, you need to pass the `userId` and `authToken` values from this JSON response object as headers in the request. The `authToken` is passed as `X-Auth-Token` header, while the `userId` as `X-User-Id` header.\n\n-  If LDAP authentication is enabled, you must maintain the login in the same way as you normally do. Similarly, if 2FA is enabled for an LDAP user, everything stays the same.\n  \n### Changelog\n| Version      | Description | \n | ---------------- | ------------|\n |1.0.0            | Added `avatarUrl` property to response       |\n |0.64.0            | Added `me` property.      |\n |0.60.0            | Added      |",
  })
  .input(
    type({
      'user?': type('string').describe('Your user name or email.'),
      'password?': type('string').describe('Your pasword.'),
      'resume?': type('string').describe('Your previously issued `authToken`.'),
      'code?': type('string').describe(
        'The 2FA code. It is required if your account has two-factor authentication enabled .',
      ),
    }),
  )
  .output(
    type({
      'status?': 'string',
      'data?': type({
        'authToken?': 'string',
        'userId?': 'string',
        'me?': type({
          '_id?': 'string',
          'name?': 'string',
          'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
          'status?': 'string',
          'statusConnection?': 'string',
          'username?': 'string',
          'utcOffset?': 'number.integer',
          'active?': 'boolean',
          'roles?': 'string[]',
          'settings?': type({ 'preferences?': type({}) }),
          'avatarUrl?': 'string',
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Logout = os
  .route({
    method: 'POST',
    path: '/api/v1/logout',
    tags: ['Authentication'],
    summary: 'Logout',
    description: 'Invalidate your REST API authentication token.',
  })
  .output(type({ 'status?': 'string', 'data?': type({ 'message?': 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LoginCodeRedeem = os
  .route({
    method: 'POST',
    path: '/api/v1/loginCode.redeem',
    tags: ['Authentication'],
    summary: 'Redeem Login Code',
    description:
      'Redeems a one-time OAuth login code and returns the `loginToken` and `userId`. Use these values as the `X-Auth-Token` and `X-User-Id` headers in authenticated requests.\n\nThis endpoint does not require authentication. Each code is single-use, expires after 60 seconds, and is limited to 10 redemption requests per minute per caller.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.7.0   | Added       |',
  })
  .input(
    type({
      code: type('string')
        .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'))
        .describe('The one-time login code issued by the server-side OAuth flow.'),
      '+': 'reject',
    }),
  )
  .output(type({ loginToken: 'string', userId: 'string', success: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Me = os
  .route({
    method: 'GET',
    path: '/api/v1/me',
    tags: ['Authentication'],
    summary: 'Get Profile Information',
    description:
      'Quick information about the authenticated user.\n### Changelog\n | Version      | Description | \n | ---------------- | ------------|\n |1.0.0            | Added `avatarUrl` property to response       |\n |0.68.0            | Added `customFields` property.      |\n |0.48.0            | Added      |',
    successDescription:
      "OK \n\nThe `customFields` parameter won't be returned if it doesn't exist on the workspace.",
  })
  .output(
    type({
      '_id?': 'string',
      'name?': 'string',
      'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
      'status?': 'string',
      'statusConnection?': 'string',
      'username?': 'string',
      'utcOffset?': 'number.integer',
      'active?': 'boolean',
      'roles?': 'string[]',
      'settings?': type({
        'preferences?': type({
          'enableAutoAway?': 'boolean',
          'idleTimeoutLimit?': 'number.integer',
          'desktopNotificationDuration?': 'number.integer',
          'audioNotifications?': 'string',
          'desktopNotifications?': 'string',
          'mobileNotifications?': 'string',
          'unreadAlert?': 'boolean',
          'useEmojis?': 'boolean',
          'convertAsciiEmoji?': 'boolean',
          'autoImageLoad?': 'boolean',
          'saveMobileBandwidth?': 'boolean',
          'collapseMediaByDefault?': 'boolean',
          'hideUsernames?': 'boolean',
          'hideRoles?': 'boolean',
          'hideFlexTab?': 'boolean',
          'hideAvatars?': 'boolean',
          'roomsListExhibitionMode?': 'string',
          'sidebarViewMode?': 'string',
          'sidebarHideAvatar?': 'boolean',
          'sidebarShowUnread?': 'boolean',
          'sidebarShowFavorites?': 'boolean',
          'sendOnEnter?': 'string',
          'messageViewMode?': 'number.integer',
          'emailNotificationMode?': 'string',
          'roomCounterSidebar?': 'boolean',
          'newRoomNotification?': 'string',
          'newMessageNotification?': 'string',
          'muteFocusedConversations?': 'boolean',
          'notificationsSoundVolume?': 'number.integer',
        }),
      }),
      'customFields?': type({ 'twitter?': 'string' }),
      'avatarUrl?': 'string',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Users2faEnableEmail = os
  .route({
    method: 'POST',
    path: '/api/v1/users.2fa.enableEmail',
    tags: ['Two-Factor Authentication'],
    summary: 'Enable 2FA via Email',
    description:
      'Enable email two-factor authentication for your account. This endpoint only works if the user has at least one verified email. ',
  })
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Users2faSendEmailCode = os
  .route({
    method: 'POST',
    path: '/api/v1/users.2fa.sendEmailCode',
    tags: ['Two-Factor Authentication'],
    summary: 'Send 2FA Email Code',
  })
  .input(type({ emailOrUsername: type('string').describe('Enter the email or username.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Users2faDisableEmail = os
  .route({
    method: 'POST',
    path: '/api/v1/users.2fa.disableEmail',
    tags: ['Two-Factor Authentication'],
    summary: 'Disable 2FA via Email',
    description: 'Disable two-factor authentication via email. The 2FA code is required.',
  })
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersEnableTotp = os
  .route({
    method: 'POST',
    path: '/api/v1/users.enableTotp',
    tags: ['Two-Factor Authentication'],
    summary: 'Enable TOTP 2FA',
    description:
      'Starts the TOTP enrollment for your own account and returns the shared `secret` and the `url` to render as a QR code in an authenticator app. Call `users.validateTotp` with a code from the app to finish the enrollment.\n\nThis endpoint requires two-factor verification, so the account owner confirms their identity with an existing second factor before a new authenticator is registered. Requests are limited to five per minute.\n\nThis endpoint replaces the `2fa:enable` real-time method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.8.0   | Added       |',
  })
  .output(type({ secret: 'string', url: 'string', success: 'boolean', '+': 'reject' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersValidateTotp = os
  .route({
    method: 'POST',
    path: '/api/v1/users.validateTotp',
    tags: ['Two-Factor Authentication'],
    summary: 'Validate TOTP Code',
    description:
      'Finishes the TOTP enrollment started with `users.enableTotp` by validating a code from the authenticator app, and returns the backup `codes` for the account. The other login tokens of the account are rotated, except personal access tokens.\n\nThis endpoint requires two-factor verification. Requests are limited to five per minute.\n\nThis endpoint replaces the `2fa:validateTempToken` real-time method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.8.0   | Added       |',
  })
  .input(
    type({
      code: type('string').describe('The code shown by the authenticator app for the account.'),
      '+': 'reject',
    }),
  )
  .output(
    type({
      codes: type('string[]').describe('The backup codes of the account.'),
      success: 'boolean',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersDisableTotp = os
  .route({
    method: 'POST',
    path: '/api/v1/users.disableTotp',
    tags: ['Two-Factor Authentication'],
    summary: 'Disable TOTP 2FA',
    description:
      'Disables the authenticator app (TOTP) two-factor authentication of your own account. The code from the authenticator app is required in the body. Requests are limited to five per minute.\n\nThis endpoint replaces the `2fa:disable` real-time method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.8.0   | Added       |',
  })
  .input(
    type({
      code: type('string').describe('The code shown by the authenticator app for the account.'),
      '+': 'reject',
    }),
  )
  .output(type({ disabled: 'boolean', success: 'boolean', '+': 'reject' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersRegenerateTotpCodes = os
  .route({
    method: 'POST',
    path: '/api/v1/users.regenerateTotpCodes',
    tags: ['Two-Factor Authentication'],
    summary: 'Regenerate TOTP Backup Codes',
    description:
      'Generates a new set of backup codes for the authenticator app (TOTP) two-factor authentication of your own account and returns them. The previous backup codes stop working. The code from the authenticator app is required in the body. Requests are limited to five per minute.\n\nThis endpoint replaces the `2fa:regenerateCodes` real-time method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.8.0   | Added       |',
  })
  .input(
    type({
      code: type('string').describe('The code shown by the authenticator app for the account.'),
      '+': 'reject',
    }),
  )
  .output(
    type({
      codes: type('string[]').describe('The new backup codes of the account.'),
      success: 'boolean',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersTotpCodesRemaining = os
  .route({
    method: 'GET',
    path: '/api/v1/users.totpCodesRemaining',
    tags: ['Two-Factor Authentication'],
    summary: 'Get Remaining TOTP Codes',
    description:
      'Returns how many backup codes are left for the authenticator app (TOTP) two-factor authentication of your own account. Requests are limited to five per minute.\n\nThis endpoint replaces the `2fa:checkCodesRemaining` real-time method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.8.0   | Added       |',
  })
  .output(type({ remaining: 'number', success: 'boolean', '+': 'reject' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TwoFactorChallengesSendEmailCode = os
  .route({
    method: 'POST',
    path: '/api/v1/twoFactorChallenges.sendEmailCode',
    tags: ['Two-Factor Authentication'],
    summary: 'Send Two-Factor Challenge Email Code',
    description:
      'Sends a new email code for an OAuth two-factor authentication challenge.\n\nThis endpoint does not require authentication. The challenge must exist, must not be expired, and must use the `email` method. Requests are limited to 5 per minute per caller.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.7.0   | Added       |',
  })
  .input(
    type({
      challengeId: type('string').describe(
        'The ID of the pending two-factor challenge returned by the login flow.',
      ),
      '+': 'reject',
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TwoFactorChallengesVerifyChallenge = os
  .route({
    method: 'POST',
    path: '/api/v1/twoFactorChallenges.verifyChallenge',
    tags: ['Two-Factor Authentication'],
    summary: 'Verify Two-Factor Challenge',
    description:
      'Verifies the email or TOTP code for an OAuth two-factor authentication challenge and returns the `loginToken` and `userId`.\n\nThis endpoint does not require authentication. Requests are limited to 5 per minute per caller. The challenge is removed when the maximum number of failed attempts is reached.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.7.0   | Added       |',
  })
  .input(
    type({
      challengeId: type('string').describe(
        'The ID of the pending two-factor challenge returned by the login flow.',
      ),
      code: type('string').describe('The two-factor code provided by the user for the challenge.'),
      '+': 'reject',
    }),
  )
  .output(type({ loginToken: 'string', userId: 'string', success: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
