import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.partial(
      v.object({
        user: v.pipe(
          v.string(),
          v.description('Your user name or email.'),
          v.metadata({ examples: ['myusername'] }),
        ),
        password: v.pipe(
          v.string(),
          v.description('Your pasword.'),
          v.metadata({ examples: ['my$up3erP@ssw0rd'] }),
        ),
        resume: v.pipe(
          v.string(),
          v.description('Your previously issued `authToken`.'),
          v.metadata({ examples: ['9HqLlyZOugoStsXCUfD_0YdwnNnunAJF8V47U3QHXSq'] }),
        ),
        code: v.pipe(
          v.string(),
          v.description(
            'The 2FA code. It is required if your account has two-factor authentication enabled .',
          ),
          v.metadata({ examples: ['2246d10'] }),
        ),
      }),
    ),
  )
  .output(
    v.partial(
      v.object({
        status: v.string(),
        data: v.partial(
          v.object({
            authToken: v.string(),
            userId: v.string(),
            me: v.partial(
              v.object({
                _id: v.string(),
                name: v.string(),
                emails: v.array(
                  v.partial(v.object({ address: v.string(), verified: v.boolean() })),
                ),
                status: v.string(),
                statusConnection: v.string(),
                username: v.string(),
                utcOffset: v.pipe(v.number(), v.integer()),
                active: v.boolean(),
                roles: v.array(v.string()),
                settings: v.partial(v.object({ preferences: v.object({}) })),
                avatarUrl: v.string(),
              }),
            ),
          }),
        ),
      }),
    ),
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
  .output(
    v.partial(v.object({ status: v.string(), data: v.partial(v.object({ message: v.string() })) })),
  )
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
    v.strictObject({
      code: v.pipe(
        v.pipe(v.string(), v.codePoints(64)),
        v.description('The one-time login code issued by the server-side OAuth flow.'),
        v.metadata({
          examples: ['4f1d2c3b4a5968778695a4b3c2d1e0f1123456789abcdef00fedcba987654321'],
        }),
      ),
    }),
  )
  .output(v.object({ loginToken: v.string(), userId: v.string(), success: v.boolean() }))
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
    v.partial(
      v.object({
        _id: v.string(),
        name: v.string(),
        emails: v.array(v.partial(v.object({ address: v.string(), verified: v.boolean() }))),
        status: v.string(),
        statusConnection: v.string(),
        username: v.string(),
        utcOffset: v.pipe(v.number(), v.integer()),
        active: v.boolean(),
        roles: v.array(v.string()),
        settings: v.partial(
          v.object({
            preferences: v.partial(
              v.object({
                enableAutoAway: v.boolean(),
                idleTimeoutLimit: v.pipe(v.number(), v.integer()),
                desktopNotificationDuration: v.pipe(v.number(), v.integer()),
                audioNotifications: v.string(),
                desktopNotifications: v.string(),
                mobileNotifications: v.string(),
                unreadAlert: v.boolean(),
                useEmojis: v.boolean(),
                convertAsciiEmoji: v.boolean(),
                autoImageLoad: v.boolean(),
                saveMobileBandwidth: v.boolean(),
                collapseMediaByDefault: v.boolean(),
                hideUsernames: v.boolean(),
                hideRoles: v.boolean(),
                hideFlexTab: v.boolean(),
                hideAvatars: v.boolean(),
                roomsListExhibitionMode: v.string(),
                sidebarViewMode: v.string(),
                sidebarHideAvatar: v.boolean(),
                sidebarShowUnread: v.boolean(),
                sidebarShowFavorites: v.boolean(),
                sendOnEnter: v.string(),
                messageViewMode: v.pipe(v.number(), v.integer()),
                emailNotificationMode: v.string(),
                roomCounterSidebar: v.boolean(),
                newRoomNotification: v.string(),
                newMessageNotification: v.string(),
                muteFocusedConversations: v.boolean(),
                notificationsSoundVolume: v.pipe(v.number(), v.integer()),
              }),
            ),
          }),
        ),
        customFields: v.partial(v.object({ twitter: v.string() })),
        avatarUrl: v.string(),
        success: v.boolean(),
      }),
    ),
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
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Users2faSendEmailCode = os
  .route({
    method: 'POST',
    path: '/api/v1/users.2fa.sendEmailCode',
    tags: ['Two-Factor Authentication'],
    summary: 'Send 2FA Email Code',
  })
  .input(
    v.object({
      emailOrUsername: v.pipe(
        v.string(),
        v.description('Enter the email or username.'),
        v.metadata({ examples: ['test@email.com'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Users2faDisableEmail = os
  .route({
    method: 'POST',
    path: '/api/v1/users.2fa.disableEmail',
    tags: ['Two-Factor Authentication'],
    summary: 'Disable 2FA via Email',
    description: 'Disable two-factor authentication via email. The 2FA code is required.',
  })
  .output(v.partial(v.object({ success: v.boolean() })))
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
  .output(v.strictObject({ secret: v.string(), url: v.string(), success: v.boolean() }))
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
    v.strictObject({
      code: v.pipe(
        v.string(),
        v.description('The code shown by the authenticator app for the account.'),
        v.metadata({ examples: ['482913'] }),
      ),
    }),
  )
  .output(
    v.strictObject({
      codes: v.pipe(v.array(v.string()), v.description('The backup codes of the account.')),
      success: v.boolean(),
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
    v.strictObject({
      code: v.pipe(
        v.string(),
        v.description('The code shown by the authenticator app for the account.'),
        v.metadata({ examples: ['482913'] }),
      ),
    }),
  )
  .output(v.strictObject({ disabled: v.boolean(), success: v.boolean() }))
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
    v.strictObject({
      code: v.pipe(
        v.string(),
        v.description('The code shown by the authenticator app for the account.'),
        v.metadata({ examples: ['482913'] }),
      ),
    }),
  )
  .output(
    v.strictObject({
      codes: v.pipe(v.array(v.string()), v.description('The new backup codes of the account.')),
      success: v.boolean(),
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
  .output(v.strictObject({ remaining: v.number(), success: v.boolean() }))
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
    v.strictObject({
      challengeId: v.pipe(
        v.string(),
        v.description('The ID of the pending two-factor challenge returned by the login flow.'),
        v.metadata({ examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
    v.strictObject({
      challengeId: v.pipe(
        v.string(),
        v.description('The ID of the pending two-factor challenge returned by the login flow.'),
        v.metadata({ examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'] }),
      ),
      code: v.pipe(
        v.string(),
        v.description('The two-factor code provided by the user for the challenge.'),
        v.metadata({ examples: ['482913'] }),
      ),
    }),
  )
  .output(v.object({ loginToken: v.string(), userId: v.string(), success: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
