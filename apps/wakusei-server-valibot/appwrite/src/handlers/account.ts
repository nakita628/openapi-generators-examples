import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  IdentityListSchema,
  JwtSchema,
  LogListSchema,
  MfaChallengeSchema,
  MfaFactorsSchema,
  MfaRecoveryCodesSchema,
  MfaTypeSchema,
  PreferencesSchema,
  SessionListSchema,
  SessionSchema,
  TokenSchema,
  UserSchema,
} from '../components'

export const getAccount = os
  .route({
    method: 'GET',
    path: '/account',
    tags: ['account'],
    summary: 'Get account',
    description: 'Get the currently logged in user.',
    successDescription: 'User',
  })
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccount = os
  .route({
    method: 'POST',
    path: '/account',
    tags: ['account'],
    summary: 'Create account',
    description:
      'Use this endpoint to allow a new user to register a new account in your project. After the user registration completes successfully, you can use the [/account/verfication](https://appwrite.io/docs/references/cloud/client-web/account#createVerification) route to start verifying the user email address. To allow the new user to login to their new account, you need to create a new [account session](https://appwrite.io/docs/references/cloud/client-web/account#createEmailSession).',
    successStatus: 201,
    successDescription: 'User',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.description(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      email: v.pipe(v.string(), v.description('User email.')),
      password: v.pipe(
        v.string(),
        v.description('New user password. Must be between 8 and 256 chars.'),
      ),
      name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountEmail = os
  .route({
    method: 'PATCH',
    path: '/account/email',
    tags: ['account'],
    summary: 'Update email',
    description:
      'Update currently logged in user account email address. After changing user address, the user confirmation status will get reset. A new confirmation email is not sent automatically however you can use the send confirmation email endpoint again to send the confirmation email. For security measures, user password is required to complete this request.\nThis endpoint can also be used to convert an anonymous account to a normal one, by passing an email address and a new password.\n',
    successDescription: 'User',
  })
  .input(
    v.object({
      email: v.pipe(v.string(), v.description('User email.')),
      password: v.pipe(v.string(), v.description('User password. Must be at least 8 chars.')),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountIdentities = os
  .route({
    method: 'GET',
    path: '/account/identities',
    tags: ['account'],
    summary: 'List identities',
    description: 'Get the list of identities for the currently logged in user.',
    successDescription: 'Identities List',
  })
  .input(
    v.object({
      queries: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
    }),
  )
  .output(IdentityListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountIdentitiesIdentityId = os
  .route({
    method: 'DELETE',
    path: '/account/identities/{identityId}',
    tags: ['account'],
    summary: 'Delete identity',
    description: 'Delete an identity by its unique ID.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ identityId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountJwts = os
  .route({
    method: 'POST',
    path: '/account/jwts',
    tags: ['account'],
    summary: 'Create JWT',
    description:
      'Use this endpoint to create a JSON Web Token. You can use the resulting JWT to authenticate on behalf of the current user when working with the Appwrite server-side API and SDKs. The JWT secret is valid for 15 minutes from its creation and will be invalid if the user will logout in that time frame.',
    successStatus: 201,
    successDescription: 'JWT',
  })
  .output(JwtSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountLogs = os
  .route({
    method: 'GET',
    path: '/account/logs',
    tags: ['account'],
    summary: 'List logs',
    description:
      'Get the list of latest security activity logs for the currently logged in user. Each log returns user IP address, location and date and time of log.',
    successDescription: 'Logs List',
  })
  .input(
    v.object({
      queries: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
    }),
  )
  .output(LogListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountMfa = os
  .route({
    method: 'PATCH',
    path: '/account/mfa',
    tags: ['account'],
    summary: 'Update MFA',
    description: 'Enable or disable MFA on an account.',
    successDescription: 'User',
  })
  .input(v.object({ mfa: v.pipe(v.boolean(), v.description('Enable or disable MFA.')) }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountMfaAuthenticatorsType = os
  .route({
    method: 'POST',
    path: '/account/mfa/authenticators/{type}',
    tags: ['account'],
    summary: 'Create authenticator',
    description:
      'Add an authenticator app to be used as an MFA factor. Verify the authenticator using the [verify authenticator](/docs/references/cloud/client-web/account#updateMfaAuthenticator) method.',
    successDescription: 'MFAType',
  })
  .input(v.object({ type: v.literal('totp') }))
  .output(MfaTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountMfaAuthenticatorsType = os
  .route({
    method: 'PUT',
    path: '/account/mfa/authenticators/{type}',
    tags: ['account'],
    summary: 'Update authenticator (confirmation)',
    description:
      'Verify an authenticator app after adding it using the [add authenticator](/docs/references/cloud/client-web/account#createMfaAuthenticator) method.',
    successDescription: 'User',
  })
  .input(
    v.object({
      type: v.literal('totp'),
      otp: v.pipe(v.string(), v.description('Valid verification token.')),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountMfaAuthenticatorsType = os
  .route({
    method: 'DELETE',
    path: '/account/mfa/authenticators/{type}',
    tags: ['account'],
    summary: 'Delete authenticator',
    description: 'Delete an authenticator for a user by ID.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ type: v.literal('totp') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountMfaChallenge = os
  .route({
    method: 'POST',
    path: '/account/mfa/challenge',
    tags: ['account'],
    summary: 'Create MFA challenge',
    description:
      'Begin the process of MFA verification after sign-in. Finish the flow with [updateMfaChallenge](/docs/references/cloud/client-web/account#updateMfaChallenge) method.',
    successStatus: 201,
    successDescription: 'MFA Challenge',
  })
  .input(
    v.object({
      factor: v.pipe(
        v.picklist(['email', 'phone', 'totp', 'recoverycode']),
        v.description(
          'Factor used for verification. Must be one of following: `email`, `phone`, `totp`, `recoveryCode`.',
        ),
      ),
    }),
  )
  .output(MfaChallengeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountMfaChallenge = os
  .route({
    method: 'PUT',
    path: '/account/mfa/challenge',
    tags: ['account'],
    summary: 'Update MFA challenge (confirmation)',
    description:
      'Complete the MFA challenge by providing the one-time password. Finish the process of MFA verification by providing the one-time password. To begin the flow, use [createMfaChallenge](/docs/references/cloud/client-web/account#createMfaChallenge) method.',
    successDescription: 'Session',
  })
  .input(
    v.object({
      challengeId: v.pipe(v.string(), v.description('ID of the challenge.')),
      otp: v.pipe(v.string(), v.description('Valid verification token.')),
    }),
  )
  .output(SessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountMfaFactors = os
  .route({
    method: 'GET',
    path: '/account/mfa/factors',
    tags: ['account'],
    summary: 'List factors',
    description: 'List the factors available on the account to be used as a MFA challange.',
    successDescription: 'MFAFactors',
  })
  .output(MfaFactorsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountMfaRecoveryCodes = os
  .route({
    method: 'GET',
    path: '/account/mfa/recovery-codes',
    tags: ['account'],
    summary: 'List MFA recovery codes',
    description:
      'Get recovery codes that can be used as backup for MFA flow. Before getting codes, they must be generated using [createMfaRecoveryCodes](/docs/references/cloud/client-web/account#createMfaRecoveryCodes) method. An OTP challenge is required to read recovery codes.',
    successDescription: 'MFA Recovery Codes',
  })
  .output(MfaRecoveryCodesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountMfaRecoveryCodes = os
  .route({
    method: 'POST',
    path: '/account/mfa/recovery-codes',
    tags: ['account'],
    summary: 'Create MFA recovery codes',
    description:
      "Generate recovery codes as backup for MFA flow. It's recommended to generate and show then immediately after user successfully adds their authehticator. Recovery codes can be used as a MFA verification type in [createMfaChallenge](/docs/references/cloud/client-web/account#createMfaChallenge) method.",
    successStatus: 201,
    successDescription: 'MFA Recovery Codes',
  })
  .output(MfaRecoveryCodesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountMfaRecoveryCodes = os
  .route({
    method: 'PATCH',
    path: '/account/mfa/recovery-codes',
    tags: ['account'],
    summary: 'Update MFA recovery codes (regenerate)',
    description:
      'Regenerate recovery codes that can be used as backup for MFA flow. Before regenerating codes, they must be first generated using [createMfaRecoveryCodes](/docs/references/cloud/client-web/account#createMfaRecoveryCodes) method. An OTP challenge is required to regenreate recovery codes.',
    successDescription: 'MFA Recovery Codes',
  })
  .output(MfaRecoveryCodesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountName = os
  .route({
    method: 'PATCH',
    path: '/account/name',
    tags: ['account'],
    summary: 'Update name',
    description: 'Update currently logged in user account name.',
    successDescription: 'User',
  })
  .input(v.object({ name: v.pipe(v.string(), v.description('User name. Max length: 128 chars.')) }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountPassword = os
  .route({
    method: 'PATCH',
    path: '/account/password',
    tags: ['account'],
    summary: 'Update password',
    description:
      'Update currently logged in user password. For validation, user is required to pass in the new password, and the old password. For users created with OAuth, Team Invites and Magic URL, oldPassword is optional.',
    successDescription: 'User',
  })
  .input(
    v.object({
      password: v.pipe(v.string(), v.description('New user password. Must be at least 8 chars.')),
      oldPassword: v.optional(
        v.pipe(v.string(), v.description('Current user password. Must be at least 8 chars.')),
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountPhone = os
  .route({
    method: 'PATCH',
    path: '/account/phone',
    tags: ['account'],
    summary: 'Update phone',
    description:
      "Update the currently logged in user's phone number. After updating the phone number, the phone verification status will be reset. A confirmation SMS is not sent automatically, however you can use the [POST /account/verification/phone](https://appwrite.io/docs/references/cloud/client-web/account#createPhoneVerification) endpoint to send a confirmation SMS.",
    successDescription: 'User',
  })
  .input(
    v.object({
      phone: v.pipe(
        v.string(),
        v.description(
          "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        ),
      ),
      password: v.pipe(v.string(), v.description('User password. Must be at least 8 chars.')),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountPrefs = os
  .route({
    method: 'GET',
    path: '/account/prefs',
    tags: ['account'],
    summary: 'Get account preferences',
    description: 'Get the preferences as a key-value object for the currently logged in user.',
    successDescription: 'Preferences',
  })
  .output(PreferencesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountPrefs = os
  .route({
    method: 'PATCH',
    path: '/account/prefs',
    tags: ['account'],
    summary: 'Update preferences',
    description:
      'Update currently logged in user account preferences. The object you pass is stored as is, and replaces any previous value. The maximum allowed prefs size is 64kB and throws error if exceeded.',
    successDescription: 'User',
  })
  .input(v.object({ prefs: v.pipe(v.object({}), v.description('Prefs key-value JSON object.')) }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountRecovery = os
  .route({
    method: 'POST',
    path: '/account/recovery',
    tags: ['account'],
    summary: 'Create password recovery',
    description:
      "Sends the user an email with a temporary secret key for password reset. When the user clicks the confirmation link he is redirected back to your app password reset URL with the secret key and email address values attached to the URL query string. Use the query string params to submit a request to the [PUT /account/recovery](https://appwrite.io/docs/references/cloud/client-web/account#updateRecovery) endpoint to complete the process. The verification link sent to the user's email address is valid for 1 hour.",
    successStatus: 201,
    successDescription: 'Token',
  })
  .input(
    v.object({
      email: v.pipe(v.string(), v.description('User email.')),
      url: v.pipe(
        v.string(),
        v.description(
          'URL to redirect the user back to your app from the recovery email. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
        ),
      ),
    }),
  )
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountRecovery = os
  .route({
    method: 'PUT',
    path: '/account/recovery',
    tags: ['account'],
    summary: 'Update password recovery (confirmation)',
    description:
      'Use this endpoint to complete the user account password reset. Both the **userId** and **secret** arguments will be passed as query parameters to the redirect URL you have provided when sending your request to the [POST /account/recovery](https://appwrite.io/docs/references/cloud/client-web/account#createRecovery) endpoint.\n\nPlease note that in order to avoid a [Redirect Attack](https://github.com/OWASP/CheatSheetSeries/blob/master/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.md) the only valid redirect URLs are the ones from domains you have set when adding your platforms in the console interface.',
    successDescription: 'Token',
  })
  .input(
    v.object({
      userId: v.pipe(v.string(), v.description('User ID.')),
      secret: v.pipe(v.string(), v.description('Valid reset token.')),
      password: v.pipe(
        v.string(),
        v.description('New user password. Must be between 8 and 256 chars.'),
      ),
    }),
  )
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountSessions = os
  .route({
    method: 'GET',
    path: '/account/sessions',
    tags: ['account'],
    summary: 'List sessions',
    description:
      'Get the list of active sessions across different devices for the currently logged in user.',
    successDescription: 'Sessions List',
  })
  .output(SessionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountSessions = os
  .route({
    method: 'DELETE',
    path: '/account/sessions',
    tags: ['account'],
    summary: 'Delete sessions',
    description:
      'Delete all sessions from the user account and remove any sessions cookies from the end client.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountSessionsAnonymous = os
  .route({
    method: 'POST',
    path: '/account/sessions/anonymous',
    tags: ['account'],
    summary: 'Create anonymous session',
    description:
      'Use this endpoint to allow a new user to register an anonymous account in your project. This route will also create a new session for the user. To allow the new user to convert an anonymous account to a normal account, you need to update its [email and password](https://appwrite.io/docs/references/cloud/client-web/account#updateEmail) or create an [OAuth2 session](https://appwrite.io/docs/references/cloud/client-web/account#CreateOAuth2Session).',
    successStatus: 201,
    successDescription: 'Session',
  })
  .output(SessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountSessionsEmail = os
  .route({
    method: 'POST',
    path: '/account/sessions/email',
    tags: ['account'],
    summary: 'Create email password session',
    description:
      'Allow the user to login into their account by providing a valid email and password combination. This route will create a new session for the user.\n\nA user is limited to 10 active sessions at a time by default. [Learn more about session limits](https://appwrite.io/docs/authentication-security#limits).',
    successStatus: 201,
    successDescription: 'Session',
  })
  .input(
    v.object({
      email: v.pipe(v.string(), v.description('User email.')),
      password: v.pipe(v.string(), v.description('User password. Must be at least 8 chars.')),
    }),
  )
  .output(SessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountSessionsMagicUrl = os
  .route({
    method: 'PUT',
    path: '/account/sessions/magic-url',
    tags: ['account'],
    summary: 'Update magic URL session',
    description:
      'Use this endpoint to create a session from token. Provide the **userId** and **secret** parameters from the successful response of authentication flows initiated by token creation. For example, magic URL and phone login.',
    successStatus: 201,
    successDescription: 'Session',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.description(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      secret: v.pipe(v.string(), v.description('Valid verification token.')),
    }),
  )
  .output(SessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountSessionsPhone = os
  .route({
    method: 'PUT',
    path: '/account/sessions/phone',
    tags: ['account'],
    summary: 'Update phone session',
    description:
      'Use this endpoint to create a session from token. Provide the **userId** and **secret** parameters from the successful response of authentication flows initiated by token creation. For example, magic URL and phone login.',
    successStatus: 201,
    successDescription: 'Session',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.description(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      secret: v.pipe(v.string(), v.description('Valid verification token.')),
    }),
  )
  .output(SessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountSessionsToken = os
  .route({
    method: 'POST',
    path: '/account/sessions/token',
    tags: ['account'],
    summary: 'Create session',
    description:
      'Use this endpoint to create a session from token. Provide the **userId** and **secret** parameters from the successful response of authentication flows initiated by token creation. For example, magic URL and phone login.',
    successStatus: 201,
    successDescription: 'Session',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.description(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      secret: v.pipe(
        v.string(),
        v.description(
          'Secret of a token generated by login methods. For example, the `createMagicURLToken` or `createPhoneToken` methods.',
        ),
      ),
    }),
  )
  .output(SessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountSessionsSessionId = os
  .route({
    method: 'GET',
    path: '/account/sessions/{sessionId}',
    tags: ['account'],
    summary: 'Get session',
    description:
      "Use this endpoint to get a logged in user's session using a Session ID. Inputting 'current' will return the current session being used.",
    successDescription: 'Session',
  })
  .input(v.object({ sessionId: v.string() }))
  .output(SessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountSessionsSessionId = os
  .route({
    method: 'DELETE',
    path: '/account/sessions/{sessionId}',
    tags: ['account'],
    summary: 'Delete session',
    description:
      "Logout the user. Use 'current' as the session ID to logout on this device, use a session ID to logout on another device. If you're looking to logout the user on all devices, use [Delete Sessions](https://appwrite.io/docs/references/cloud/client-web/account#deleteSessions) instead.",
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ sessionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountSessionsSessionId = os
  .route({
    method: 'PATCH',
    path: '/account/sessions/{sessionId}',
    tags: ['account'],
    summary: 'Update session',
    description:
      "Use this endpoint to extend a session's length. Extending a session is useful when session expiry is short. If the session was created using an OAuth provider, this endpoint refreshes the access token from the provider.",
    successDescription: 'Session',
  })
  .input(v.object({ sessionId: v.string() }))
  .output(SessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountStatus = os
  .route({
    method: 'PATCH',
    path: '/account/status',
    tags: ['account'],
    summary: 'Update status',
    description:
      'Block the currently logged in user account. Behind the scene, the user record is not deleted but permanently blocked from any access. To completely delete a user, use the Users API instead.',
    successDescription: 'User',
  })
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountTokensEmail = os
  .route({
    method: 'POST',
    path: '/account/tokens/email',
    tags: ['account'],
    summary: 'Create email token (OTP)',
    description:
      "Sends the user an email with a secret key for creating a session. If the email address has never been used, a **new account is created** using the provided `userId`. Otherwise, if the email address is already attached to an account, the **user ID is ignored**. Then, the user will receive an email with the one-time password. Use the returned user ID and secret and submit a request to the [POST /v1/account/sessions/token](https://appwrite.io/docs/references/cloud/client-web/account#createSession) endpoint to complete the login process. The secret sent to the user's email is valid for 15 minutes.\n\nA user is limited to 10 active sessions at a time by default. [Learn more about session limits](https://appwrite.io/docs/authentication-security#limits).\n",
    successStatus: 201,
    successDescription: 'Token',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.description(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the email address has never been used, a new account is created using the provided userId. Otherwise, if the email address is already attached to an account, the user ID is ignored.",
        ),
      ),
      email: v.pipe(v.string(), v.description('User email.')),
      phrase: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Toggle for security phrase. If enabled, email will be send with a randomly generated phrase and the phrase will also be included in the response. Confirming phrases match increases the security of your authentication flow.',
          ),
        ),
      ),
    }),
  )
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountTokensMagicUrl = os
  .route({
    method: 'POST',
    path: '/account/tokens/magic-url',
    tags: ['account'],
    summary: 'Create magic URL token',
    description:
      "Sends the user an email with a secret key for creating a session. If the provided user ID has not been registered, a new user will be created. When the user clicks the link in the email, the user is redirected back to the URL you provided with the secret key and userId values attached to the URL query string. Use the query string parameters to submit a request to the [POST /v1/account/sessions/token](https://appwrite.io/docs/references/cloud/client-web/account#createSession) endpoint to complete the login process. The link sent to the user's email address is valid for 1 hour.\n\nA user is limited to 10 active sessions at a time by default. [Learn more about session limits](https://appwrite.io/docs/authentication-security#limits).\n",
    successStatus: 201,
    successDescription: 'Token',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.description(
          "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the email address has never been used, a new account is created using the provided userId. Otherwise, if the email address is already attached to an account, the user ID is ignored.",
        ),
      ),
      email: v.pipe(v.string(), v.description('User email.')),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'URL to redirect the user back to your app from the magic URL login. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
          ),
        ),
      ),
      phrase: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Toggle for security phrase. If enabled, email will be send with a randomly generated phrase and the phrase will also be included in the response. Confirming phrases match increases the security of your authentication flow.',
          ),
        ),
      ),
    }),
  )
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountTokensOauth2Provider = os
  .route({
    method: 'GET',
    path: '/account/tokens/oauth2/{provider}',
    tags: ['account'],
    summary: 'Create OAuth2 token',
    description:
      "Allow the user to login to their account using the OAuth2 provider of their choice. Each OAuth2 provider should be enabled from the Appwrite console first. Use the success and failure arguments to provide a redirect URL's back to your app when login is completed. \n\nIf authentication succeeds, `userId` and `secret` of a token will be appended to the success URL as query parameters. These can be used to create a new session using the [Create session](https://appwrite.io/docs/references/cloud/client-web/account#createSession) endpoint.\n\nA user is limited to 10 active sessions at a time by default. [Learn more about session limits](https://appwrite.io/docs/authentication-security#limits).",
  })
  .input(
    v.object({
      provider: v.picklist([
        'amazon',
        'apple',
        'auth0',
        'authentik',
        'autodesk',
        'bitbucket',
        'bitly',
        'box',
        'dailymotion',
        'discord',
        'disqus',
        'dropbox',
        'etsy',
        'facebook',
        'figma',
        'github',
        'gitlab',
        'google',
        'linkedin',
        'microsoft',
        'notion',
        'oidc',
        'okta',
        'paypal',
        'paypalSandbox',
        'podio',
        'salesforce',
        'slack',
        'spotify',
        'stripe',
        'tradeshift',
        'tradeshiftBox',
        'twitch',
        'wordpress',
        'yahoo',
        'yammer',
        'yandex',
        'zoho',
        'zoom',
        'mock',
      ]),
      success: v.optional(v.optional(v.pipe(v.string(), v.url()), '')),
      failure: v.optional(v.optional(v.pipe(v.string(), v.url()), '')),
      scopes: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountTokensPhone = os
  .route({
    method: 'POST',
    path: '/account/tokens/phone',
    tags: ['account'],
    summary: 'Create phone token',
    description:
      "Sends the user an SMS with a secret key for creating a session. If the provided user ID has not be registered, a new user will be created. Use the returned user ID and secret and submit a request to the [POST /v1/account/sessions/token](https://appwrite.io/docs/references/cloud/client-web/account#createSession) endpoint to complete the login process. The secret sent to the user's phone is valid for 15 minutes.\n\nA user is limited to 10 active sessions at a time by default. [Learn more about session limits](https://appwrite.io/docs/authentication-security#limits).",
    successStatus: 201,
    successDescription: 'Token',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.description(
          "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the phone number has never been used, a new account is created using the provided userId. Otherwise, if the phone number is already attached to an account, the user ID is ignored.",
        ),
      ),
      phone: v.pipe(
        v.string(),
        v.description(
          "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        ),
      ),
    }),
  )
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountVerification = os
  .route({
    method: 'POST',
    path: '/account/verification',
    tags: ['account'],
    summary: 'Create email verification',
    description:
      "Use this endpoint to send a verification message to your user email address to confirm they are the valid owners of that address. Both the **userId** and **secret** arguments will be passed as query parameters to the URL you have provided to be attached to the verification email. The provided URL should redirect the user back to your app and allow you to complete the verification process by verifying both the **userId** and **secret** parameters. Learn more about how to [complete the verification process](https://appwrite.io/docs/references/cloud/client-web/account#updateVerification). The verification link sent to the user's email address is valid for 7 days.\n\nPlease note that in order to avoid a [Redirect Attack](https://github.com/OWASP/CheatSheetSeries/blob/master/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.md), the only valid redirect URLs are the ones from domains you have set when adding your platforms in the console interface.\n",
    successStatus: 201,
    successDescription: 'Token',
  })
  .input(
    v.object({
      url: v.pipe(
        v.string(),
        v.description(
          'URL to redirect the user back to your app from the verification email. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
        ),
      ),
    }),
  )
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountVerification = os
  .route({
    method: 'PUT',
    path: '/account/verification',
    tags: ['account'],
    summary: 'Update email verification (confirmation)',
    description:
      'Use this endpoint to complete the user email verification process. Use both the **userId** and **secret** parameters that were attached to your app URL to verify the user email ownership. If confirmed this route will return a 200 status code.',
    successDescription: 'Token',
  })
  .input(
    v.object({
      userId: v.pipe(v.string(), v.description('User ID.')),
      secret: v.pipe(v.string(), v.description('Valid verification token.')),
    }),
  )
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountVerificationPhone = os
  .route({
    method: 'POST',
    path: '/account/verification/phone',
    tags: ['account'],
    summary: 'Create phone verification',
    description:
      "Use this endpoint to send a verification SMS to the currently logged in user. This endpoint is meant for use after updating a user's phone number using the [accountUpdatePhone](https://appwrite.io/docs/references/cloud/client-web/account#updatePhone) endpoint. Learn more about how to [complete the verification process](https://appwrite.io/docs/references/cloud/client-web/account#updatePhoneVerification). The verification code sent to the user's phone number is valid for 15 minutes.",
    successStatus: 201,
    successDescription: 'Token',
  })
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountVerificationPhone = os
  .route({
    method: 'PUT',
    path: '/account/verification/phone',
    tags: ['account'],
    summary: 'Update phone verification (confirmation)',
    description:
      "Use this endpoint to complete the user phone verification process. Use the **userId** and **secret** that were sent to your user's phone number to verify the user email ownership. If confirmed this route will return a 200 status code.",
    successDescription: 'Token',
  })
  .input(
    v.object({
      userId: v.pipe(v.string(), v.description('User ID.')),
      secret: v.pipe(v.string(), v.description('Valid verification token.')),
    }),
  )
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
