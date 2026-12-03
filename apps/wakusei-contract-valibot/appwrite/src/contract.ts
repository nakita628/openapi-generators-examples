import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AnySchema,
  AttributeBooleanSchema,
  AttributeDatetimeSchema,
  AttributeEmailSchema,
  AttributeEnumSchema,
  AttributeFloatSchema,
  AttributeIntegerSchema,
  AttributeIpSchema,
  AttributeListSchema,
  AttributeRelationshipSchema,
  AttributeStringSchema,
  AttributeUrlSchema,
  BucketListSchema,
  BucketSchema,
  CollectionListSchema,
  CollectionSchema,
  ContinentListSchema,
  CountryListSchema,
  CurrencyListSchema,
  DatabaseListSchema,
  DatabaseSchema,
  DeploymentListSchema,
  DeploymentSchema,
  DocumentListSchema,
  DocumentSchema,
  ExecutionListSchema,
  ExecutionSchema,
  FileListSchema,
  FileSchema,
  FrameworkListSchema,
  FunctionListSchema,
  FunctionSchema,
  HealthAntivirusSchema,
  HealthCertificateSchema,
  HealthQueueSchema,
  HealthStatusSchema,
  HealthTimeSchema,
  IdentityListSchema,
  IndexListSchema,
  IndexSchema,
  JwtSchema,
  LanguageListSchema,
  LocaleCodeListSchema,
  LocaleSchema,
  LogListSchema,
  MembershipListSchema,
  MembershipSchema,
  MessageListSchema,
  MessageSchema,
  MfaChallengeSchema,
  MfaFactorsSchema,
  MfaRecoveryCodesSchema,
  MfaTypeSchema,
  PhoneListSchema,
  PreferencesSchema,
  ProviderListSchema,
  ProviderSchema,
  ResourceTokenListSchema,
  ResourceTokenSchema,
  RuntimeListSchema,
  SessionListSchema,
  SessionSchema,
  SiteListSchema,
  SiteSchema,
  SpecificationListSchema,
  SubscriberListSchema,
  SubscriberSchema,
  TargetListSchema,
  TargetSchema,
  TeamListSchema,
  TeamSchema,
  TokenSchema,
  TopicListSchema,
  TopicSchema,
  UserListSchema,
  UserSchema,
  VariableListSchema,
  VariableSchema,
} from './components'

export const contract = {
  getAccount: oc
    .route({
      method: 'GET',
      path: '/account',
      tags: ['account'],
      summary: 'Get account',
      description: 'Get the currently logged in user.',
      successDescription: 'User',
    })
    .output(UserSchema),
  postAccount: oc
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
    .output(UserSchema),
  patchAccountEmail: oc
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
    .output(UserSchema),
  getAccountIdentities: oc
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
      }),
    )
    .output(IdentityListSchema),
  deleteAccountIdentitiesIdentityId: oc
    .route({
      method: 'DELETE',
      path: '/account/identities/{identityId}',
      tags: ['account'],
      summary: 'Delete identity',
      description: 'Delete an identity by its unique ID.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ identityId: v.string() })),
  postAccountJwts: oc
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
    .output(JwtSchema),
  getAccountLogs: oc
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
      }),
    )
    .output(LogListSchema),
  patchAccountMfa: oc
    .route({
      method: 'PATCH',
      path: '/account/mfa',
      tags: ['account'],
      summary: 'Update MFA',
      description: 'Enable or disable MFA on an account.',
      successDescription: 'User',
    })
    .input(v.object({ mfa: v.pipe(v.boolean(), v.description('Enable or disable MFA.')) }))
    .output(UserSchema),
  postAccountMfaAuthenticatorsType: oc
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
    .output(MfaTypeSchema),
  putAccountMfaAuthenticatorsType: oc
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
    .output(UserSchema),
  deleteAccountMfaAuthenticatorsType: oc
    .route({
      method: 'DELETE',
      path: '/account/mfa/authenticators/{type}',
      tags: ['account'],
      summary: 'Delete authenticator',
      description: 'Delete an authenticator for a user by ID.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ type: v.literal('totp') })),
  postAccountMfaChallenge: oc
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
    .output(MfaChallengeSchema),
  putAccountMfaChallenge: oc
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
    .output(SessionSchema),
  getAccountMfaFactors: oc
    .route({
      method: 'GET',
      path: '/account/mfa/factors',
      tags: ['account'],
      summary: 'List factors',
      description: 'List the factors available on the account to be used as a MFA challange.',
      successDescription: 'MFAFactors',
    })
    .output(MfaFactorsSchema),
  getAccountMfaRecoveryCodes: oc
    .route({
      method: 'GET',
      path: '/account/mfa/recovery-codes',
      tags: ['account'],
      summary: 'List MFA recovery codes',
      description:
        'Get recovery codes that can be used as backup for MFA flow. Before getting codes, they must be generated using [createMfaRecoveryCodes](/docs/references/cloud/client-web/account#createMfaRecoveryCodes) method. An OTP challenge is required to read recovery codes.',
      successDescription: 'MFA Recovery Codes',
    })
    .output(MfaRecoveryCodesSchema),
  postAccountMfaRecoveryCodes: oc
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
    .output(MfaRecoveryCodesSchema),
  patchAccountMfaRecoveryCodes: oc
    .route({
      method: 'PATCH',
      path: '/account/mfa/recovery-codes',
      tags: ['account'],
      summary: 'Update MFA recovery codes (regenerate)',
      description:
        'Regenerate recovery codes that can be used as backup for MFA flow. Before regenerating codes, they must be first generated using [createMfaRecoveryCodes](/docs/references/cloud/client-web/account#createMfaRecoveryCodes) method. An OTP challenge is required to regenreate recovery codes.',
      successDescription: 'MFA Recovery Codes',
    })
    .output(MfaRecoveryCodesSchema),
  patchAccountName: oc
    .route({
      method: 'PATCH',
      path: '/account/name',
      tags: ['account'],
      summary: 'Update name',
      description: 'Update currently logged in user account name.',
      successDescription: 'User',
    })
    .input(
      v.object({ name: v.pipe(v.string(), v.description('User name. Max length: 128 chars.')) }),
    )
    .output(UserSchema),
  patchAccountPassword: oc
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
    .output(UserSchema),
  patchAccountPhone: oc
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
    .output(UserSchema),
  getAccountPrefs: oc
    .route({
      method: 'GET',
      path: '/account/prefs',
      tags: ['account'],
      summary: 'Get account preferences',
      description: 'Get the preferences as a key-value object for the currently logged in user.',
      successDescription: 'Preferences',
    })
    .output(PreferencesSchema),
  patchAccountPrefs: oc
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
    .output(UserSchema),
  postAccountRecovery: oc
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
    .output(TokenSchema),
  putAccountRecovery: oc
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
    .output(TokenSchema),
  getAccountSessions: oc
    .route({
      method: 'GET',
      path: '/account/sessions',
      tags: ['account'],
      summary: 'List sessions',
      description:
        'Get the list of active sessions across different devices for the currently logged in user.',
      successDescription: 'Sessions List',
    })
    .output(SessionListSchema),
  deleteAccountSessions: oc.route({
    method: 'DELETE',
    path: '/account/sessions',
    tags: ['account'],
    summary: 'Delete sessions',
    description:
      'Delete all sessions from the user account and remove any sessions cookies from the end client.',
    successStatus: 204,
    successDescription: 'No content',
  }),
  postAccountSessionsAnonymous: oc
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
    .output(SessionSchema),
  postAccountSessionsEmail: oc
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
    .output(SessionSchema),
  putAccountSessionsMagicUrl: oc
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
    .output(SessionSchema),
  putAccountSessionsPhone: oc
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
    .output(SessionSchema),
  postAccountSessionsToken: oc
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
    .output(SessionSchema),
  getAccountSessionsSessionId: oc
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
    .output(SessionSchema),
  deleteAccountSessionsSessionId: oc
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
    .input(v.object({ sessionId: v.string() })),
  patchAccountSessionsSessionId: oc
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
    .output(SessionSchema),
  patchAccountStatus: oc
    .route({
      method: 'PATCH',
      path: '/account/status',
      tags: ['account'],
      summary: 'Update status',
      description:
        'Block the currently logged in user account. Behind the scene, the user record is not deleted but permanently blocked from any access. To completely delete a user, use the Users API instead.',
      successDescription: 'User',
    })
    .output(UserSchema),
  postAccountTokensEmail: oc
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
    .output(TokenSchema),
  postAccountTokensMagicUrl: oc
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
    .output(TokenSchema),
  getAccountTokensOauth2Provider: oc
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
      }),
    ),
  postAccountTokensPhone: oc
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
    .output(TokenSchema),
  postAccountVerification: oc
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
    .output(TokenSchema),
  putAccountVerification: oc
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
    .output(TokenSchema),
  postAccountVerificationPhone: oc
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
    .output(TokenSchema),
  putAccountVerificationPhone: oc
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
    .output(TokenSchema),
  getAvatarsBrowsersCode: oc
    .route({
      method: 'GET',
      path: '/avatars/browsers/{code}',
      tags: ['avatars'],
      summary: 'Get browser icon',
      description:
        'You can use this endpoint to show different browser icons to your users. The code argument receives the browser code as it appears in your user [GET /account/sessions](https://appwrite.io/docs/references/cloud/client-web/account#getSessions) endpoint. Use width, height and quality arguments to change the output settings.\n\nWhen one dimension is specified and the other is 0, the image is scaled with preserved aspect ratio. If both dimensions are 0, the API provides an image at source quality. If dimensions are not specified, the default size of image returned is 100x100px.',
      successDescription: 'Image',
    })
    .input(
      v.object({
        code: v.picklist([
          'aa',
          'an',
          'ch',
          'ci',
          'cm',
          'cr',
          'ff',
          'sf',
          'mf',
          'ps',
          'oi',
          'om',
          'op',
          'on',
        ]),
        width: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '-1',
            ),
            v.metadata({ default: -1 }),
          ),
        ),
      }),
    ),
  getAvatarsCreditCardsCode: oc
    .route({
      method: 'GET',
      path: '/avatars/credit-cards/{code}',
      tags: ['avatars'],
      summary: 'Get credit card icon',
      description:
        'The credit card endpoint will return you the icon of the credit card provider you need. Use width, height and quality arguments to change the output settings.\n\nWhen one dimension is specified and the other is 0, the image is scaled with preserved aspect ratio. If both dimensions are 0, the API provides an image at source quality. If dimensions are not specified, the default size of image returned is 100x100px.\n',
      successDescription: 'Image',
    })
    .input(
      v.object({
        code: v.picklist([
          'amex',
          'argencard',
          'cabal',
          'cencosud',
          'diners',
          'discover',
          'elo',
          'hipercard',
          'jcb',
          'mastercard',
          'naranja',
          'targeta-shopping',
          'unionpay',
          'visa',
          'mir',
          'maestro',
          'rupay',
        ]),
        width: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '-1',
            ),
            v.metadata({ default: -1 }),
          ),
        ),
      }),
    ),
  getAvatarsFavicon: oc
    .route({
      method: 'GET',
      path: '/avatars/favicon',
      tags: ['avatars'],
      summary: 'Get favicon',
      description:
        'Use this endpoint to fetch the favorite icon (AKA favicon) of any remote website URL.\n\nThis endpoint does not follow HTTP redirects.',
      successDescription: 'Image',
    })
    .input(v.object({ url: v.pipe(v.string(), v.url()) })),
  getAvatarsFlagsCode: oc
    .route({
      method: 'GET',
      path: '/avatars/flags/{code}',
      tags: ['avatars'],
      summary: 'Get country flag',
      description:
        'You can use this endpoint to show different country flags icons to your users. The code argument receives the 2 letter country code. Use width, height and quality arguments to change the output settings. Country codes follow the [ISO 3166-1](https://en.wikipedia.org/wiki/ISO_3166-1) standard.\n\nWhen one dimension is specified and the other is 0, the image is scaled with preserved aspect ratio. If both dimensions are 0, the API provides an image at source quality. If dimensions are not specified, the default size of image returned is 100x100px.\n',
      successDescription: 'Image',
    })
    .input(
      v.object({
        code: v.picklist([
          'af',
          'ao',
          'al',
          'ad',
          'ae',
          'ar',
          'am',
          'ag',
          'au',
          'at',
          'az',
          'bi',
          'be',
          'bj',
          'bf',
          'bd',
          'bg',
          'bh',
          'bs',
          'ba',
          'by',
          'bz',
          'bo',
          'br',
          'bb',
          'bn',
          'bt',
          'bw',
          'cf',
          'ca',
          'ch',
          'cl',
          'cn',
          'ci',
          'cm',
          'cd',
          'cg',
          'co',
          'km',
          'cv',
          'cr',
          'cu',
          'cy',
          'cz',
          'de',
          'dj',
          'dm',
          'dk',
          'do',
          'dz',
          'ec',
          'eg',
          'er',
          'es',
          'ee',
          'et',
          'fi',
          'fj',
          'fr',
          'fm',
          'ga',
          'gb',
          'ge',
          'gh',
          'gn',
          'gm',
          'gw',
          'gq',
          'gr',
          'gd',
          'gt',
          'gy',
          'hn',
          'hr',
          'ht',
          'hu',
          'id',
          'in',
          'ie',
          'ir',
          'iq',
          'is',
          'il',
          'it',
          'jm',
          'jo',
          'jp',
          'kz',
          'ke',
          'kg',
          'kh',
          'ki',
          'kn',
          'kr',
          'kw',
          'la',
          'lb',
          'lr',
          'ly',
          'lc',
          'li',
          'lk',
          'ls',
          'lt',
          'lu',
          'lv',
          'ma',
          'mc',
          'md',
          'mg',
          'mv',
          'mx',
          'mh',
          'mk',
          'ml',
          'mt',
          'mm',
          'me',
          'mn',
          'mz',
          'mr',
          'mu',
          'mw',
          'my',
          'na',
          'ne',
          'ng',
          'ni',
          'nl',
          'no',
          'np',
          'nr',
          'nz',
          'om',
          'pk',
          'pa',
          'pe',
          'ph',
          'pw',
          'pg',
          'pl',
          'pf',
          'kp',
          'pt',
          'py',
          'qa',
          'ro',
          'ru',
          'rw',
          'sa',
          'sd',
          'sn',
          'sg',
          'sb',
          'sl',
          'sv',
          'sm',
          'so',
          'rs',
          'ss',
          'st',
          'sr',
          'sk',
          'si',
          'se',
          'sz',
          'sc',
          'sy',
          'td',
          'tg',
          'th',
          'tj',
          'tm',
          'tl',
          'to',
          'tt',
          'tn',
          'tr',
          'tv',
          'tz',
          'ug',
          'ua',
          'uy',
          'us',
          'uz',
          'va',
          'vc',
          've',
          'vn',
          'vu',
          'ws',
          'ye',
          'za',
          'zm',
          'zw',
        ]),
        width: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '-1',
            ),
            v.metadata({ default: -1 }),
          ),
        ),
      }),
    ),
  getAvatarsImage: oc
    .route({
      method: 'GET',
      path: '/avatars/image',
      tags: ['avatars'],
      summary: 'Get image from URL',
      description:
        'Use this endpoint to fetch a remote image URL and crop it to any image size you want. This endpoint is very useful if you need to crop and display remote images in your app or in case you want to make sure a 3rd party image is properly served using a TLS protocol.\n\nWhen one dimension is specified and the other is 0, the image is scaled with preserved aspect ratio. If both dimensions are 0, the API provides an image at source quality. If dimensions are not specified, the default size of image returned is 400x400px.\n\nThis endpoint does not follow HTTP redirects.',
      successDescription: 'Image',
    })
    .input(
      v.object({
        url: v.pipe(v.string(), v.url()),
        width: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '400',
            ),
            v.metadata({ default: 400 }),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '400',
            ),
            v.metadata({ default: 400 }),
          ),
        ),
      }),
    ),
  getAvatarsInitials: oc
    .route({
      method: 'GET',
      path: '/avatars/initials',
      tags: ['avatars'],
      summary: 'Get user initials',
      description:
        "Use this endpoint to show your user initials avatar icon on your website or app. By default, this route will try to print your logged-in user name or email initials. You can also overwrite the user name if you pass the 'name' parameter. If no name is given and no user is logged, an empty avatar will be returned.\n\nYou can use the color and background params to change the avatar colors. By default, a random theme will be selected. The random theme will persist for the user's initials when reloading the same theme will always return for the same initials.\n\nWhen one dimension is specified and the other is 0, the image is scaled with preserved aspect ratio. If both dimensions are 0, the API provides an image at source quality. If dimensions are not specified, the default size of image returned is 100x100px.\n",
      successDescription: 'Image',
    })
    .input(
      v.object({
        name: v.optional(v.optional(v.string(), '')),
        width: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '500',
            ),
            v.metadata({ default: 500 }),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '500',
            ),
            v.metadata({ default: 500 }),
          ),
        ),
        background: v.optional(v.optional(v.string(), '')),
      }),
    ),
  getAvatarsQr: oc
    .route({
      method: 'GET',
      path: '/avatars/qr',
      tags: ['avatars'],
      summary: 'Get QR code',
      description:
        'Converts a given plain text to a QR code image. You can use the query parameters to change the size and style of the resulting image.\n',
      successDescription: 'Image',
    })
    .input(
      v.object({
        text: v.string(),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '400',
            ),
            v.metadata({ default: 400 }),
          ),
        ),
        margin: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        download: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getDatabases: oc
    .route({
      method: 'GET',
      path: '/databases',
      tags: ['databases'],
      summary: 'List databases',
      description:
        'Get a list of all databases from the current Appwrite project. You can use the search parameter to filter your results.',
      successDescription: 'Databases List',
    })
    .input(
      v.object({
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
        search: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(DatabaseListSchema),
  postDatabases: oc
    .route({
      method: 'POST',
      path: '/databases',
      tags: ['databases'],
      summary: 'Create database',
      description: 'Create a new Database.\n',
      successStatus: 201,
      successDescription: 'Database',
    })
    .input(
      v.object({
        databaseId: v.pipe(
          v.string(),
          v.description(
            "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Database name. Max length: 128 chars.')),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is the database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
            ),
          ),
        ),
      }),
    )
    .output(DatabaseSchema),
  getDatabasesDatabaseId: oc
    .route({
      method: 'GET',
      path: '/databases/{databaseId}',
      tags: ['databases'],
      summary: 'Get database',
      description:
        'Get a database by its unique ID. This endpoint response returns a JSON object with the database metadata.',
      successDescription: 'Database',
    })
    .input(v.object({ databaseId: v.string() }))
    .output(DatabaseSchema),
  putDatabasesDatabaseId: oc
    .route({
      method: 'PUT',
      path: '/databases/{databaseId}',
      tags: ['databases'],
      summary: 'Update database',
      description: 'Update a database by its unique ID.',
      successDescription: 'Database',
    })
    .input(
      v.object({
        databaseId: v.string(),
        name: v.pipe(v.string(), v.description('Database name. Max length: 128 chars.')),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
            ),
          ),
        ),
      }),
    )
    .output(DatabaseSchema),
  deleteDatabasesDatabaseId: oc
    .route({
      method: 'DELETE',
      path: '/databases/{databaseId}',
      tags: ['databases'],
      summary: 'Delete database',
      description:
        'Delete a database by its unique ID. Only API keys with with databases.write scope can delete a database.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ databaseId: v.string() })),
  getDatabasesDatabaseIdCollections: oc
    .route({
      method: 'GET',
      path: '/databases/{databaseId}/collections',
      tags: ['databases'],
      summary: 'List collections',
      description:
        'Get a list of all collections that belong to the provided databaseId. You can use the search parameter to filter your results.',
      successDescription: 'Collections List',
    })
    .input(
      v.object({
        databaseId: v.string(),
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
        search: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(CollectionListSchema),
  postDatabasesDatabaseIdCollections: oc
    .route({
      method: 'POST',
      path: '/databases/{databaseId}/collections',
      tags: ['databases'],
      summary: 'Create collection',
      description:
        'Create a new Collection. Before using this route, you should create a new database resource using either a [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection) API or directly from your database console.',
      successStatus: 201,
      successDescription: 'Collection',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.pipe(
          v.string(),
          v.description(
            "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Collection name. Max length: 128 chars.')),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of permissions strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
        documentSecurity: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
            ),
          ),
        ),
      }),
    )
    .output(CollectionSchema),
  getDatabasesDatabaseIdCollectionsCollectionId: oc
    .route({
      method: 'GET',
      path: '/databases/{databaseId}/collections/{collectionId}',
      tags: ['databases'],
      summary: 'Get collection',
      description:
        'Get a collection by its unique ID. This endpoint response returns a JSON object with the collection metadata.',
      successDescription: 'Collection',
    })
    .input(v.object({ databaseId: v.string(), collectionId: v.string() }))
    .output(CollectionSchema),
  putDatabasesDatabaseIdCollectionsCollectionId: oc
    .route({
      method: 'PUT',
      path: '/databases/{databaseId}/collections/{collectionId}',
      tags: ['databases'],
      summary: 'Update collection',
      description: 'Update a collection by its unique ID.',
      successDescription: 'Collection',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        name: v.pipe(v.string(), v.description('Collection name. Max length: 128 chars.')),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
        documentSecurity: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
            ),
          ),
        ),
      }),
    )
    .output(CollectionSchema),
  deleteDatabasesDatabaseIdCollectionsCollectionId: oc
    .route({
      method: 'DELETE',
      path: '/databases/{databaseId}/collections/{collectionId}',
      tags: ['databases'],
      summary: 'Delete collection',
      description:
        'Delete a collection by its unique ID. Only users with write permissions have access to delete this resource.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ databaseId: v.string(), collectionId: v.string() })),
  getDatabasesDatabaseIdCollectionsCollectionIdAttributes: oc
    .route({
      method: 'GET',
      path: '/databases/{databaseId}/collections/{collectionId}/attributes',
      tags: ['databases'],
      summary: 'List attributes',
      description: 'List attributes in the collection.',
      successDescription: 'Attributes List',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
      }),
    )
    .output(AttributeListSchema),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesBoolean: oc
    .route({
      method: 'POST',
      path: '/databases/{databaseId}/collections/{collectionId}/attributes/boolean',
      tags: ['databases'],
      summary: 'Create boolean attribute',
      description: 'Create a boolean attribute.\n',
      successStatus: 202,
      successDescription: 'AttributeBoolean',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.pipe(v.string(), v.description('Attribute Key.')),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
            ),
          ),
        ),
        array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
      }),
    )
    .output(AttributeBooleanSchema),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanKey: oc
    .route({
      method: 'PATCH',
      path: '/databases/{databaseId}/collections/{collectionId}/attributes/boolean/{key}',
      tags: ['databases'],
      summary: 'Update boolean attribute',
      description:
        'Update a boolean attribute. Changing the `default` value will not update already existing documents.',
      successDescription: 'AttributeBoolean',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.string(),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.pipe(
          v.boolean(),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    )
    .output(AttributeBooleanSchema),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetime: oc
    .route({
      method: 'POST',
      path: '/databases/{databaseId}/collections/{collectionId}/attributes/datetime',
      tags: ['databases'],
      summary: 'Create datetime attribute',
      description: 'Create a date time attribute according to the ISO 8601 standard.',
      successStatus: 202,
      successDescription: 'AttributeDatetime',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.pipe(v.string(), v.description('Attribute Key.')),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Default value for the attribute in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. Cannot be set when attribute is required.',
            ),
          ),
        ),
        array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
      }),
    )
    .output(AttributeDatetimeSchema),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeKey: oc
    .route({
      method: 'PATCH',
      path: '/databases/{databaseId}/collections/{collectionId}/attributes/datetime/{key}',
      tags: ['databases'],
      summary: 'Update dateTime attribute',
      description:
        'Update a date time attribute. Changing the `default` value will not update already existing documents.',
      successDescription: 'AttributeDatetime',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.string(),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.pipe(
          v.string(),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    )
    .output(AttributeDatetimeSchema),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesEmail: oc
    .route({
      method: 'POST',
      path: '/databases/{databaseId}/collections/{collectionId}/attributes/email',
      tags: ['databases'],
      summary: 'Create email attribute',
      description: 'Create an email attribute.\n',
      successStatus: 202,
      successDescription: 'AttributeEmail',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.pipe(v.string(), v.description('Attribute Key.')),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
            ),
          ),
        ),
        array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
      }),
    )
    .output(AttributeEmailSchema),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailKey: oc
    .route({
      method: 'PATCH',
      path: '/databases/{databaseId}/collections/{collectionId}/attributes/email/{key}',
      tags: ['databases'],
      summary: 'Update email attribute',
      description:
        'Update an email attribute. Changing the `default` value will not update already existing documents.\n',
      successDescription: 'AttributeEmail',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.string(),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.pipe(
          v.string(),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    )
    .output(AttributeEmailSchema),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesEnum: oc
    .route({
      method: 'POST',
      path: '/databases/{databaseId}/collections/{collectionId}/attributes/enum',
      tags: ['databases'],
      summary: 'Create enum attribute',
      description:
        'Create an enumeration attribute. The `elements` param acts as a white-list of accepted values for this attribute. \n',
      successStatus: 202,
      successDescription: 'AttributeEnum',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.pipe(v.string(), v.description('Attribute Key.')),
        elements: v.pipe(
          v.array(v.string()),
          v.description(
            'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
          ),
        ),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
            ),
          ),
        ),
        array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
      }),
    )
    .output(AttributeEnumSchema),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumKey: oc
    .route({
      method: 'PATCH',
      path: '/databases/{databaseId}/collections/{collectionId}/attributes/enum/{key}',
      tags: ['databases'],
      summary: 'Update enum attribute',
      description:
        'Update an enum attribute. Changing the `default` value will not update already existing documents.\n',
      successDescription: 'AttributeEnum',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.string(),
        elements: v.pipe(
          v.array(v.string()),
          v.description(
            'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
          ),
        ),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.pipe(
          v.string(),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    )
    .output(AttributeEnumSchema),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesFloat: oc
    .route({
      method: 'POST',
      path: '/databases/{databaseId}/collections/{collectionId}/attributes/float',
      tags: ['databases'],
      summary: 'Create float attribute',
      description:
        'Create a float attribute. Optionally, minimum and maximum values can be provided.\n',
      successStatus: 202,
      successDescription: 'AttributeFloat',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.pipe(v.string(), v.description('Attribute Key.')),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        min: v.optional(
          v.pipe(v.number(), v.description('Minimum value to enforce on new documents')),
        ),
        max: v.optional(
          v.pipe(v.number(), v.description('Maximum value to enforce on new documents')),
        ),
        default: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
            ),
          ),
        ),
        array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
      }),
    )
    .output(AttributeFloatSchema),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatKey: oc
    .route({
      method: 'PATCH',
      path: '/databases/{databaseId}/collections/{collectionId}/attributes/float/{key}',
      tags: ['databases'],
      summary: 'Update float attribute',
      description:
        'Update a float attribute. Changing the `default` value will not update already existing documents.\n',
      successDescription: 'AttributeFloat',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.string(),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        min: v.optional(
          v.pipe(v.number(), v.description('Minimum value to enforce on new documents')),
        ),
        max: v.optional(
          v.pipe(v.number(), v.description('Maximum value to enforce on new documents')),
        ),
        default: v.pipe(
          v.number(),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    )
    .output(AttributeFloatSchema),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesInteger: oc
    .route({
      method: 'POST',
      path: '/databases/{databaseId}/collections/{collectionId}/attributes/integer',
      tags: ['databases'],
      summary: 'Create integer attribute',
      description:
        'Create an integer attribute. Optionally, minimum and maximum values can be provided.\n',
      successStatus: 202,
      successDescription: 'AttributeInteger',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.pipe(v.string(), v.description('Attribute Key.')),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        min: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Minimum value to enforce on new documents'),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum value to enforce on new documents'),
          ),
        ),
        default: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
            ),
          ),
        ),
        array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
      }),
    )
    .output(AttributeIntegerSchema),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerKey: oc
    .route({
      method: 'PATCH',
      path: '/databases/{databaseId}/collections/{collectionId}/attributes/integer/{key}',
      tags: ['databases'],
      summary: 'Update integer attribute',
      description:
        'Update an integer attribute. Changing the `default` value will not update already existing documents.\n',
      successDescription: 'AttributeInteger',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.string(),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        min: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Minimum value to enforce on new documents'),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum value to enforce on new documents'),
          ),
        ),
        default: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    )
    .output(AttributeIntegerSchema),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesIp: oc
    .route({
      method: 'POST',
      path: '/databases/{databaseId}/collections/{collectionId}/attributes/ip',
      tags: ['databases'],
      summary: 'Create IP address attribute',
      description: 'Create IP address attribute.\n',
      successStatus: 202,
      successDescription: 'AttributeIP',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.pipe(v.string(), v.description('Attribute Key.')),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
            ),
          ),
        ),
        array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
      }),
    )
    .output(AttributeIpSchema),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIpKey: oc
    .route({
      method: 'PATCH',
      path: '/databases/{databaseId}/collections/{collectionId}/attributes/ip/{key}',
      tags: ['databases'],
      summary: 'Update IP address attribute',
      description:
        'Update an ip attribute. Changing the `default` value will not update already existing documents.\n',
      successDescription: 'AttributeIP',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.string(),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.pipe(
          v.string(),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    )
    .output(AttributeIpSchema),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesRelationship: oc
    .route({
      method: 'POST',
      path: '/databases/{databaseId}/collections/{collectionId}/attributes/relationship',
      tags: ['databases'],
      summary: 'Create relationship attribute',
      description:
        'Create relationship attribute. [Learn more about relationship attributes](https://appwrite.io/docs/databases-relationships#relationship-attributes).\n',
      successStatus: 202,
      successDescription: 'AttributeRelationship',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        relatedCollectionId: v.pipe(
          v.string(),
          v.description(
            'Related Collection ID. You can create a new collection using the Database service [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection).',
          ),
        ),
        type: v.pipe(
          v.picklist(['oneToOne', 'manyToOne', 'manyToMany', 'oneToMany']),
          v.description('Relation type'),
        ),
        twoWay: v.optional(v.pipe(v.boolean(), v.description('Is Two Way?'))),
        key: v.optional(v.pipe(v.string(), v.description('Attribute Key.'))),
        twoWayKey: v.optional(v.pipe(v.string(), v.description('Two Way Attribute Key.'))),
        onDelete: v.optional(
          v.pipe(
            v.picklist(['cascade', 'restrict', 'setNull']),
            v.description('Constraints option'),
          ),
        ),
      }),
    )
    .output(AttributeRelationshipSchema),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesString: oc
    .route({
      method: 'POST',
      path: '/databases/{databaseId}/collections/{collectionId}/attributes/string',
      tags: ['databases'],
      summary: 'Create string attribute',
      description: 'Create a string attribute.\n',
      successStatus: 202,
      successDescription: 'AttributeString',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.pipe(v.string(), v.description('Attribute Key.')),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Attribute size for text attributes, in number of characters.'),
        ),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
            ),
          ),
        ),
        array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
        encrypt: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Toggle encryption for the attribute. Encryption enhances security by not storing any plain text values in the database. However, encrypted attributes cannot be queried.',
            ),
          ),
        ),
      }),
    )
    .output(AttributeStringSchema),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesStringKey: oc
    .route({
      method: 'PATCH',
      path: '/databases/{databaseId}/collections/{collectionId}/attributes/string/{key}',
      tags: ['databases'],
      summary: 'Update string attribute',
      description:
        'Update a string attribute. Changing the `default` value will not update already existing documents.\n',
      successDescription: 'AttributeString',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.string(),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.pipe(
          v.string(),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum size of the string attribute.'),
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    )
    .output(AttributeStringSchema),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesUrl: oc
    .route({
      method: 'POST',
      path: '/databases/{databaseId}/collections/{collectionId}/attributes/url',
      tags: ['databases'],
      summary: 'Create URL attribute',
      description: 'Create a URL attribute.\n',
      successStatus: 202,
      successDescription: 'AttributeURL',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.pipe(v.string(), v.description('Attribute Key.')),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
            ),
          ),
        ),
        array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
      }),
    )
    .output(AttributeUrlSchema),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlKey: oc
    .route({
      method: 'PATCH',
      path: '/databases/{databaseId}/collections/{collectionId}/attributes/url/{key}',
      tags: ['databases'],
      summary: 'Update URL attribute',
      description:
        'Update an url attribute. Changing the `default` value will not update already existing documents.\n',
      successDescription: 'AttributeURL',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.string(),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.pipe(
          v.string(),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    )
    .output(AttributeUrlSchema),
  getDatabasesDatabaseIdCollectionsCollectionIdAttributesKey: oc
    .route({
      method: 'GET',
      path: '/databases/{databaseId}/collections/{collectionId}/attributes/{key}',
      tags: ['databases'],
      summary: 'Get attribute',
      description: 'Get attribute by ID.',
      successDescription:
        'AttributeBoolean, or AttributeInteger, or AttributeFloat, or AttributeEmail, or AttributeEnum, or AttributeURL, or AttributeIP, or AttributeDatetime, or AttributeRelationship, or AttributeString',
    })
    .input(v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }))
    .output(
      v.union([
        AttributeBooleanSchema,
        AttributeIntegerSchema,
        AttributeFloatSchema,
        AttributeEmailSchema,
        AttributeEnumSchema,
        AttributeUrlSchema,
        AttributeIpSchema,
        AttributeDatetimeSchema,
        AttributeRelationshipSchema,
        AttributeStringSchema,
      ]),
    ),
  deleteDatabasesDatabaseIdCollectionsCollectionIdAttributesKey: oc
    .route({
      method: 'DELETE',
      path: '/databases/{databaseId}/collections/{collectionId}/attributes/{key}',
      tags: ['databases'],
      summary: 'Delete attribute',
      description: 'Deletes an attribute.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() })),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyRelationship: oc
    .route({
      method: 'PATCH',
      path: '/databases/{databaseId}/collections/{collectionId}/attributes/{key}/relationship',
      tags: ['databases'],
      summary: 'Update relationship attribute',
      description:
        'Update relationship attribute. [Learn more about relationship attributes](https://appwrite.io/docs/databases-relationships#relationship-attributes).\n',
      successDescription: 'AttributeRelationship',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.string(),
        onDelete: v.optional(
          v.pipe(
            v.picklist(['cascade', 'restrict', 'setNull']),
            v.description('Constraints option'),
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    )
    .output(AttributeRelationshipSchema),
  getDatabasesDatabaseIdCollectionsCollectionIdDocuments: oc
    .route({
      method: 'GET',
      path: '/databases/{databaseId}/collections/{collectionId}/documents',
      tags: ['databases'],
      summary: 'List documents',
      description:
        "Get a list of all the user's documents in a given collection. You can use the query params to filter your results.",
      successDescription: 'Documents List',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
      }),
    )
    .output(DocumentListSchema),
  postDatabasesDatabaseIdCollectionsCollectionIdDocuments: oc
    .route({
      method: 'POST',
      path: '/databases/{databaseId}/collections/{collectionId}/documents',
      tags: ['databases'],
      summary: 'Create document',
      description:
        'Create a new Document. Before using this route, you should create a new collection resource using either a [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection) API or directly from your database console.',
      successStatus: 201,
      successDescription: 'Document',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        documentId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Document ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
            ),
          ),
        ),
        data: v.optional(v.pipe(v.object({}), v.description('Document data as JSON object.'))),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of permissions strings. By default, only the current user is granted all permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
        documents: v.optional(
          v.pipe(v.array(v.object({})), v.description('Array of documents data as JSON objects.')),
        ),
      }),
    )
    .output(DocumentSchema),
  putDatabasesDatabaseIdCollectionsCollectionIdDocuments: oc
    .route({
      method: 'PUT',
      path: '/databases/{databaseId}/collections/{collectionId}/documents',
      tags: ['databases'],
      summary: 'Upsert documents',
      description:
        'Create or update Documents. Before using this route, you should create a new collection resource using either a [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection) API or directly from your database console.\n',
      successDescription: 'Documents List',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        documents: v.pipe(
          v.array(v.object({})),
          v.description('Array of document data as JSON objects. May contain partial documents.'),
        ),
      }),
    )
    .output(DocumentListSchema),
  deleteDatabasesDatabaseIdCollectionsCollectionIdDocuments: oc
    .route({
      method: 'DELETE',
      path: '/databases/{databaseId}/collections/{collectionId}/documents',
      tags: ['databases'],
      summary: 'Delete documents',
      description:
        'Bulk delete documents using queries, if no queries are passed then all documents are deleted.',
      successDescription: 'Documents List',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        queries: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
            ),
          ),
        ),
      }),
    )
    .output(DocumentListSchema),
  patchDatabasesDatabaseIdCollectionsCollectionIdDocuments: oc
    .route({
      method: 'PATCH',
      path: '/databases/{databaseId}/collections/{collectionId}/documents',
      tags: ['databases'],
      summary: 'Update documents',
      description:
        'Update all documents that match your queries, if no queries are submitted then all documents are updated. You can pass only specific fields to be updated.',
      successDescription: 'Documents List',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        data: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Document data as JSON object. Include only attribute and value pairs to be updated.',
            ),
          ),
        ),
        queries: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
            ),
          ),
        ),
      }),
    )
    .output(DocumentListSchema),
  getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId: oc
    .route({
      method: 'GET',
      path: '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}',
      tags: ['databases'],
      summary: 'Get document',
      description:
        'Get a document by its unique ID. This endpoint response returns a JSON object with the document data.',
      successDescription: 'Document',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        documentId: v.string(),
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
      }),
    )
    .output(DocumentSchema),
  putDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId: oc
    .route({
      method: 'PUT',
      path: '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}',
      tags: ['databases'],
      summary: 'Upsert document',
      description:
        'Create or update a Document. Before using this route, you should create a new collection resource using either a [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection) API or directly from your database console.',
      successDescription: 'Document',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        documentId: v.string(),
        data: v.pipe(
          v.object({}),
          v.description(
            'Document data as JSON object. Include all required attributes of the document to be created or updated.',
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
      }),
    )
    .output(DocumentSchema),
  deleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}',
      tags: ['databases'],
      summary: 'Delete document',
      description: 'Delete a document by its unique ID.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ databaseId: v.string(), collectionId: v.string(), documentId: v.string() })),
  patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId: oc
    .route({
      method: 'PATCH',
      path: '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}',
      tags: ['databases'],
      summary: 'Update document',
      description:
        'Update a document by its unique ID. Using the patch method you can pass only specific fields that will get updated.',
      successDescription: 'Document',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        documentId: v.string(),
        data: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Document data as JSON object. Include only attribute and value pairs to be updated.',
            ),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
      }),
    )
    .output(DocumentSchema),
  patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeDecrement: oc
    .route({
      method: 'PATCH',
      path: '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}/{attribute}/decrement',
      tags: ['databases'],
      summary: 'Decrement document attribute',
      description: 'Decrement a specific attribute of a document by a given value.',
      successDescription: 'Document',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        documentId: v.string(),
        attribute: v.string(),
        value: v.optional(
          v.pipe(
            v.number(),
            v.description('Value to decrement the attribute by. The value must be a number.'),
          ),
        ),
        min: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Minimum value for the attribute. If the current value is lesser than this value, an exception will be thrown.',
            ),
          ),
        ),
      }),
    )
    .output(DocumentSchema),
  patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeIncrement: oc
    .route({
      method: 'PATCH',
      path: '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}/{attribute}/increment',
      tags: ['databases'],
      summary: 'Increment document attribute',
      description: 'Increment a specific attribute of a document by a given value.',
      successDescription: 'Document',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        documentId: v.string(),
        attribute: v.string(),
        value: v.optional(
          v.pipe(
            v.number(),
            v.description('Value to increment the attribute by. The value must be a number.'),
          ),
        ),
        max: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Maximum value for the attribute. If the current value is greater than this value, an error will be thrown.',
            ),
          ),
        ),
      }),
    )
    .output(DocumentSchema),
  getDatabasesDatabaseIdCollectionsCollectionIdIndexes: oc
    .route({
      method: 'GET',
      path: '/databases/{databaseId}/collections/{collectionId}/indexes',
      tags: ['databases'],
      summary: 'List indexes',
      description: 'List indexes in the collection.',
      successDescription: 'Indexes List',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
      }),
    )
    .output(IndexListSchema),
  postDatabasesDatabaseIdCollectionsCollectionIdIndexes: oc
    .route({
      method: 'POST',
      path: '/databases/{databaseId}/collections/{collectionId}/indexes',
      tags: ['databases'],
      summary: 'Create index',
      description:
        'Creates an index on the attributes listed. Your index should include all the attributes you will query in a single request.\nAttributes can be `key`, `fulltext`, and `unique`.',
      successStatus: 202,
      successDescription: 'Index',
    })
    .input(
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        key: v.pipe(v.string(), v.description('Index Key.')),
        type: v.pipe(v.picklist(['key', 'fulltext', 'unique']), v.description('Index type.')),
        attributes: v.pipe(
          v.array(v.string()),
          v.description(
            'Array of attributes to index. Maximum of 100 attributes are allowed, each 32 characters long.',
          ),
        ),
        orders: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Array of index orders. Maximum of 100 orders are allowed.'),
          ),
        ),
        lengths: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description('Length of index. Maximum of 100'),
          ),
        ),
      }),
    )
    .output(IndexSchema),
  getDatabasesDatabaseIdCollectionsCollectionIdIndexesKey: oc
    .route({
      method: 'GET',
      path: '/databases/{databaseId}/collections/{collectionId}/indexes/{key}',
      tags: ['databases'],
      summary: 'Get index',
      description: 'Get index by ID.',
      successDescription: 'Index',
    })
    .input(v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }))
    .output(IndexSchema),
  deleteDatabasesDatabaseIdCollectionsCollectionIdIndexesKey: oc
    .route({
      method: 'DELETE',
      path: '/databases/{databaseId}/collections/{collectionId}/indexes/{key}',
      tags: ['databases'],
      summary: 'Delete index',
      description: 'Delete an index.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() })),
  getFunctions: oc
    .route({
      method: 'GET',
      path: '/functions',
      tags: ['functions'],
      summary: 'List functions',
      description:
        "Get a list of all the project's functions. You can use the query params to filter your results.",
      successDescription: 'Functions List',
    })
    .input(
      v.object({
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
        search: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(FunctionListSchema),
  postFunctions: oc
    .route({
      method: 'POST',
      path: '/functions',
      tags: ['functions'],
      summary: 'Create function',
      description:
        'Create a new function. You can pass a list of [permissions](https://appwrite.io/docs/permissions) to allow different project users or team with access to execute the function using the client API.',
      successStatus: 201,
      successDescription: 'Function',
    })
    .input(
      v.object({
        functionId: v.pipe(
          v.string(),
          v.description(
            "Function ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Function name. Max length: 128 chars.')),
        runtime: v.pipe(
          v.picklist([
            'node-14.5',
            'node-16.0',
            'node-18.0',
            'node-19.0',
            'node-20.0',
            'node-21.0',
            'node-22',
            'php-8.0',
            'php-8.1',
            'php-8.2',
            'php-8.3',
            'ruby-3.0',
            'ruby-3.1',
            'ruby-3.2',
            'ruby-3.3',
            'python-3.8',
            'python-3.9',
            'python-3.10',
            'python-3.11',
            'python-3.12',
            'python-ml-3.11',
            'python-ml-3.12',
            'deno-1.21',
            'deno-1.24',
            'deno-1.35',
            'deno-1.40',
            'deno-1.46',
            'deno-2.0',
            'dart-2.15',
            'dart-2.16',
            'dart-2.17',
            'dart-2.18',
            'dart-2.19',
            'dart-3.0',
            'dart-3.1',
            'dart-3.3',
            'dart-3.5',
            'dart-3.8',
            'dotnet-6.0',
            'dotnet-7.0',
            'dotnet-8.0',
            'java-8.0',
            'java-11.0',
            'java-17.0',
            'java-18.0',
            'java-21.0',
            'java-22',
            'swift-5.5',
            'swift-5.8',
            'swift-5.9',
            'swift-5.10',
            'kotlin-1.6',
            'kotlin-1.8',
            'kotlin-1.9',
            'kotlin-2.0',
            'cpp-17',
            'cpp-20',
            'bun-1.0',
            'bun-1.1',
            'go-1.23',
            'static-1',
            'flutter-3.24',
            'flutter-3.27',
            'flutter-3.29',
            'flutter-3.32',
          ]),
          v.description('Execution runtime.'),
        ),
        execute: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of role strings with execution permissions. By default no user is granted with any execute permissions. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
            ),
          ),
        ),
        events: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Events list. Maximum of 100 events are allowed.'),
          ),
        ),
        schedule: v.optional(v.pipe(v.string(), v.description('Schedule CRON syntax.'))),
        timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Function maximum execution time in seconds.'),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.",
            ),
          ),
        ),
        logging: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When disabled, executions will exclude logs and errors, and will be slightly faster.',
            ),
          ),
        ),
        entrypoint: v.optional(
          v.pipe(
            v.string(),
            v.description('Entrypoint File. This path is relative to the "providerRootDirectory".'),
          ),
        ),
        commands: v.optional(v.pipe(v.string(), v.description('Build Commands.'))),
        scopes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of scopes allowed for API key auto-generated for every execution. Maximum of 100 scopes are allowed.',
            ),
          ),
        ),
        installationId: v.optional(
          v.pipe(
            v.string(),
            v.description('Appwrite Installation ID for VCS (Version Control System) deployment.'),
          ),
        ),
        providerRepositoryId: v.optional(
          v.pipe(v.string(), v.description('Repository ID of the repo linked to the function.')),
        ),
        providerBranch: v.optional(
          v.pipe(
            v.string(),
            v.description('Production branch for the repo linked to the function.'),
          ),
        ),
        providerSilentMode: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.',
            ),
          ),
        ),
        providerRootDirectory: v.optional(
          v.pipe(v.string(), v.description('Path to function code in the linked repo.')),
        ),
        specification: v.optional(
          v.pipe(v.string(), v.description('Runtime specification for the function and builds.')),
        ),
      }),
    )
    .output(FunctionSchema),
  getFunctionsRuntimes: oc
    .route({
      method: 'GET',
      path: '/functions/runtimes',
      tags: ['functions'],
      summary: 'List runtimes',
      description: 'Get a list of all runtimes that are currently active on your instance.',
      successDescription: 'Runtimes List',
    })
    .output(RuntimeListSchema),
  getFunctionsSpecifications: oc
    .route({
      method: 'GET',
      path: '/functions/specifications',
      tags: ['functions'],
      summary: 'List specifications',
      description: 'List allowed function specifications for this instance.',
      successDescription: 'Specifications List',
    })
    .output(SpecificationListSchema),
  getFunctionsFunctionId: oc
    .route({
      method: 'GET',
      path: '/functions/{functionId}',
      tags: ['functions'],
      summary: 'Get function',
      description: 'Get a function by its unique ID.',
      successDescription: 'Function',
    })
    .input(v.object({ functionId: v.string() }))
    .output(FunctionSchema),
  putFunctionsFunctionId: oc
    .route({
      method: 'PUT',
      path: '/functions/{functionId}',
      tags: ['functions'],
      summary: 'Update function',
      description: 'Update function by its unique ID.',
      successDescription: 'Function',
    })
    .input(
      v.object({
        functionId: v.string(),
        name: v.pipe(v.string(), v.description('Function name. Max length: 128 chars.')),
        runtime: v.optional(
          v.pipe(
            v.picklist([
              'node-14.5',
              'node-16.0',
              'node-18.0',
              'node-19.0',
              'node-20.0',
              'node-21.0',
              'node-22',
              'php-8.0',
              'php-8.1',
              'php-8.2',
              'php-8.3',
              'ruby-3.0',
              'ruby-3.1',
              'ruby-3.2',
              'ruby-3.3',
              'python-3.8',
              'python-3.9',
              'python-3.10',
              'python-3.11',
              'python-3.12',
              'python-ml-3.11',
              'python-ml-3.12',
              'deno-1.21',
              'deno-1.24',
              'deno-1.35',
              'deno-1.40',
              'deno-1.46',
              'deno-2.0',
              'dart-2.15',
              'dart-2.16',
              'dart-2.17',
              'dart-2.18',
              'dart-2.19',
              'dart-3.0',
              'dart-3.1',
              'dart-3.3',
              'dart-3.5',
              'dart-3.8',
              'dotnet-6.0',
              'dotnet-7.0',
              'dotnet-8.0',
              'java-8.0',
              'java-11.0',
              'java-17.0',
              'java-18.0',
              'java-21.0',
              'java-22',
              'swift-5.5',
              'swift-5.8',
              'swift-5.9',
              'swift-5.10',
              'kotlin-1.6',
              'kotlin-1.8',
              'kotlin-1.9',
              'kotlin-2.0',
              'cpp-17',
              'cpp-20',
              'bun-1.0',
              'bun-1.1',
              'go-1.23',
              'static-1',
              'flutter-3.24',
              'flutter-3.27',
              'flutter-3.29',
              'flutter-3.32',
            ]),
            v.description('Execution runtime.'),
          ),
        ),
        execute: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of role strings with execution permissions. By default no user is granted with any execute permissions. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
            ),
          ),
        ),
        events: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Events list. Maximum of 100 events are allowed.'),
          ),
        ),
        schedule: v.optional(v.pipe(v.string(), v.description('Schedule CRON syntax.'))),
        timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum execution time in seconds.'),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.",
            ),
          ),
        ),
        logging: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When disabled, executions will exclude logs and errors, and will be slightly faster.',
            ),
          ),
        ),
        entrypoint: v.optional(
          v.pipe(
            v.string(),
            v.description('Entrypoint File. This path is relative to the "providerRootDirectory".'),
          ),
        ),
        commands: v.optional(v.pipe(v.string(), v.description('Build Commands.'))),
        scopes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of scopes allowed for API Key auto-generated for every execution. Maximum of 100 scopes are allowed.',
            ),
          ),
        ),
        installationId: v.optional(
          v.pipe(
            v.string(),
            v.description('Appwrite Installation ID for VCS (Version Controle System) deployment.'),
          ),
        ),
        providerRepositoryId: v.optional(
          v.pipe(v.string(), v.description('Repository ID of the repo linked to the function')),
        ),
        providerBranch: v.optional(
          v.pipe(
            v.string(),
            v.description('Production branch for the repo linked to the function'),
          ),
        ),
        providerSilentMode: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.',
            ),
          ),
        ),
        providerRootDirectory: v.optional(
          v.pipe(v.string(), v.description('Path to function code in the linked repo.')),
        ),
        specification: v.optional(
          v.pipe(v.string(), v.description('Runtime specification for the function and builds.')),
        ),
      }),
    )
    .output(FunctionSchema),
  deleteFunctionsFunctionId: oc
    .route({
      method: 'DELETE',
      path: '/functions/{functionId}',
      tags: ['functions'],
      summary: 'Delete function',
      description: 'Delete a function by its unique ID.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ functionId: v.string() })),
  patchFunctionsFunctionIdDeployment: oc
    .route({
      method: 'PATCH',
      path: '/functions/{functionId}/deployment',
      tags: ['functions'],
      summary: "Update function's deployment",
      description:
        'Update the function active deployment. Use this endpoint to switch the code deployment that should be used when visitor opens your function.',
      successDescription: 'Function',
    })
    .input(
      v.object({
        functionId: v.string(),
        deploymentId: v.pipe(v.string(), v.description('Deployment ID.')),
      }),
    )
    .output(FunctionSchema),
  getFunctionsFunctionIdDeployments: oc
    .route({
      method: 'GET',
      path: '/functions/{functionId}/deployments',
      tags: ['functions'],
      summary: 'List deployments',
      description:
        "Get a list of all the function's code deployments. You can use the query params to filter your results.",
      successDescription: 'Deployments List',
    })
    .input(
      v.object({
        functionId: v.string(),
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
        search: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(DeploymentListSchema),
  postFunctionsFunctionIdDeployments: oc
    .route({
      method: 'POST',
      path: '/functions/{functionId}/deployments',
      tags: ['functions'],
      summary: 'Create deployment',
      description:
        'Create a new function code deployment. Use this endpoint to upload a new version of your code function. To execute your newly uploaded code, you\'ll need to update the function\'s deployment to use your new deployment UID.\n\nThis endpoint accepts a tar.gz file compressed with your code. Make sure to include any dependencies your code has within the compressed file. You can learn more about code packaging in the [Appwrite Cloud Functions tutorial](https://appwrite.io/docs/functions).\n\nUse the "command" param to set the entrypoint used to execute your code.',
      successStatus: 202,
      successDescription: 'Deployment',
    })
    .input(v.object({ functionId: v.string() }))
    .output(DeploymentSchema),
  postFunctionsFunctionIdDeploymentsDuplicate: oc
    .route({
      method: 'POST',
      path: '/functions/{functionId}/deployments/duplicate',
      tags: ['functions'],
      summary: 'Create duplicate deployment',
      description:
        "Create a new build for an existing function deployment. This endpoint allows you to rebuild a deployment with the updated function configuration, including its entrypoint and build commands if they have been modified. The build process will be queued and executed asynchronously. The original deployment's code will be preserved and used for the new build.",
      successStatus: 202,
      successDescription: 'Deployment',
    })
    .input(
      v.object({
        functionId: v.string(),
        deploymentId: v.pipe(v.string(), v.description('Deployment ID.')),
        buildId: v.optional(v.pipe(v.string(), v.description('Build unique ID.'))),
      }),
    )
    .output(DeploymentSchema),
  postFunctionsFunctionIdDeploymentsTemplate: oc
    .route({
      method: 'POST',
      path: '/functions/{functionId}/deployments/template',
      tags: ['functions'],
      summary: 'Create template deployment',
      description:
        'Create a deployment based on a template.\n\nUse this endpoint with combination of [listTemplates](https://appwrite.io/docs/server/functions#listTemplates) to find the template details.',
      successStatus: 202,
      successDescription: 'Deployment',
    })
    .input(
      v.object({
        functionId: v.string(),
        repository: v.pipe(v.string(), v.description('Repository name of the template.')),
        owner: v.pipe(v.string(), v.description('The name of the owner of the template.')),
        rootDirectory: v.pipe(
          v.string(),
          v.description('Path to function code in the template repo.'),
        ),
        version: v.pipe(
          v.string(),
          v.description('Version (tag) for the repo linked to the function template.'),
        ),
        activate: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Automatically activate the deployment when it is finished building.'),
          ),
        ),
      }),
    )
    .output(DeploymentSchema),
  postFunctionsFunctionIdDeploymentsVcs: oc
    .route({
      method: 'POST',
      path: '/functions/{functionId}/deployments/vcs',
      tags: ['functions'],
      summary: 'Create VCS deployment',
      description:
        'Create a deployment when a function is connected to VCS.\n\nThis endpoint lets you create deployment from a branch, commit, or a tag.',
      successStatus: 202,
      successDescription: 'Deployment',
    })
    .input(
      v.object({
        functionId: v.string(),
        type: v.pipe(
          v.picklist(['branch', 'commit']),
          v.description('Type of reference passed. Allowed values are: branch, commit'),
        ),
        reference: v.pipe(
          v.string(),
          v.description(
            'VCS reference to create deployment from. Depending on type this can be: branch name, commit hash',
          ),
        ),
        activate: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Automatically activate the deployment when it is finished building.'),
          ),
        ),
      }),
    )
    .output(DeploymentSchema),
  getFunctionsFunctionIdDeploymentsDeploymentId: oc
    .route({
      method: 'GET',
      path: '/functions/{functionId}/deployments/{deploymentId}',
      tags: ['functions'],
      summary: 'Get deployment',
      description: 'Get a function deployment by its unique ID.',
      successDescription: 'Deployment',
    })
    .input(v.object({ functionId: v.string(), deploymentId: v.string() }))
    .output(DeploymentSchema),
  deleteFunctionsFunctionIdDeploymentsDeploymentId: oc
    .route({
      method: 'DELETE',
      path: '/functions/{functionId}/deployments/{deploymentId}',
      tags: ['functions'],
      summary: 'Delete deployment',
      description: 'Delete a code deployment by its unique ID.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ functionId: v.string(), deploymentId: v.string() })),
  getFunctionsFunctionIdDeploymentsDeploymentIdDownload: oc
    .route({
      method: 'GET',
      path: '/functions/{functionId}/deployments/{deploymentId}/download',
      tags: ['functions'],
      summary: 'Get deployment download',
      description:
        "Get a function deployment content by its unique ID. The endpoint response return with a 'Content-Disposition: attachment' header that tells the browser to start downloading the file to user downloads directory.",
      successDescription: 'File',
    })
    .input(
      v.object({
        functionId: v.string(),
        deploymentId: v.string(),
        type: v.optional(v.optional(v.picklist(['source', 'output']), 'source')),
      }),
    ),
  patchFunctionsFunctionIdDeploymentsDeploymentIdStatus: oc
    .route({
      method: 'PATCH',
      path: '/functions/{functionId}/deployments/{deploymentId}/status',
      tags: ['functions'],
      summary: 'Update deployment status',
      description:
        "Cancel an ongoing function deployment build. If the build is already in progress, it will be stopped and marked as canceled. If the build hasn't started yet, it will be marked as canceled without executing. You cannot cancel builds that have already completed (status 'ready') or failed. The response includes the final build status and details.",
      successDescription: 'Deployment',
    })
    .input(v.object({ functionId: v.string(), deploymentId: v.string() }))
    .output(DeploymentSchema),
  getFunctionsFunctionIdExecutions: oc
    .route({
      method: 'GET',
      path: '/functions/{functionId}/executions',
      tags: ['functions'],
      summary: 'List executions',
      description:
        'Get a list of all the current user function execution logs. You can use the query params to filter your results.',
      successDescription: 'Executions List',
    })
    .input(
      v.object({
        functionId: v.string(),
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
      }),
    )
    .output(ExecutionListSchema),
  postFunctionsFunctionIdExecutions: oc
    .route({
      method: 'POST',
      path: '/functions/{functionId}/executions',
      tags: ['functions'],
      summary: 'Create execution',
      description:
        'Trigger a function execution. The returned object will return you the current execution status. You can ping the `Get Execution` endpoint to get updates on the current execution status. Once this endpoint is called, your function execution process will start asynchronously.',
      successStatus: 201,
      successDescription: 'Execution',
    })
    .input(
      v.object({
        functionId: v.string(),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description('HTTP body of execution. Default value is empty string.'),
          ),
        ),
        async: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Execute code in the background. Default value is false.'),
          ),
        ),
        path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'HTTP path of execution. Path can include query params. Default value is /',
            ),
          ),
        ),
        method: v.optional(
          v.pipe(
            v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']),
            v.description('HTTP method of execution. Default value is GET.'),
          ),
        ),
        headers: v.optional(
          v.pipe(v.string(), v.description('HTTP headers of execution. Defaults to empty.')),
        ),
        scheduledAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Scheduled execution time in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future with precision in minutes.',
            ),
          ),
        ),
      }),
    ),
  getFunctionsFunctionIdExecutionsExecutionId: oc
    .route({
      method: 'GET',
      path: '/functions/{functionId}/executions/{executionId}',
      tags: ['functions'],
      summary: 'Get execution',
      description: 'Get a function execution log by its unique ID.',
      successDescription: 'Execution',
    })
    .input(v.object({ functionId: v.string(), executionId: v.string() }))
    .output(ExecutionSchema),
  deleteFunctionsFunctionIdExecutionsExecutionId: oc
    .route({
      method: 'DELETE',
      path: '/functions/{functionId}/executions/{executionId}',
      tags: ['functions'],
      summary: 'Delete execution',
      description: 'Delete a function execution by its unique ID.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ functionId: v.string(), executionId: v.string() })),
  getFunctionsFunctionIdVariables: oc
    .route({
      method: 'GET',
      path: '/functions/{functionId}/variables',
      tags: ['functions'],
      summary: 'List variables',
      description: 'Get a list of all variables of a specific function.',
      successDescription: 'Variables List',
    })
    .input(v.object({ functionId: v.string() }))
    .output(VariableListSchema),
  postFunctionsFunctionIdVariables: oc
    .route({
      method: 'POST',
      path: '/functions/{functionId}/variables',
      tags: ['functions'],
      summary: 'Create variable',
      description:
        'Create a new function environment variable. These variables can be accessed in the function at runtime as environment variables.',
      successStatus: 201,
      successDescription: 'Variable',
    })
    .input(
      v.object({
        functionId: v.string(),
        key: v.pipe(v.string(), v.description('Variable key. Max length: 255 chars.')),
        value: v.pipe(v.string(), v.description('Variable value. Max length: 8192 chars.')),
        secret: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
            ),
          ),
        ),
      }),
    )
    .output(VariableSchema),
  getFunctionsFunctionIdVariablesVariableId: oc
    .route({
      method: 'GET',
      path: '/functions/{functionId}/variables/{variableId}',
      tags: ['functions'],
      summary: 'Get variable',
      description: 'Get a variable by its unique ID.',
      successDescription: 'Variable',
    })
    .input(v.object({ functionId: v.string(), variableId: v.string() }))
    .output(VariableSchema),
  putFunctionsFunctionIdVariablesVariableId: oc
    .route({
      method: 'PUT',
      path: '/functions/{functionId}/variables/{variableId}',
      tags: ['functions'],
      summary: 'Update variable',
      description: 'Update variable by its unique ID.',
      successDescription: 'Variable',
    })
    .input(
      v.object({
        functionId: v.string(),
        variableId: v.string(),
        key: v.pipe(v.string(), v.description('Variable key. Max length: 255 chars.')),
        value: v.optional(
          v.pipe(v.string(), v.description('Variable value. Max length: 8192 chars.')),
        ),
        secret: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
            ),
          ),
        ),
      }),
    )
    .output(VariableSchema),
  deleteFunctionsFunctionIdVariablesVariableId: oc
    .route({
      method: 'DELETE',
      path: '/functions/{functionId}/variables/{variableId}',
      tags: ['functions'],
      summary: 'Delete variable',
      description: 'Delete a variable by its unique ID.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ functionId: v.string(), variableId: v.string() })),
  postGraphql: oc
    .route({
      method: 'POST',
      path: '/graphql',
      tags: ['graphql'],
      summary: 'GraphQL endpoint',
      description: 'Execute a GraphQL mutation.',
      successDescription: 'Any',
    })
    .output(AnySchema),
  postGraphqlMutation: oc
    .route({
      method: 'POST',
      path: '/graphql/mutation',
      tags: ['graphql'],
      summary: 'GraphQL endpoint',
      description: 'Execute a GraphQL mutation.',
      successDescription: 'Any',
    })
    .output(AnySchema),
  getHealth: oc
    .route({
      method: 'GET',
      path: '/health',
      tags: ['health'],
      summary: 'Get HTTP',
      description: 'Check the Appwrite HTTP server is up and responsive.',
      successDescription: 'Health Status',
    })
    .output(HealthStatusSchema),
  getHealthAntiVirus: oc
    .route({
      method: 'GET',
      path: '/health/anti-virus',
      tags: ['health'],
      summary: 'Get antivirus',
      description: 'Check the Appwrite Antivirus server is up and connection is successful.',
      successDescription: 'Health Antivirus',
    })
    .output(HealthAntivirusSchema),
  getHealthCache: oc
    .route({
      method: 'GET',
      path: '/health/cache',
      tags: ['health'],
      summary: 'Get cache',
      description:
        'Check the Appwrite in-memory cache servers are up and connection is successful.',
      successDescription: 'Health Status',
    })
    .output(HealthStatusSchema),
  getHealthCertificate: oc
    .route({
      method: 'GET',
      path: '/health/certificate',
      tags: ['health'],
      summary: 'Get the SSL certificate for a domain',
      description: 'Get the SSL certificate for a domain',
      successDescription: 'Health Certificate',
    })
    .input(v.object({ domain: v.optional(v.string()) }))
    .output(HealthCertificateSchema),
  getHealthDb: oc
    .route({
      method: 'GET',
      path: '/health/db',
      tags: ['health'],
      summary: 'Get DB',
      description: 'Check the Appwrite database servers are up and connection is successful.',
      successDescription: 'Health Status',
    })
    .output(HealthStatusSchema),
  getHealthPubsub: oc
    .route({
      method: 'GET',
      path: '/health/pubsub',
      tags: ['health'],
      summary: 'Get pubsub',
      description: 'Check the Appwrite pub-sub servers are up and connection is successful.',
      successDescription: 'Health Status',
    })
    .output(HealthStatusSchema),
  getHealthQueueBuilds: oc
    .route({
      method: 'GET',
      path: '/health/queue/builds',
      tags: ['health'],
      summary: 'Get builds queue',
      description:
        'Get the number of builds that are waiting to be processed in the Appwrite internal queue server.',
      successDescription: 'Health Queue',
    })
    .input(
      v.object({
        threshold: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '5000',
            ),
            v.metadata({ default: 5000 }),
          ),
        ),
      }),
    )
    .output(HealthQueueSchema),
  getHealthQueueCertificates: oc
    .route({
      method: 'GET',
      path: '/health/queue/certificates',
      tags: ['health'],
      summary: 'Get certificates queue',
      description:
        'Get the number of certificates that are waiting to be issued against [Letsencrypt](https://letsencrypt.org/) in the Appwrite internal queue server.',
      successDescription: 'Health Queue',
    })
    .input(
      v.object({
        threshold: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '5000',
            ),
            v.metadata({ default: 5000 }),
          ),
        ),
      }),
    )
    .output(HealthQueueSchema),
  getHealthQueueDatabases: oc
    .route({
      method: 'GET',
      path: '/health/queue/databases',
      tags: ['health'],
      summary: 'Get databases queue',
      description:
        'Get the number of database changes that are waiting to be processed in the Appwrite internal queue server.',
      successDescription: 'Health Queue',
    })
    .input(
      v.object({
        name: v.optional(v.optional(v.string(), 'database_db_main')),
        threshold: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '5000',
            ),
            v.metadata({ default: 5000 }),
          ),
        ),
      }),
    )
    .output(HealthQueueSchema),
  getHealthQueueDeletes: oc
    .route({
      method: 'GET',
      path: '/health/queue/deletes',
      tags: ['health'],
      summary: 'Get deletes queue',
      description:
        'Get the number of background destructive changes that are waiting to be processed in the Appwrite internal queue server.',
      successDescription: 'Health Queue',
    })
    .input(
      v.object({
        threshold: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '5000',
            ),
            v.metadata({ default: 5000 }),
          ),
        ),
      }),
    )
    .output(HealthQueueSchema),
  getHealthQueueFailedName: oc
    .route({
      method: 'GET',
      path: '/health/queue/failed/{name}',
      tags: ['health'],
      summary: 'Get number of failed queue jobs',
      description: 'Returns the amount of failed jobs in a given queue.\n',
      successDescription: 'Health Queue',
    })
    .input(
      v.object({
        name: v.picklist([
          'v1-database',
          'v1-deletes',
          'v1-audits',
          'v1-mails',
          'v1-functions',
          'v1-stats-resources',
          'v1-stats-usage',
          'v1-webhooks',
          'v1-certificates',
          'v1-builds',
          'v1-messaging',
          'v1-migrations',
        ]),
        threshold: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '5000',
            ),
            v.metadata({ default: 5000 }),
          ),
        ),
      }),
    )
    .output(HealthQueueSchema),
  getHealthQueueFunctions: oc
    .route({
      method: 'GET',
      path: '/health/queue/functions',
      tags: ['health'],
      summary: 'Get functions queue',
      description:
        'Get the number of function executions that are waiting to be processed in the Appwrite internal queue server.',
      successDescription: 'Health Queue',
    })
    .input(
      v.object({
        threshold: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '5000',
            ),
            v.metadata({ default: 5000 }),
          ),
        ),
      }),
    )
    .output(HealthQueueSchema),
  getHealthQueueLogs: oc
    .route({
      method: 'GET',
      path: '/health/queue/logs',
      tags: ['health'],
      summary: 'Get logs queue',
      description:
        'Get the number of logs that are waiting to be processed in the Appwrite internal queue server.',
      successDescription: 'Health Queue',
    })
    .input(
      v.object({
        threshold: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '5000',
            ),
            v.metadata({ default: 5000 }),
          ),
        ),
      }),
    )
    .output(HealthQueueSchema),
  getHealthQueueMails: oc
    .route({
      method: 'GET',
      path: '/health/queue/mails',
      tags: ['health'],
      summary: 'Get mails queue',
      description:
        'Get the number of mails that are waiting to be processed in the Appwrite internal queue server.',
      successDescription: 'Health Queue',
    })
    .input(
      v.object({
        threshold: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '5000',
            ),
            v.metadata({ default: 5000 }),
          ),
        ),
      }),
    )
    .output(HealthQueueSchema),
  getHealthQueueMessaging: oc
    .route({
      method: 'GET',
      path: '/health/queue/messaging',
      tags: ['health'],
      summary: 'Get messaging queue',
      description:
        'Get the number of messages that are waiting to be processed in the Appwrite internal queue server.',
      successDescription: 'Health Queue',
    })
    .input(
      v.object({
        threshold: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '5000',
            ),
            v.metadata({ default: 5000 }),
          ),
        ),
      }),
    )
    .output(HealthQueueSchema),
  getHealthQueueMigrations: oc
    .route({
      method: 'GET',
      path: '/health/queue/migrations',
      tags: ['health'],
      summary: 'Get migrations queue',
      description:
        'Get the number of migrations that are waiting to be processed in the Appwrite internal queue server.',
      successDescription: 'Health Queue',
    })
    .input(
      v.object({
        threshold: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '5000',
            ),
            v.metadata({ default: 5000 }),
          ),
        ),
      }),
    )
    .output(HealthQueueSchema),
  getHealthQueueStatsResources: oc
    .route({
      method: 'GET',
      path: '/health/queue/stats-resources',
      tags: ['health'],
      summary: 'Get stats  resources queue',
      description:
        'Get the number of metrics that are waiting to be processed in the Appwrite stats resources queue.',
      successDescription: 'Health Queue',
    })
    .input(
      v.object({
        threshold: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '5000',
            ),
            v.metadata({ default: 5000 }),
          ),
        ),
      }),
    )
    .output(HealthQueueSchema),
  getHealthQueueStatsUsage: oc
    .route({
      method: 'GET',
      path: '/health/queue/stats-usage',
      tags: ['health'],
      summary: 'Get stats usage queue',
      description:
        'Get the number of metrics that are waiting to be processed in the Appwrite internal queue server.',
      successDescription: 'Health Queue',
    })
    .input(
      v.object({
        threshold: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '5000',
            ),
            v.metadata({ default: 5000 }),
          ),
        ),
      }),
    )
    .output(HealthQueueSchema),
  getHealthQueueWebhooks: oc
    .route({
      method: 'GET',
      path: '/health/queue/webhooks',
      tags: ['health'],
      summary: 'Get webhooks queue',
      description:
        'Get the number of webhooks that are waiting to be processed in the Appwrite internal queue server.',
      successDescription: 'Health Queue',
    })
    .input(
      v.object({
        threshold: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '5000',
            ),
            v.metadata({ default: 5000 }),
          ),
        ),
      }),
    )
    .output(HealthQueueSchema),
  getHealthStorage: oc
    .route({
      method: 'GET',
      path: '/health/storage',
      tags: ['health'],
      summary: 'Get storage',
      description: 'Check the Appwrite storage device is up and connection is successful.',
      successDescription: 'Health Status',
    })
    .output(HealthStatusSchema),
  getHealthStorageLocal: oc
    .route({
      method: 'GET',
      path: '/health/storage/local',
      tags: ['health'],
      summary: 'Get local storage',
      description: 'Check the Appwrite local storage device is up and connection is successful.',
      successDescription: 'Health Status',
    })
    .output(HealthStatusSchema),
  getHealthTime: oc
    .route({
      method: 'GET',
      path: '/health/time',
      tags: ['health'],
      summary: 'Get time',
      description:
        'Check the Appwrite server time is synced with Google remote NTP server. We use this technology to smoothly handle leap seconds with no disruptive events. The [Network Time Protocol](https://en.wikipedia.org/wiki/Network_Time_Protocol) (NTP) is used by hundreds of millions of computers and devices to synchronize their clocks over the Internet. If your computer sets its own clock, it likely uses NTP.',
      successDescription: 'Health Time',
    })
    .output(HealthTimeSchema),
  getLocale: oc
    .route({
      method: 'GET',
      path: '/locale',
      tags: ['locale'],
      summary: 'Get user locale',
      description:
        'Get the current user location based on IP. Returns an object with user country code, country name, continent name, continent code, ip address and suggested currency. You can use the locale header to get the data in a supported language.\n\n([IP Geolocation by DB-IP](https://db-ip.com))',
      successDescription: 'Locale',
    })
    .output(LocaleSchema),
  getLocaleCodes: oc
    .route({
      method: 'GET',
      path: '/locale/codes',
      tags: ['locale'],
      summary: 'List locale codes',
      description:
        'List of all locale codes in [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes).',
      successDescription: 'Locale codes list',
    })
    .output(LocaleCodeListSchema),
  getLocaleContinents: oc
    .route({
      method: 'GET',
      path: '/locale/continents',
      tags: ['locale'],
      summary: 'List continents',
      description:
        'List of all continents. You can use the locale header to get the data in a supported language.',
      successDescription: 'Continents List',
    })
    .output(ContinentListSchema),
  getLocaleCountries: oc
    .route({
      method: 'GET',
      path: '/locale/countries',
      tags: ['locale'],
      summary: 'List countries',
      description:
        'List of all countries. You can use the locale header to get the data in a supported language.',
      successDescription: 'Countries List',
    })
    .output(CountryListSchema),
  getLocaleCountriesEu: oc
    .route({
      method: 'GET',
      path: '/locale/countries/eu',
      tags: ['locale'],
      summary: 'List EU countries',
      description:
        'List of all countries that are currently members of the EU. You can use the locale header to get the data in a supported language.',
      successDescription: 'Countries List',
    })
    .output(CountryListSchema),
  getLocaleCountriesPhones: oc
    .route({
      method: 'GET',
      path: '/locale/countries/phones',
      tags: ['locale'],
      summary: 'List countries phone codes',
      description:
        'List of all countries phone codes. You can use the locale header to get the data in a supported language.',
      successDescription: 'Phones List',
    })
    .output(PhoneListSchema),
  getLocaleCurrencies: oc
    .route({
      method: 'GET',
      path: '/locale/currencies',
      tags: ['locale'],
      summary: 'List currencies',
      description:
        'List of all currencies, including currency symbol, name, plural, and decimal digits for all major and minor currencies. You can use the locale header to get the data in a supported language.',
      successDescription: 'Currencies List',
    })
    .output(CurrencyListSchema),
  getLocaleLanguages: oc
    .route({
      method: 'GET',
      path: '/locale/languages',
      tags: ['locale'],
      summary: 'List languages',
      description:
        'List of all languages classified by ISO 639-1 including 2-letter code, name in English, and name in the respective language.',
      successDescription: 'Languages List',
    })
    .output(LanguageListSchema),
  getMessagingMessages: oc
    .route({
      method: 'GET',
      path: '/messaging/messages',
      tags: ['messaging'],
      summary: 'List messages',
      description: 'Get a list of all messages from the current Appwrite project.',
      successDescription: 'Message list',
    })
    .input(
      v.object({
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
        search: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(MessageListSchema),
  postMessagingMessagesEmail: oc
    .route({
      method: 'POST',
      path: '/messaging/messages/email',
      tags: ['messaging'],
      summary: 'Create email',
      description: 'Create a new email message.',
      successStatus: 201,
      successDescription: 'Message',
    })
    .input(
      v.object({
        messageId: v.pipe(
          v.string(),
          v.description(
            "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        subject: v.pipe(v.string(), v.description('Email Subject.')),
        content: v.pipe(v.string(), v.description('Email Content.')),
        topics: v.optional(v.pipe(v.array(v.string()), v.description('List of Topic IDs.'))),
        users: v.optional(v.pipe(v.array(v.string()), v.description('List of User IDs.'))),
        targets: v.optional(v.pipe(v.array(v.string()), v.description('List of Targets IDs.'))),
        cc: v.optional(
          v.pipe(v.array(v.string()), v.description('Array of target IDs to be added as CC.')),
        ),
        bcc: v.optional(
          v.pipe(v.array(v.string()), v.description('Array of target IDs to be added as BCC.')),
        ),
        attachments: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
            ),
          ),
        ),
        draft: v.optional(v.pipe(v.boolean(), v.description('Is message a draft'))),
        html: v.optional(v.pipe(v.boolean(), v.description('Is content of type HTML'))),
        scheduledAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
            ),
          ),
        ),
      }),
    )
    .output(MessageSchema),
  patchMessagingMessagesEmailMessageId: oc
    .route({
      method: 'PATCH',
      path: '/messaging/messages/email/{messageId}',
      tags: ['messaging'],
      summary: 'Update email',
      description:
        'Update an email message by its unique ID. This endpoint only works on messages that are in draft status. Messages that are already processing, sent, or failed cannot be updated.\n',
      successDescription: 'Message',
    })
    .input(
      v.object({
        messageId: v.string(),
        topics: v.optional(v.pipe(v.array(v.string()), v.description('List of Topic IDs.'))),
        users: v.optional(v.pipe(v.array(v.string()), v.description('List of User IDs.'))),
        targets: v.optional(v.pipe(v.array(v.string()), v.description('List of Targets IDs.'))),
        subject: v.optional(v.pipe(v.string(), v.description('Email Subject.'))),
        content: v.optional(v.pipe(v.string(), v.description('Email Content.'))),
        draft: v.optional(v.pipe(v.boolean(), v.description('Is message a draft'))),
        html: v.optional(v.pipe(v.boolean(), v.description('Is content of type HTML'))),
        cc: v.optional(
          v.pipe(v.array(v.string()), v.description('Array of target IDs to be added as CC.')),
        ),
        bcc: v.optional(
          v.pipe(v.array(v.string()), v.description('Array of target IDs to be added as BCC.')),
        ),
        scheduledAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
            ),
          ),
        ),
        attachments: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
            ),
          ),
        ),
      }),
    )
    .output(MessageSchema),
  postMessagingMessagesPush: oc
    .route({
      method: 'POST',
      path: '/messaging/messages/push',
      tags: ['messaging'],
      summary: 'Create push notification',
      description: 'Create a new push notification.',
      successStatus: 201,
      successDescription: 'Message',
    })
    .input(
      v.object({
        messageId: v.pipe(
          v.string(),
          v.description(
            "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.description('Title for push notification.'))),
        body: v.optional(v.pipe(v.string(), v.description('Body for push notification.'))),
        topics: v.optional(v.pipe(v.array(v.string()), v.description('List of Topic IDs.'))),
        users: v.optional(v.pipe(v.array(v.string()), v.description('List of User IDs.'))),
        targets: v.optional(v.pipe(v.array(v.string()), v.description('List of Targets IDs.'))),
        data: v.optional(
          v.pipe(
            v.object({}),
            v.description('Additional key-value pair data for push notification.'),
          ),
        ),
        action: v.optional(v.pipe(v.string(), v.description('Action for push notification.'))),
        image: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
            ),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Icon for push notification. Available only for Android and Web Platform.',
            ),
          ),
        ),
        sound: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sound for push notification. Available only for Android and iOS Platform.',
            ),
          ),
        ),
        color: v.optional(
          v.pipe(
            v.string(),
            v.description('Color for push notification. Available only for Android Platform.'),
          ),
        ),
        tag: v.optional(
          v.pipe(
            v.string(),
            v.description('Tag for push notification. Available only for Android Platform.'),
          ),
        ),
        badge: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Badge for push notification. Available only for iOS Platform.'),
          ),
        ),
        draft: v.optional(v.pipe(v.boolean(), v.description('Is message a draft'))),
        scheduledAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
            ),
          ),
        ),
        contentAvailable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
            ),
          ),
        ),
        critical: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
            ),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.picklist(['normal', 'high']),
            v.description(
              'Set the notification priority. "normal" will consider device state and may not deliver notifications immediately. "high" will always attempt to immediately deliver the notification.',
            ),
          ),
        ),
      }),
    )
    .output(MessageSchema),
  patchMessagingMessagesPushMessageId: oc
    .route({
      method: 'PATCH',
      path: '/messaging/messages/push/{messageId}',
      tags: ['messaging'],
      summary: 'Update push notification',
      description:
        'Update a push notification by its unique ID. This endpoint only works on messages that are in draft status. Messages that are already processing, sent, or failed cannot be updated.\n',
      successDescription: 'Message',
    })
    .input(
      v.object({
        messageId: v.string(),
        topics: v.optional(v.pipe(v.array(v.string()), v.description('List of Topic IDs.'))),
        users: v.optional(v.pipe(v.array(v.string()), v.description('List of User IDs.'))),
        targets: v.optional(v.pipe(v.array(v.string()), v.description('List of Targets IDs.'))),
        title: v.optional(v.pipe(v.string(), v.description('Title for push notification.'))),
        body: v.optional(v.pipe(v.string(), v.description('Body for push notification.'))),
        data: v.optional(
          v.pipe(v.object({}), v.description('Additional Data for push notification.')),
        ),
        action: v.optional(v.pipe(v.string(), v.description('Action for push notification.'))),
        image: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
            ),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Icon for push notification. Available only for Android and Web platforms.',
            ),
          ),
        ),
        sound: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sound for push notification. Available only for Android and iOS platforms.',
            ),
          ),
        ),
        color: v.optional(
          v.pipe(
            v.string(),
            v.description('Color for push notification. Available only for Android platforms.'),
          ),
        ),
        tag: v.optional(
          v.pipe(
            v.string(),
            v.description('Tag for push notification. Available only for Android platforms.'),
          ),
        ),
        badge: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Badge for push notification. Available only for iOS platforms.'),
          ),
        ),
        draft: v.optional(v.pipe(v.boolean(), v.description('Is message a draft'))),
        scheduledAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
            ),
          ),
        ),
        contentAvailable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
            ),
          ),
        ),
        critical: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
            ),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.picklist(['normal', 'high']),
            v.description(
              'Set the notification priority. "normal" will consider device battery state and may send notifications later. "high" will always attempt to immediately deliver the notification.',
            ),
          ),
        ),
      }),
    )
    .output(MessageSchema),
  postMessagingMessagesSms: oc
    .route({
      method: 'POST',
      path: '/messaging/messages/sms',
      tags: ['messaging'],
      summary: 'Create SMS',
      description: 'Create a new SMS message.',
      successStatus: 201,
      successDescription: 'Message',
    })
    .input(
      v.object({
        messageId: v.pipe(
          v.string(),
          v.description(
            "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        content: v.pipe(v.string(), v.description('SMS Content.')),
        topics: v.optional(v.pipe(v.array(v.string()), v.description('List of Topic IDs.'))),
        users: v.optional(v.pipe(v.array(v.string()), v.description('List of User IDs.'))),
        targets: v.optional(v.pipe(v.array(v.string()), v.description('List of Targets IDs.'))),
        draft: v.optional(v.pipe(v.boolean(), v.description('Is message a draft'))),
        scheduledAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
            ),
          ),
        ),
      }),
    )
    .output(MessageSchema),
  patchMessagingMessagesSmsMessageId: oc
    .route({
      method: 'PATCH',
      path: '/messaging/messages/sms/{messageId}',
      tags: ['messaging'],
      summary: 'Update SMS',
      description:
        'Update an SMS message by its unique ID. This endpoint only works on messages that are in draft status. Messages that are already processing, sent, or failed cannot be updated.\n',
      successDescription: 'Message',
    })
    .input(
      v.object({
        messageId: v.string(),
        topics: v.optional(v.pipe(v.array(v.string()), v.description('List of Topic IDs.'))),
        users: v.optional(v.pipe(v.array(v.string()), v.description('List of User IDs.'))),
        targets: v.optional(v.pipe(v.array(v.string()), v.description('List of Targets IDs.'))),
        content: v.optional(v.pipe(v.string(), v.description('Email Content.'))),
        draft: v.optional(v.pipe(v.boolean(), v.description('Is message a draft'))),
        scheduledAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
            ),
          ),
        ),
      }),
    )
    .output(MessageSchema),
  getMessagingMessagesMessageId: oc
    .route({
      method: 'GET',
      path: '/messaging/messages/{messageId}',
      tags: ['messaging'],
      summary: 'Get message',
      description: 'Get a message by its unique ID.\n',
      successDescription: 'Message',
    })
    .input(v.object({ messageId: v.string() }))
    .output(MessageSchema),
  deleteMessagingMessagesMessageId: oc
    .route({
      method: 'DELETE',
      path: '/messaging/messages/{messageId}',
      tags: ['messaging'],
      summary: 'Delete message',
      description:
        'Delete a message. If the message is not a draft or scheduled, but has been sent, this will not recall the message.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ messageId: v.string() })),
  getMessagingMessagesMessageIdLogs: oc
    .route({
      method: 'GET',
      path: '/messaging/messages/{messageId}/logs',
      tags: ['messaging'],
      summary: 'List message logs',
      description: 'Get the message activity logs listed by its unique ID.',
      successDescription: 'Logs List',
    })
    .input(
      v.object({
        messageId: v.string(),
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
      }),
    )
    .output(LogListSchema),
  getMessagingMessagesMessageIdTargets: oc
    .route({
      method: 'GET',
      path: '/messaging/messages/{messageId}/targets',
      tags: ['messaging'],
      summary: 'List message targets',
      description: 'Get a list of the targets associated with a message.',
      successDescription: 'Target list',
    })
    .input(
      v.object({
        messageId: v.string(),
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
      }),
    )
    .output(TargetListSchema),
  getMessagingProviders: oc
    .route({
      method: 'GET',
      path: '/messaging/providers',
      tags: ['messaging'],
      summary: 'List providers',
      description: 'Get a list of all providers from the current Appwrite project.',
      successDescription: 'Provider list',
    })
    .input(
      v.object({
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
        search: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(ProviderListSchema),
  postMessagingProvidersApns: oc
    .route({
      method: 'POST',
      path: '/messaging/providers/apns',
      tags: ['messaging'],
      summary: 'Create APNS provider',
      description: 'Create a new Apple Push Notification service provider.',
      successStatus: 201,
      successDescription: 'Provider',
    })
    .input(
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        authKey: v.optional(v.pipe(v.string(), v.description('APNS authentication key.'))),
        authKeyId: v.optional(v.pipe(v.string(), v.description('APNS authentication key ID.'))),
        teamId: v.optional(v.pipe(v.string(), v.description('APNS team ID.'))),
        bundleId: v.optional(v.pipe(v.string(), v.description('APNS bundle ID.'))),
        sandbox: v.optional(v.pipe(v.boolean(), v.description('Use APNS sandbox environment.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    )
    .output(ProviderSchema),
  patchMessagingProvidersApnsProviderId: oc
    .route({
      method: 'PATCH',
      path: '/messaging/providers/apns/{providerId}',
      tags: ['messaging'],
      summary: 'Update APNS provider',
      description: 'Update a Apple Push Notification service provider by its unique ID.',
      successDescription: 'Provider',
    })
    .input(
      v.object({
        providerId: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('Provider name.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
        authKey: v.optional(v.pipe(v.string(), v.description('APNS authentication key.'))),
        authKeyId: v.optional(v.pipe(v.string(), v.description('APNS authentication key ID.'))),
        teamId: v.optional(v.pipe(v.string(), v.description('APNS team ID.'))),
        bundleId: v.optional(v.pipe(v.string(), v.description('APNS bundle ID.'))),
        sandbox: v.optional(v.pipe(v.boolean(), v.description('Use APNS sandbox environment.'))),
      }),
    )
    .output(ProviderSchema),
  postMessagingProvidersFcm: oc
    .route({
      method: 'POST',
      path: '/messaging/providers/fcm',
      tags: ['messaging'],
      summary: 'Create FCM provider',
      description: 'Create a new Firebase Cloud Messaging provider.',
      successStatus: 201,
      successDescription: 'Provider',
    })
    .input(
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        serviceAccountJSON: v.optional(
          v.pipe(v.object({}), v.description('FCM service account JSON.')),
        ),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    )
    .output(ProviderSchema),
  patchMessagingProvidersFcmProviderId: oc
    .route({
      method: 'PATCH',
      path: '/messaging/providers/fcm/{providerId}',
      tags: ['messaging'],
      summary: 'Update FCM provider',
      description: 'Update a Firebase Cloud Messaging provider by its unique ID.',
      successDescription: 'Provider',
    })
    .input(
      v.object({
        providerId: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('Provider name.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
        serviceAccountJSON: v.optional(
          v.pipe(v.object({}), v.description('FCM service account JSON.')),
        ),
      }),
    )
    .output(ProviderSchema),
  postMessagingProvidersMailgun: oc
    .route({
      method: 'POST',
      path: '/messaging/providers/mailgun',
      tags: ['messaging'],
      summary: 'Create Mailgun provider',
      description: 'Create a new Mailgun provider.',
      successStatus: 201,
      successDescription: 'Provider',
    })
    .input(
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        apiKey: v.optional(v.pipe(v.string(), v.description('Mailgun API Key.'))),
        domain: v.optional(v.pipe(v.string(), v.description('Mailgun Domain.'))),
        isEuRegion: v.optional(v.pipe(v.boolean(), v.description('Set as EU region.'))),
        fromName: v.optional(v.pipe(v.string(), v.description('Sender Name.'))),
        fromEmail: v.optional(v.pipe(v.string(), v.description('Sender email address.'))),
        replyToName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name set in the reply to field for the mail. Default value is sender name. Reply to name must have reply to email as well.',
            ),
          ),
        ),
        replyToEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Email set in the reply to field for the mail. Default value is sender email. Reply to email must have reply to name as well.',
            ),
          ),
        ),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    )
    .output(ProviderSchema),
  patchMessagingProvidersMailgunProviderId: oc
    .route({
      method: 'PATCH',
      path: '/messaging/providers/mailgun/{providerId}',
      tags: ['messaging'],
      summary: 'Update Mailgun provider',
      description: 'Update a Mailgun provider by its unique ID.',
      successDescription: 'Provider',
    })
    .input(
      v.object({
        providerId: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('Provider name.'))),
        apiKey: v.optional(v.pipe(v.string(), v.description('Mailgun API Key.'))),
        domain: v.optional(v.pipe(v.string(), v.description('Mailgun Domain.'))),
        isEuRegion: v.optional(v.pipe(v.boolean(), v.description('Set as EU region.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
        fromName: v.optional(v.pipe(v.string(), v.description('Sender Name.'))),
        fromEmail: v.optional(v.pipe(v.string(), v.description('Sender email address.'))),
        replyToName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name set in the reply to field for the mail. Default value is sender name.',
            ),
          ),
        ),
        replyToEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Email set in the reply to field for the mail. Default value is sender email.',
            ),
          ),
        ),
      }),
    )
    .output(ProviderSchema),
  postMessagingProvidersMsg91: oc
    .route({
      method: 'POST',
      path: '/messaging/providers/msg91',
      tags: ['messaging'],
      summary: 'Create Msg91 provider',
      description: 'Create a new MSG91 provider.',
      successStatus: 201,
      successDescription: 'Provider',
    })
    .input(
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        templateId: v.optional(v.pipe(v.string(), v.description('Msg91 template ID'))),
        senderId: v.optional(v.pipe(v.string(), v.description('Msg91 sender ID.'))),
        authKey: v.optional(v.pipe(v.string(), v.description('Msg91 auth key.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    )
    .output(ProviderSchema),
  patchMessagingProvidersMsg91ProviderId: oc
    .route({
      method: 'PATCH',
      path: '/messaging/providers/msg91/{providerId}',
      tags: ['messaging'],
      summary: 'Update Msg91 provider',
      description: 'Update a MSG91 provider by its unique ID.',
      successDescription: 'Provider',
    })
    .input(
      v.object({
        providerId: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('Provider name.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
        templateId: v.optional(v.pipe(v.string(), v.description('Msg91 template ID.'))),
        senderId: v.optional(v.pipe(v.string(), v.description('Msg91 sender ID.'))),
        authKey: v.optional(v.pipe(v.string(), v.description('Msg91 auth key.'))),
      }),
    )
    .output(ProviderSchema),
  postMessagingProvidersSendgrid: oc
    .route({
      method: 'POST',
      path: '/messaging/providers/sendgrid',
      tags: ['messaging'],
      summary: 'Create Sendgrid provider',
      description: 'Create a new Sendgrid provider.',
      successStatus: 201,
      successDescription: 'Provider',
    })
    .input(
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        apiKey: v.optional(v.pipe(v.string(), v.description('Sendgrid API key.'))),
        fromName: v.optional(v.pipe(v.string(), v.description('Sender Name.'))),
        fromEmail: v.optional(v.pipe(v.string(), v.description('Sender email address.'))),
        replyToName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name set in the reply to field for the mail. Default value is sender name.',
            ),
          ),
        ),
        replyToEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Email set in the reply to field for the mail. Default value is sender email.',
            ),
          ),
        ),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    )
    .output(ProviderSchema),
  patchMessagingProvidersSendgridProviderId: oc
    .route({
      method: 'PATCH',
      path: '/messaging/providers/sendgrid/{providerId}',
      tags: ['messaging'],
      summary: 'Update Sendgrid provider',
      description: 'Update a Sendgrid provider by its unique ID.',
      successDescription: 'Provider',
    })
    .input(
      v.object({
        providerId: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('Provider name.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
        apiKey: v.optional(v.pipe(v.string(), v.description('Sendgrid API key.'))),
        fromName: v.optional(v.pipe(v.string(), v.description('Sender Name.'))),
        fromEmail: v.optional(v.pipe(v.string(), v.description('Sender email address.'))),
        replyToName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name set in the Reply To field for the mail. Default value is Sender Name.',
            ),
          ),
        ),
        replyToEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Email set in the Reply To field for the mail. Default value is Sender Email.',
            ),
          ),
        ),
      }),
    )
    .output(ProviderSchema),
  postMessagingProvidersSmtp: oc
    .route({
      method: 'POST',
      path: '/messaging/providers/smtp',
      tags: ['messaging'],
      summary: 'Create SMTP provider',
      description: 'Create a new SMTP provider.',
      successStatus: 201,
      successDescription: 'Provider',
    })
    .input(
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        host: v.pipe(
          v.string(),
          v.description(
            'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
          ),
        ),
        port: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('The default SMTP server port.')),
        ),
        username: v.optional(v.pipe(v.string(), v.description('Authentication username.'))),
        password: v.optional(v.pipe(v.string(), v.description('Authentication password.'))),
        encryption: v.optional(
          v.pipe(
            v.picklist(['none', 'ssl', 'tls']),
            v.description("Encryption type. Can be omitted, 'ssl', or 'tls'"),
          ),
        ),
        autoTLS: v.optional(v.pipe(v.boolean(), v.description('Enable SMTP AutoTLS feature.'))),
        mailer: v.optional(
          v.pipe(v.string(), v.description('The value to use for the X-Mailer header.')),
        ),
        fromName: v.optional(v.pipe(v.string(), v.description('Sender Name.'))),
        fromEmail: v.optional(v.pipe(v.string(), v.description('Sender email address.'))),
        replyToName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name set in the reply to field for the mail. Default value is sender name.',
            ),
          ),
        ),
        replyToEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Email set in the reply to field for the mail. Default value is sender email.',
            ),
          ),
        ),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    )
    .output(ProviderSchema),
  patchMessagingProvidersSmtpProviderId: oc
    .route({
      method: 'PATCH',
      path: '/messaging/providers/smtp/{providerId}',
      tags: ['messaging'],
      summary: 'Update SMTP provider',
      description: 'Update a SMTP provider by its unique ID.',
      successDescription: 'Provider',
    })
    .input(
      v.object({
        providerId: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('Provider name.'))),
        host: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
            ),
          ),
        ),
        port: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('SMTP port.'))),
        username: v.optional(v.pipe(v.string(), v.description('Authentication username.'))),
        password: v.optional(v.pipe(v.string(), v.description('Authentication password.'))),
        encryption: v.optional(
          v.pipe(
            v.picklist(['none', 'ssl', 'tls']),
            v.description("Encryption type. Can be 'ssl' or 'tls'"),
          ),
        ),
        autoTLS: v.optional(v.pipe(v.boolean(), v.description('Enable SMTP AutoTLS feature.'))),
        mailer: v.optional(
          v.pipe(v.string(), v.description('The value to use for the X-Mailer header.')),
        ),
        fromName: v.optional(v.pipe(v.string(), v.description('Sender Name.'))),
        fromEmail: v.optional(v.pipe(v.string(), v.description('Sender email address.'))),
        replyToName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name set in the Reply To field for the mail. Default value is Sender Name.',
            ),
          ),
        ),
        replyToEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Email set in the Reply To field for the mail. Default value is Sender Email.',
            ),
          ),
        ),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    )
    .output(ProviderSchema),
  postMessagingProvidersTelesign: oc
    .route({
      method: 'POST',
      path: '/messaging/providers/telesign',
      tags: ['messaging'],
      summary: 'Create Telesign provider',
      description: 'Create a new Telesign provider.',
      successStatus: 201,
      successDescription: 'Provider',
    })
    .input(
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
            ),
          ),
        ),
        customerId: v.optional(v.pipe(v.string(), v.description('Telesign customer ID.'))),
        apiKey: v.optional(v.pipe(v.string(), v.description('Telesign API key.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    )
    .output(ProviderSchema),
  patchMessagingProvidersTelesignProviderId: oc
    .route({
      method: 'PATCH',
      path: '/messaging/providers/telesign/{providerId}',
      tags: ['messaging'],
      summary: 'Update Telesign provider',
      description: 'Update a Telesign provider by its unique ID.',
      successDescription: 'Provider',
    })
    .input(
      v.object({
        providerId: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('Provider name.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
        customerId: v.optional(v.pipe(v.string(), v.description('Telesign customer ID.'))),
        apiKey: v.optional(v.pipe(v.string(), v.description('Telesign API key.'))),
        from: v.optional(v.pipe(v.string(), v.description('Sender number.'))),
      }),
    )
    .output(ProviderSchema),
  postMessagingProvidersTextmagic: oc
    .route({
      method: 'POST',
      path: '/messaging/providers/textmagic',
      tags: ['messaging'],
      summary: 'Create Textmagic provider',
      description: 'Create a new Textmagic provider.',
      successStatus: 201,
      successDescription: 'Provider',
    })
    .input(
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
            ),
          ),
        ),
        username: v.optional(v.pipe(v.string(), v.description('Textmagic username.'))),
        apiKey: v.optional(v.pipe(v.string(), v.description('Textmagic apiKey.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    )
    .output(ProviderSchema),
  patchMessagingProvidersTextmagicProviderId: oc
    .route({
      method: 'PATCH',
      path: '/messaging/providers/textmagic/{providerId}',
      tags: ['messaging'],
      summary: 'Update Textmagic provider',
      description: 'Update a Textmagic provider by its unique ID.',
      successDescription: 'Provider',
    })
    .input(
      v.object({
        providerId: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('Provider name.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
        username: v.optional(v.pipe(v.string(), v.description('Textmagic username.'))),
        apiKey: v.optional(v.pipe(v.string(), v.description('Textmagic apiKey.'))),
        from: v.optional(v.pipe(v.string(), v.description('Sender number.'))),
      }),
    )
    .output(ProviderSchema),
  postMessagingProvidersTwilio: oc
    .route({
      method: 'POST',
      path: '/messaging/providers/twilio',
      tags: ['messaging'],
      summary: 'Create Twilio provider',
      description: 'Create a new Twilio provider.',
      successStatus: 201,
      successDescription: 'Provider',
    })
    .input(
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
            ),
          ),
        ),
        accountSid: v.optional(v.pipe(v.string(), v.description('Twilio account secret ID.'))),
        authToken: v.optional(v.pipe(v.string(), v.description('Twilio authentication token.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    )
    .output(ProviderSchema),
  patchMessagingProvidersTwilioProviderId: oc
    .route({
      method: 'PATCH',
      path: '/messaging/providers/twilio/{providerId}',
      tags: ['messaging'],
      summary: 'Update Twilio provider',
      description: 'Update a Twilio provider by its unique ID.',
      successDescription: 'Provider',
    })
    .input(
      v.object({
        providerId: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('Provider name.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
        accountSid: v.optional(v.pipe(v.string(), v.description('Twilio account secret ID.'))),
        authToken: v.optional(v.pipe(v.string(), v.description('Twilio authentication token.'))),
        from: v.optional(v.pipe(v.string(), v.description('Sender number.'))),
      }),
    )
    .output(ProviderSchema),
  postMessagingProvidersVonage: oc
    .route({
      method: 'POST',
      path: '/messaging/providers/vonage',
      tags: ['messaging'],
      summary: 'Create Vonage provider',
      description: 'Create a new Vonage provider.',
      successStatus: 201,
      successDescription: 'Provider',
    })
    .input(
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
            ),
          ),
        ),
        apiKey: v.optional(v.pipe(v.string(), v.description('Vonage API key.'))),
        apiSecret: v.optional(v.pipe(v.string(), v.description('Vonage API secret.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    )
    .output(ProviderSchema),
  patchMessagingProvidersVonageProviderId: oc
    .route({
      method: 'PATCH',
      path: '/messaging/providers/vonage/{providerId}',
      tags: ['messaging'],
      summary: 'Update Vonage provider',
      description: 'Update a Vonage provider by its unique ID.',
      successDescription: 'Provider',
    })
    .input(
      v.object({
        providerId: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('Provider name.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
        apiKey: v.optional(v.pipe(v.string(), v.description('Vonage API key.'))),
        apiSecret: v.optional(v.pipe(v.string(), v.description('Vonage API secret.'))),
        from: v.optional(v.pipe(v.string(), v.description('Sender number.'))),
      }),
    )
    .output(ProviderSchema),
  getMessagingProvidersProviderId: oc
    .route({
      method: 'GET',
      path: '/messaging/providers/{providerId}',
      tags: ['messaging'],
      summary: 'Get provider',
      description: 'Get a provider by its unique ID.\n',
      successDescription: 'Provider',
    })
    .input(v.object({ providerId: v.string() }))
    .output(ProviderSchema),
  deleteMessagingProvidersProviderId: oc
    .route({
      method: 'DELETE',
      path: '/messaging/providers/{providerId}',
      tags: ['messaging'],
      summary: 'Delete provider',
      description: 'Delete a provider by its unique ID.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ providerId: v.string() })),
  getMessagingProvidersProviderIdLogs: oc
    .route({
      method: 'GET',
      path: '/messaging/providers/{providerId}/logs',
      tags: ['messaging'],
      summary: 'List provider logs',
      description: 'Get the provider activity logs listed by its unique ID.',
      successDescription: 'Logs List',
    })
    .input(
      v.object({
        providerId: v.string(),
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
      }),
    )
    .output(LogListSchema),
  getMessagingSubscribersSubscriberIdLogs: oc
    .route({
      method: 'GET',
      path: '/messaging/subscribers/{subscriberId}/logs',
      tags: ['messaging'],
      summary: 'List subscriber logs',
      description: 'Get the subscriber activity logs listed by its unique ID.',
      successDescription: 'Logs List',
    })
    .input(
      v.object({
        subscriberId: v.string(),
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
      }),
    )
    .output(LogListSchema),
  getMessagingTopics: oc
    .route({
      method: 'GET',
      path: '/messaging/topics',
      tags: ['messaging'],
      summary: 'List topics',
      description: 'Get a list of all topics from the current Appwrite project.',
      successDescription: 'Topic list',
    })
    .input(
      v.object({
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
        search: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(TopicListSchema),
  postMessagingTopics: oc
    .route({
      method: 'POST',
      path: '/messaging/topics',
      tags: ['messaging'],
      summary: 'Create topic',
      description: 'Create a new topic.',
      successStatus: 201,
      successDescription: 'Topic',
    })
    .input(
      v.object({
        topicId: v.pipe(
          v.string(),
          v.description('Topic ID. Choose a custom Topic ID or a new Topic ID.'),
        ),
        name: v.pipe(v.string(), v.description('Topic Name.')),
        subscribe: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
            ),
          ),
        ),
      }),
    )
    .output(TopicSchema),
  getMessagingTopicsTopicId: oc
    .route({
      method: 'GET',
      path: '/messaging/topics/{topicId}',
      tags: ['messaging'],
      summary: 'Get topic',
      description: 'Get a topic by its unique ID.\n',
      successDescription: 'Topic',
    })
    .input(v.object({ topicId: v.string() }))
    .output(TopicSchema),
  deleteMessagingTopicsTopicId: oc
    .route({
      method: 'DELETE',
      path: '/messaging/topics/{topicId}',
      tags: ['messaging'],
      summary: 'Delete topic',
      description: 'Delete a topic by its unique ID.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ topicId: v.string() })),
  patchMessagingTopicsTopicId: oc
    .route({
      method: 'PATCH',
      path: '/messaging/topics/{topicId}',
      tags: ['messaging'],
      summary: 'Update topic',
      description: 'Update a topic by its unique ID.\n',
      successDescription: 'Topic',
    })
    .input(
      v.object({
        topicId: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('Topic Name.'))),
        subscribe: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
            ),
          ),
        ),
      }),
    )
    .output(TopicSchema),
  getMessagingTopicsTopicIdLogs: oc
    .route({
      method: 'GET',
      path: '/messaging/topics/{topicId}/logs',
      tags: ['messaging'],
      summary: 'List topic logs',
      description: 'Get the topic activity logs listed by its unique ID.',
      successDescription: 'Logs List',
    })
    .input(
      v.object({
        topicId: v.string(),
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
      }),
    )
    .output(LogListSchema),
  getMessagingTopicsTopicIdSubscribers: oc
    .route({
      method: 'GET',
      path: '/messaging/topics/{topicId}/subscribers',
      tags: ['messaging'],
      summary: 'List subscribers',
      description: 'Get a list of all subscribers from the current Appwrite project.',
      successDescription: 'Subscriber list',
    })
    .input(
      v.object({
        topicId: v.string(),
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
        search: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(SubscriberListSchema),
  postMessagingTopicsTopicIdSubscribers: oc
    .route({
      method: 'POST',
      path: '/messaging/topics/{topicId}/subscribers',
      tags: ['messaging'],
      summary: 'Create subscriber',
      description: 'Create a new subscriber.',
      successStatus: 201,
      successDescription: 'Subscriber',
    })
    .input(
      v.object({
        topicId: v.string(),
        subscriberId: v.pipe(
          v.string(),
          v.description('Subscriber ID. Choose a custom Subscriber ID or a new Subscriber ID.'),
        ),
        targetId: v.pipe(
          v.string(),
          v.description('Target ID. The target ID to link to the specified Topic ID.'),
        ),
      }),
    )
    .output(SubscriberSchema),
  getMessagingTopicsTopicIdSubscribersSubscriberId: oc
    .route({
      method: 'GET',
      path: '/messaging/topics/{topicId}/subscribers/{subscriberId}',
      tags: ['messaging'],
      summary: 'Get subscriber',
      description: 'Get a subscriber by its unique ID.\n',
      successDescription: 'Subscriber',
    })
    .input(v.object({ topicId: v.string(), subscriberId: v.string() }))
    .output(SubscriberSchema),
  deleteMessagingTopicsTopicIdSubscribersSubscriberId: oc
    .route({
      method: 'DELETE',
      path: '/messaging/topics/{topicId}/subscribers/{subscriberId}',
      tags: ['messaging'],
      summary: 'Delete subscriber',
      description: 'Delete a subscriber by its unique ID.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ topicId: v.string(), subscriberId: v.string() })),
  getSites: oc
    .route({
      method: 'GET',
      path: '/sites',
      tags: ['sites'],
      summary: 'List sites',
      description:
        "Get a list of all the project's sites. You can use the query params to filter your results.",
      successDescription: 'Sites List',
    })
    .input(
      v.object({ queries: v.optional(v.string()), search: v.optional(v.optional(v.string(), '')) }),
    )
    .output(SiteListSchema),
  postSites: oc
    .route({
      method: 'POST',
      path: '/sites',
      tags: ['sites'],
      summary: 'Create site',
      description: 'Create a new site.',
      successStatus: 201,
      successDescription: 'Site',
    })
    .input(
      v.object({
        siteId: v.pipe(
          v.string(),
          v.description(
            "Site ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Site name. Max length: 128 chars.')),
        framework: v.pipe(
          v.picklist([
            'analog',
            'angular',
            'nextjs',
            'react',
            'nuxt',
            'vue',
            'sveltekit',
            'astro',
            'remix',
            'lynx',
            'flutter',
            'react-native',
            'vite',
            'other',
          ]),
          v.description('Sites framework.'),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.",
            ),
          ),
        ),
        logging: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
            ),
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum request time in seconds.'),
          ),
        ),
        installCommand: v.optional(v.pipe(v.string(), v.description('Install Command.'))),
        buildCommand: v.optional(v.pipe(v.string(), v.description('Build Command.'))),
        outputDirectory: v.optional(
          v.pipe(v.string(), v.description('Output Directory for site.')),
        ),
        buildRuntime: v.pipe(
          v.picklist([
            'node-14.5',
            'node-16.0',
            'node-18.0',
            'node-19.0',
            'node-20.0',
            'node-21.0',
            'node-22',
            'php-8.0',
            'php-8.1',
            'php-8.2',
            'php-8.3',
            'ruby-3.0',
            'ruby-3.1',
            'ruby-3.2',
            'ruby-3.3',
            'python-3.8',
            'python-3.9',
            'python-3.10',
            'python-3.11',
            'python-3.12',
            'python-ml-3.11',
            'python-ml-3.12',
            'deno-1.21',
            'deno-1.24',
            'deno-1.35',
            'deno-1.40',
            'deno-1.46',
            'deno-2.0',
            'dart-2.15',
            'dart-2.16',
            'dart-2.17',
            'dart-2.18',
            'dart-2.19',
            'dart-3.0',
            'dart-3.1',
            'dart-3.3',
            'dart-3.5',
            'dart-3.8',
            'dotnet-6.0',
            'dotnet-7.0',
            'dotnet-8.0',
            'java-8.0',
            'java-11.0',
            'java-17.0',
            'java-18.0',
            'java-21.0',
            'java-22',
            'swift-5.5',
            'swift-5.8',
            'swift-5.9',
            'swift-5.10',
            'kotlin-1.6',
            'kotlin-1.8',
            'kotlin-1.9',
            'kotlin-2.0',
            'cpp-17',
            'cpp-20',
            'bun-1.0',
            'bun-1.1',
            'go-1.23',
            'static-1',
            'flutter-3.24',
            'flutter-3.27',
            'flutter-3.29',
            'flutter-3.32',
          ]),
          v.description('Runtime to use during build step.'),
        ),
        adapter: v.optional(
          v.pipe(
            v.picklist(['static', 'ssr']),
            v.description(
              'Framework adapter defining rendering strategy. Allowed values are: static, ssr',
            ),
          ),
        ),
        installationId: v.optional(
          v.pipe(
            v.string(),
            v.description('Appwrite Installation ID for VCS (Version Control System) deployment.'),
          ),
        ),
        fallbackFile: v.optional(
          v.pipe(v.string(), v.description('Fallback file for single page application sites.')),
        ),
        providerRepositoryId: v.optional(
          v.pipe(v.string(), v.description('Repository ID of the repo linked to the site.')),
        ),
        providerBranch: v.optional(
          v.pipe(v.string(), v.description('Production branch for the repo linked to the site.')),
        ),
        providerSilentMode: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.',
            ),
          ),
        ),
        providerRootDirectory: v.optional(
          v.pipe(v.string(), v.description('Path to site code in the linked repo.')),
        ),
        specification: v.optional(
          v.pipe(v.string(), v.description('Framework specification for the site and builds.')),
        ),
      }),
    )
    .output(SiteSchema),
  getSitesFrameworks: oc
    .route({
      method: 'GET',
      path: '/sites/frameworks',
      tags: ['sites'],
      summary: 'List frameworks',
      description:
        'Get a list of all frameworks that are currently available on the server instance.',
      successDescription: 'Frameworks List',
    })
    .output(FrameworkListSchema),
  getSitesSpecifications: oc
    .route({
      method: 'GET',
      path: '/sites/specifications',
      tags: ['sites'],
      summary: 'List specifications',
      description: 'List allowed site specifications for this instance.',
      successDescription: 'Specifications List',
    })
    .output(SpecificationListSchema),
  getSitesSiteId: oc
    .route({
      method: 'GET',
      path: '/sites/{siteId}',
      tags: ['sites'],
      summary: 'Get site',
      description: 'Get a site by its unique ID.',
      successDescription: 'Site',
    })
    .input(v.object({ siteId: v.string() }))
    .output(SiteSchema),
  putSitesSiteId: oc
    .route({
      method: 'PUT',
      path: '/sites/{siteId}',
      tags: ['sites'],
      summary: 'Update site',
      description: 'Update site by its unique ID.',
      successDescription: 'Site',
    })
    .input(
      v.object({
        siteId: v.string(),
        name: v.pipe(v.string(), v.description('Site name. Max length: 128 chars.')),
        framework: v.pipe(
          v.picklist([
            'analog',
            'angular',
            'nextjs',
            'react',
            'nuxt',
            'vue',
            'sveltekit',
            'astro',
            'remix',
            'lynx',
            'flutter',
            'react-native',
            'vite',
            'other',
          ]),
          v.description('Sites framework.'),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.",
            ),
          ),
        ),
        logging: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
            ),
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum request time in seconds.'),
          ),
        ),
        installCommand: v.optional(v.pipe(v.string(), v.description('Install Command.'))),
        buildCommand: v.optional(v.pipe(v.string(), v.description('Build Command.'))),
        outputDirectory: v.optional(
          v.pipe(v.string(), v.description('Output Directory for site.')),
        ),
        buildRuntime: v.optional(
          v.pipe(
            v.picklist([
              'node-14.5',
              'node-16.0',
              'node-18.0',
              'node-19.0',
              'node-20.0',
              'node-21.0',
              'node-22',
              'php-8.0',
              'php-8.1',
              'php-8.2',
              'php-8.3',
              'ruby-3.0',
              'ruby-3.1',
              'ruby-3.2',
              'ruby-3.3',
              'python-3.8',
              'python-3.9',
              'python-3.10',
              'python-3.11',
              'python-3.12',
              'python-ml-3.11',
              'python-ml-3.12',
              'deno-1.21',
              'deno-1.24',
              'deno-1.35',
              'deno-1.40',
              'deno-1.46',
              'deno-2.0',
              'dart-2.15',
              'dart-2.16',
              'dart-2.17',
              'dart-2.18',
              'dart-2.19',
              'dart-3.0',
              'dart-3.1',
              'dart-3.3',
              'dart-3.5',
              'dart-3.8',
              'dotnet-6.0',
              'dotnet-7.0',
              'dotnet-8.0',
              'java-8.0',
              'java-11.0',
              'java-17.0',
              'java-18.0',
              'java-21.0',
              'java-22',
              'swift-5.5',
              'swift-5.8',
              'swift-5.9',
              'swift-5.10',
              'kotlin-1.6',
              'kotlin-1.8',
              'kotlin-1.9',
              'kotlin-2.0',
              'cpp-17',
              'cpp-20',
              'bun-1.0',
              'bun-1.1',
              'go-1.23',
              'static-1',
              'flutter-3.24',
              'flutter-3.27',
              'flutter-3.29',
              'flutter-3.32',
            ]),
            v.description('Runtime to use during build step.'),
          ),
        ),
        adapter: v.optional(
          v.pipe(
            v.picklist(['static', 'ssr']),
            v.description(
              'Framework adapter defining rendering strategy. Allowed values are: static, ssr',
            ),
          ),
        ),
        fallbackFile: v.optional(
          v.pipe(v.string(), v.description('Fallback file for single page application sites.')),
        ),
        installationId: v.optional(
          v.pipe(
            v.string(),
            v.description('Appwrite Installation ID for VCS (Version Control System) deployment.'),
          ),
        ),
        providerRepositoryId: v.optional(
          v.pipe(v.string(), v.description('Repository ID of the repo linked to the site.')),
        ),
        providerBranch: v.optional(
          v.pipe(v.string(), v.description('Production branch for the repo linked to the site.')),
        ),
        providerSilentMode: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.',
            ),
          ),
        ),
        providerRootDirectory: v.optional(
          v.pipe(v.string(), v.description('Path to site code in the linked repo.')),
        ),
        specification: v.optional(
          v.pipe(v.string(), v.description('Framework specification for the site and builds.')),
        ),
      }),
    )
    .output(SiteSchema),
  deleteSitesSiteId: oc
    .route({
      method: 'DELETE',
      path: '/sites/{siteId}',
      tags: ['sites'],
      summary: 'Delete site',
      description: 'Delete a site by its unique ID.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ siteId: v.string() })),
  patchSitesSiteIdDeployment: oc
    .route({
      method: 'PATCH',
      path: '/sites/{siteId}/deployment',
      tags: ['sites'],
      summary: "Update site's deployment",
      description:
        'Update the site active deployment. Use this endpoint to switch the code deployment that should be used when visitor opens your site.',
      successDescription: 'Site',
    })
    .input(
      v.object({
        siteId: v.string(),
        deploymentId: v.pipe(v.string(), v.description('Deployment ID.')),
      }),
    )
    .output(SiteSchema),
  getSitesSiteIdDeployments: oc
    .route({
      method: 'GET',
      path: '/sites/{siteId}/deployments',
      tags: ['sites'],
      summary: 'List deployments',
      description:
        "Get a list of all the site's code deployments. You can use the query params to filter your results.",
      successDescription: 'Deployments List',
    })
    .input(
      v.object({
        siteId: v.string(),
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
        search: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(DeploymentListSchema),
  postSitesSiteIdDeployments: oc
    .route({
      method: 'POST',
      path: '/sites/{siteId}/deployments',
      tags: ['sites'],
      summary: 'Create deployment',
      description:
        "Create a new site code deployment. Use this endpoint to upload a new version of your site code. To activate your newly uploaded code, you'll need to update the function's deployment to use your new deployment ID.",
      successStatus: 202,
      successDescription: 'Deployment',
    })
    .input(v.object({ siteId: v.string() }))
    .output(DeploymentSchema),
  postSitesSiteIdDeploymentsDuplicate: oc
    .route({
      method: 'POST',
      path: '/sites/{siteId}/deployments/duplicate',
      tags: ['sites'],
      summary: 'Create duplicate deployment',
      description:
        "Create a new build for an existing site deployment. This endpoint allows you to rebuild a deployment with the updated site configuration, including its commands and output directory if they have been modified. The build process will be queued and executed asynchronously. The original deployment's code will be preserved and used for the new build.",
      successStatus: 202,
      successDescription: 'Deployment',
    })
    .input(
      v.object({
        siteId: v.string(),
        deploymentId: v.pipe(v.string(), v.description('Deployment ID.')),
      }),
    )
    .output(DeploymentSchema),
  postSitesSiteIdDeploymentsTemplate: oc
    .route({
      method: 'POST',
      path: '/sites/{siteId}/deployments/template',
      tags: ['sites'],
      summary: 'Create template deployment',
      description:
        'Create a deployment based on a template.\n\nUse this endpoint with combination of [listTemplates](https://appwrite.io/docs/server/sites#listTemplates) to find the template details.',
      successStatus: 202,
      successDescription: 'Deployment',
    })
    .input(
      v.object({
        siteId: v.string(),
        repository: v.pipe(v.string(), v.description('Repository name of the template.')),
        owner: v.pipe(v.string(), v.description('The name of the owner of the template.')),
        rootDirectory: v.pipe(v.string(), v.description('Path to site code in the template repo.')),
        version: v.pipe(
          v.string(),
          v.description('Version (tag) for the repo linked to the site template.'),
        ),
        activate: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Automatically activate the deployment when it is finished building.'),
          ),
        ),
      }),
    )
    .output(DeploymentSchema),
  postSitesSiteIdDeploymentsVcs: oc
    .route({
      method: 'POST',
      path: '/sites/{siteId}/deployments/vcs',
      tags: ['sites'],
      summary: 'Create VCS deployment',
      description:
        'Create a deployment when a site is connected to VCS.\n\nThis endpoint lets you create deployment from a branch, commit, or a tag.',
      successStatus: 202,
      successDescription: 'Deployment',
    })
    .input(
      v.object({
        siteId: v.string(),
        type: v.pipe(
          v.picklist(['branch', 'commit', 'tag']),
          v.description('Type of reference passed. Allowed values are: branch, commit'),
        ),
        reference: v.pipe(
          v.string(),
          v.description(
            'VCS reference to create deployment from. Depending on type this can be: branch name, commit hash',
          ),
        ),
        activate: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Automatically activate the deployment when it is finished building.'),
          ),
        ),
      }),
    )
    .output(DeploymentSchema),
  getSitesSiteIdDeploymentsDeploymentId: oc
    .route({
      method: 'GET',
      path: '/sites/{siteId}/deployments/{deploymentId}',
      tags: ['sites'],
      summary: 'Get deployment',
      description: 'Get a site deployment by its unique ID.',
      successDescription: 'Deployment',
    })
    .input(v.object({ siteId: v.string(), deploymentId: v.string() }))
    .output(DeploymentSchema),
  deleteSitesSiteIdDeploymentsDeploymentId: oc
    .route({
      method: 'DELETE',
      path: '/sites/{siteId}/deployments/{deploymentId}',
      tags: ['sites'],
      summary: 'Delete deployment',
      description: 'Delete a site deployment by its unique ID.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ siteId: v.string(), deploymentId: v.string() })),
  getSitesSiteIdDeploymentsDeploymentIdDownload: oc
    .route({
      method: 'GET',
      path: '/sites/{siteId}/deployments/{deploymentId}/download',
      tags: ['sites'],
      summary: 'Get deployment download',
      description:
        "Get a site deployment content by its unique ID. The endpoint response return with a 'Content-Disposition: attachment' header that tells the browser to start downloading the file to user downloads directory.",
      successDescription: 'File',
    })
    .input(
      v.object({
        siteId: v.string(),
        deploymentId: v.string(),
        type: v.optional(v.optional(v.picklist(['source', 'output']), 'source')),
      }),
    ),
  patchSitesSiteIdDeploymentsDeploymentIdStatus: oc
    .route({
      method: 'PATCH',
      path: '/sites/{siteId}/deployments/{deploymentId}/status',
      tags: ['sites'],
      summary: 'Update deployment status',
      description:
        "Cancel an ongoing site deployment build. If the build is already in progress, it will be stopped and marked as canceled. If the build hasn't started yet, it will be marked as canceled without executing. You cannot cancel builds that have already completed (status 'ready') or failed. The response includes the final build status and details.",
      successDescription: 'Deployment',
    })
    .input(v.object({ siteId: v.string(), deploymentId: v.string() }))
    .output(DeploymentSchema),
  getSitesSiteIdLogs: oc
    .route({
      method: 'GET',
      path: '/sites/{siteId}/logs',
      tags: ['sites'],
      summary: 'List logs',
      description:
        'Get a list of all site logs. You can use the query params to filter your results.',
      successDescription: 'Executions List',
    })
    .input(v.object({ siteId: v.string(), queries: v.optional(v.string()) }))
    .output(ExecutionListSchema),
  getSitesSiteIdLogsLogId: oc
    .route({
      method: 'GET',
      path: '/sites/{siteId}/logs/{logId}',
      tags: ['sites'],
      summary: 'Get log',
      description: 'Get a site request log by its unique ID.',
      successDescription: 'Execution',
    })
    .input(v.object({ siteId: v.string(), logId: v.string() }))
    .output(ExecutionSchema),
  deleteSitesSiteIdLogsLogId: oc
    .route({
      method: 'DELETE',
      path: '/sites/{siteId}/logs/{logId}',
      tags: ['sites'],
      summary: 'Delete log',
      description: 'Delete a site log by its unique ID.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ siteId: v.string(), logId: v.string() })),
  getSitesSiteIdVariables: oc
    .route({
      method: 'GET',
      path: '/sites/{siteId}/variables',
      tags: ['sites'],
      summary: 'List variables',
      description: 'Get a list of all variables of a specific site.',
      successDescription: 'Variables List',
    })
    .input(v.object({ siteId: v.string() }))
    .output(VariableListSchema),
  postSitesSiteIdVariables: oc
    .route({
      method: 'POST',
      path: '/sites/{siteId}/variables',
      tags: ['sites'],
      summary: 'Create variable',
      description:
        'Create a new site variable. These variables can be accessed during build and runtime (server-side rendering) as environment variables.',
      successStatus: 201,
      successDescription: 'Variable',
    })
    .input(
      v.object({
        siteId: v.string(),
        key: v.pipe(v.string(), v.description('Variable key. Max length: 255 chars.')),
        value: v.pipe(v.string(), v.description('Variable value. Max length: 8192 chars.')),
        secret: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Secret variables can be updated or deleted, but only sites can read them during build and runtime.',
            ),
          ),
        ),
      }),
    )
    .output(VariableSchema),
  getSitesSiteIdVariablesVariableId: oc
    .route({
      method: 'GET',
      path: '/sites/{siteId}/variables/{variableId}',
      tags: ['sites'],
      summary: 'Get variable',
      description: 'Get a variable by its unique ID.',
      successDescription: 'Variable',
    })
    .input(v.object({ siteId: v.string(), variableId: v.string() }))
    .output(VariableSchema),
  putSitesSiteIdVariablesVariableId: oc
    .route({
      method: 'PUT',
      path: '/sites/{siteId}/variables/{variableId}',
      tags: ['sites'],
      summary: 'Update variable',
      description: 'Update variable by its unique ID.',
      successDescription: 'Variable',
    })
    .input(
      v.object({
        siteId: v.string(),
        variableId: v.string(),
        key: v.pipe(v.string(), v.description('Variable key. Max length: 255 chars.')),
        value: v.optional(
          v.pipe(v.string(), v.description('Variable value. Max length: 8192 chars.')),
        ),
        secret: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Secret variables can be updated or deleted, but only sites can read them during build and runtime.',
            ),
          ),
        ),
      }),
    )
    .output(VariableSchema),
  deleteSitesSiteIdVariablesVariableId: oc
    .route({
      method: 'DELETE',
      path: '/sites/{siteId}/variables/{variableId}',
      tags: ['sites'],
      summary: 'Delete variable',
      description: 'Delete a variable by its unique ID.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ siteId: v.string(), variableId: v.string() })),
  getStorageBuckets: oc
    .route({
      method: 'GET',
      path: '/storage/buckets',
      tags: ['storage'],
      summary: 'List buckets',
      description:
        'Get a list of all the storage buckets. You can use the query params to filter your results.',
      successDescription: 'Buckets List',
    })
    .input(
      v.object({
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
        search: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(BucketListSchema),
  postStorageBuckets: oc
    .route({
      method: 'POST',
      path: '/storage/buckets',
      tags: ['storage'],
      summary: 'Create bucket',
      description: 'Create a new storage bucket.',
      successStatus: 201,
      successDescription: 'Bucket',
    })
    .input(
      v.object({
        bucketId: v.pipe(
          v.string(),
          v.description(
            "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Bucket name')),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of permission strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
        fileSecurity: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
            ),
          ),
        ),
        maximumFileSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum file size allowed in bytes. Maximum allowed value is 30MB.'),
          ),
        ),
        allowedFileExtensions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
            ),
          ),
        ),
        compression: v.optional(
          v.pipe(
            v.picklist(['none', 'gzip', 'zstd']),
            v.description(
              "Compression algorithm choosen for compression. Can be one of none,  [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
            ),
          ),
        ),
        encryption: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
            ),
          ),
        ),
        antivirus: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
            ),
          ),
        ),
      }),
    )
    .output(BucketSchema),
  getStorageBucketsBucketId: oc
    .route({
      method: 'GET',
      path: '/storage/buckets/{bucketId}',
      tags: ['storage'],
      summary: 'Get bucket',
      description:
        'Get a storage bucket by its unique ID. This endpoint response returns a JSON object with the storage bucket metadata.',
      successDescription: 'Bucket',
    })
    .input(v.object({ bucketId: v.string() }))
    .output(BucketSchema),
  putStorageBucketsBucketId: oc
    .route({
      method: 'PUT',
      path: '/storage/buckets/{bucketId}',
      tags: ['storage'],
      summary: 'Update bucket',
      description: 'Update a storage bucket by its unique ID.',
      successDescription: 'Bucket',
    })
    .input(
      v.object({
        bucketId: v.string(),
        name: v.pipe(v.string(), v.description('Bucket name')),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
        fileSecurity: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
            ),
          ),
        ),
        maximumFileSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum file size allowed in bytes. Maximum allowed value is 30MB.'),
          ),
        ),
        allowedFileExtensions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
            ),
          ),
        ),
        compression: v.optional(
          v.pipe(
            v.picklist(['none', 'gzip', 'zstd']),
            v.description(
              "Compression algorithm choosen for compression. Can be one of none, [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
            ),
          ),
        ),
        encryption: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
            ),
          ),
        ),
        antivirus: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
            ),
          ),
        ),
      }),
    )
    .output(BucketSchema),
  deleteStorageBucketsBucketId: oc
    .route({
      method: 'DELETE',
      path: '/storage/buckets/{bucketId}',
      tags: ['storage'],
      summary: 'Delete bucket',
      description: 'Delete a storage bucket by its unique ID.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ bucketId: v.string() })),
  getStorageBucketsBucketIdFiles: oc
    .route({
      method: 'GET',
      path: '/storage/buckets/{bucketId}/files',
      tags: ['storage'],
      summary: 'List files',
      description:
        'Get a list of all the user files. You can use the query params to filter your results.',
      successDescription: 'Files List',
    })
    .input(
      v.object({
        bucketId: v.string(),
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
        search: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(FileListSchema),
  postStorageBucketsBucketIdFiles: oc
    .route({
      method: 'POST',
      path: '/storage/buckets/{bucketId}/files',
      tags: ['storage'],
      summary: 'Create file',
      description:
        "Create a new file. Before using this route, you should create a new bucket resource using either a [server integration](https://appwrite.io/docs/server/storage#storageCreateBucket) API or directly from your Appwrite console.\n\nLarger files should be uploaded using multiple requests with the [content-range](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Range) header to send a partial request with a maximum supported chunk of `5MB`. The `content-range` header values should always be in bytes.\n\nWhen the first request is sent, the server will return the **File** object, and the subsequent part request must include the file's **id** in `x-appwrite-id` header to allow the server to know that the partial upload is for the existing file and not for a new one.\n\nIf you're creating a new file using one of the Appwrite SDKs, all the chunking logic will be managed by the SDK internally.\n",
      successStatus: 201,
      successDescription: 'File',
    })
    .input(v.object({ bucketId: v.string() }))
    .output(FileSchema),
  getStorageBucketsBucketIdFilesFileId: oc
    .route({
      method: 'GET',
      path: '/storage/buckets/{bucketId}/files/{fileId}',
      tags: ['storage'],
      summary: 'Get file',
      description:
        'Get a file by its unique ID. This endpoint response returns a JSON object with the file metadata.',
      successDescription: 'File',
    })
    .input(v.object({ bucketId: v.string(), fileId: v.string() }))
    .output(FileSchema),
  putStorageBucketsBucketIdFilesFileId: oc
    .route({
      method: 'PUT',
      path: '/storage/buckets/{bucketId}/files/{fileId}',
      tags: ['storage'],
      summary: 'Update file',
      description:
        'Update a file by its unique ID. Only users with write permissions have access to update this resource.',
      successDescription: 'File',
    })
    .input(
      v.object({
        bucketId: v.string(),
        fileId: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('Name of the file'))),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of permission string. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
      }),
    )
    .output(FileSchema),
  deleteStorageBucketsBucketIdFilesFileId: oc
    .route({
      method: 'DELETE',
      path: '/storage/buckets/{bucketId}/files/{fileId}',
      tags: ['storage'],
      summary: 'Delete file',
      description:
        'Delete a file by its unique ID. Only users with write permissions have access to delete this resource.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ bucketId: v.string(), fileId: v.string() })),
  getStorageBucketsBucketIdFilesFileIdDownload: oc
    .route({
      method: 'GET',
      path: '/storage/buckets/{bucketId}/files/{fileId}/download',
      tags: ['storage'],
      summary: 'Get file for download',
      description:
        "Get a file content by its unique ID. The endpoint response return with a 'Content-Disposition: attachment' header that tells the browser to start downloading the file to user downloads directory.",
      successDescription: 'File',
    })
    .input(
      v.object({
        bucketId: v.string(),
        fileId: v.string(),
        token: v.optional(v.optional(v.string(), '')),
      }),
    ),
  getStorageBucketsBucketIdFilesFileIdPreview: oc
    .route({
      method: 'GET',
      path: '/storage/buckets/{bucketId}/files/{fileId}/preview',
      tags: ['storage'],
      summary: 'Get file preview',
      description:
        'Get a file preview image. Currently, this method supports preview for image files (jpg, png, and gif), other supported formats, like pdf, docs, slides, and spreadsheets, will return the file icon image. You can also pass query string arguments for cutting and resizing your preview image. Preview is supported only for image files smaller than 10MB.',
      successDescription: 'Image',
    })
    .input(
      v.object({
        bucketId: v.string(),
        fileId: v.string(),
        width: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        gravity: v.optional(
          v.optional(
            v.picklist([
              'center',
              'top-left',
              'top',
              'top-right',
              'left',
              'right',
              'bottom-left',
              'bottom',
              'bottom-right',
            ]),
            'center',
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '-1',
            ),
            v.metadata({ default: -1 }),
          ),
        ),
        borderWidth: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        borderColor: v.optional(v.optional(v.string(), '')),
        borderRadius: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        opacity: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        rotation: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        background: v.optional(v.optional(v.string(), '')),
        output: v.optional(v.picklist(['jpg', 'jpeg', 'png', 'webp', 'heic', 'avif', 'gif'])),
        token: v.optional(v.optional(v.string(), '')),
      }),
    ),
  getStorageBucketsBucketIdFilesFileIdView: oc
    .route({
      method: 'GET',
      path: '/storage/buckets/{bucketId}/files/{fileId}/view',
      tags: ['storage'],
      summary: 'Get file for view',
      description:
        "Get a file content by its unique ID. This endpoint is similar to the download method but returns with no  'Content-Disposition: attachment' header.",
      successDescription: 'File',
    })
    .input(
      v.object({
        bucketId: v.string(),
        fileId: v.string(),
        token: v.optional(v.optional(v.string(), '')),
      }),
    ),
  getTeams: oc
    .route({
      method: 'GET',
      path: '/teams',
      tags: ['teams'],
      summary: 'List teams',
      description:
        'Get a list of all the teams in which the current user is a member. You can use the parameters to filter your results.',
      successDescription: 'Teams List',
    })
    .input(
      v.object({
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
        search: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(TeamListSchema),
  postTeams: oc
    .route({
      method: 'POST',
      path: '/teams',
      tags: ['teams'],
      summary: 'Create team',
      description:
        'Create a new team. The user who creates the team will automatically be assigned as the owner of the team. Only the users with the owner role can invite new members, add new owners and delete or update the team.',
      successStatus: 201,
      successDescription: 'Team',
    })
    .input(
      v.object({
        teamId: v.pipe(
          v.string(),
          v.description(
            "Team ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Team name. Max length: 128 chars.')),
        roles: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of strings. Use this param to set the roles in the team for the user who created it. The default role is **owner**. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
            ),
          ),
        ),
      }),
    )
    .output(TeamSchema),
  getTeamsTeamId: oc
    .route({
      method: 'GET',
      path: '/teams/{teamId}',
      tags: ['teams'],
      summary: 'Get team',
      description: 'Get a team by its ID. All team members have read access for this resource.',
      successDescription: 'Team',
    })
    .input(v.object({ teamId: v.string() }))
    .output(TeamSchema),
  putTeamsTeamId: oc
    .route({
      method: 'PUT',
      path: '/teams/{teamId}',
      tags: ['teams'],
      summary: 'Update name',
      description: "Update the team's name by its unique ID.",
      successDescription: 'Team',
    })
    .input(
      v.object({
        teamId: v.string(),
        name: v.pipe(v.string(), v.description('New team name. Max length: 128 chars.')),
      }),
    )
    .output(TeamSchema),
  deleteTeamsTeamId: oc
    .route({
      method: 'DELETE',
      path: '/teams/{teamId}',
      tags: ['teams'],
      summary: 'Delete team',
      description:
        'Delete a team using its ID. Only team members with the owner role can delete the team.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ teamId: v.string() })),
  getTeamsTeamIdMemberships: oc
    .route({
      method: 'GET',
      path: '/teams/{teamId}/memberships',
      tags: ['teams'],
      summary: 'List team memberships',
      description:
        "Use this endpoint to list a team's members using the team's ID. All team members have read access to this endpoint. Hide sensitive attributes from the response by toggling membership privacy in the Console.",
      successDescription: 'Memberships List',
    })
    .input(
      v.object({
        teamId: v.string(),
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
        search: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(MembershipListSchema),
  postTeamsTeamIdMemberships: oc
    .route({
      method: 'POST',
      path: '/teams/{teamId}/memberships',
      tags: ['teams'],
      summary: 'Create team membership',
      description:
        "Invite a new member to join your team. Provide an ID for existing users, or invite unregistered users using an email or phone number. If initiated from a Client SDK, Appwrite will send an email or sms with a link to join the team to the invited user, and an account will be created for them if one doesn't exist. If initiated from a Server SDK, the new member will be added automatically to the team.\n\nYou only need to provide one of a user ID, email, or phone number. Appwrite will prioritize accepting the user ID > email > phone number if you provide more than one of these parameters.\n\nUse the `url` parameter to redirect the user from the invitation email to your app. After the user is redirected, use the [Update Team Membership Status](https://appwrite.io/docs/references/cloud/client-web/teams#updateMembershipStatus) endpoint to allow the user to accept the invitation to the team. \n\nPlease note that to avoid a [Redirect Attack](https://github.com/OWASP/CheatSheetSeries/blob/master/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.md) Appwrite will accept the only redirect URLs under the domains you have added as a platform on the Appwrite Console.\n",
      successStatus: 201,
      successDescription: 'Membership',
    })
    .input(
      v.object({
        teamId: v.string(),
        email: v.optional(v.pipe(v.string(), v.description('Email of the new team member.'))),
        userId: v.optional(
          v.pipe(v.string(), v.description('ID of the user to be added to a team.')),
        ),
        phone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
            ),
          ),
        ),
        roles: v.pipe(
          v.array(v.string()),
          v.description(
            'Array of strings. Use this param to set the user roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL to redirect the user back to your app from the invitation email. This parameter is not required when an API key is supplied. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Name of the new team member. Max length: 128 chars.')),
        ),
      }),
    )
    .output(MembershipSchema),
  getTeamsTeamIdMembershipsMembershipId: oc
    .route({
      method: 'GET',
      path: '/teams/{teamId}/memberships/{membershipId}',
      tags: ['teams'],
      summary: 'Get team membership',
      description:
        'Get a team member by the membership unique id. All team members have read access for this resource. Hide sensitive attributes from the response by toggling membership privacy in the Console.',
      successDescription: 'Membership',
    })
    .input(v.object({ teamId: v.string(), membershipId: v.string() }))
    .output(MembershipSchema),
  deleteTeamsTeamIdMembershipsMembershipId: oc
    .route({
      method: 'DELETE',
      path: '/teams/{teamId}/memberships/{membershipId}',
      tags: ['teams'],
      summary: 'Delete team membership',
      description:
        'This endpoint allows a user to leave a team or for a team owner to delete the membership of any other team member. You can also use this endpoint to delete a user membership even if it is not accepted.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ teamId: v.string(), membershipId: v.string() })),
  patchTeamsTeamIdMembershipsMembershipId: oc
    .route({
      method: 'PATCH',
      path: '/teams/{teamId}/memberships/{membershipId}',
      tags: ['teams'],
      summary: 'Update membership',
      description:
        'Modify the roles of a team member. Only team members with the owner role have access to this endpoint. Learn more about [roles and permissions](https://appwrite.io/docs/permissions).\n',
      successDescription: 'Membership',
    })
    .input(
      v.object({
        teamId: v.string(),
        membershipId: v.string(),
        roles: v.pipe(
          v.array(v.string()),
          v.description(
            "An array of strings. Use this param to set the user's roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.",
          ),
        ),
      }),
    )
    .output(MembershipSchema),
  patchTeamsTeamIdMembershipsMembershipIdStatus: oc
    .route({
      method: 'PATCH',
      path: '/teams/{teamId}/memberships/{membershipId}/status',
      tags: ['teams'],
      summary: 'Update team membership status',
      description:
        'Use this endpoint to allow a user to accept an invitation to join a team after being redirected back to your app from the invitation email received by the user.\n\nIf the request is successful, a session for the user is automatically created.\n',
      successDescription: 'Membership',
    })
    .input(
      v.object({
        teamId: v.string(),
        membershipId: v.string(),
        userId: v.pipe(v.string(), v.description('User ID.')),
        secret: v.pipe(v.string(), v.description('Secret key.')),
      }),
    )
    .output(MembershipSchema),
  getTeamsTeamIdPrefs: oc
    .route({
      method: 'GET',
      path: '/teams/{teamId}/prefs',
      tags: ['teams'],
      summary: 'Get team preferences',
      description:
        "Get the team's shared preferences by its unique ID. If a preference doesn't need to be shared by all team members, prefer storing them in [user preferences](https://appwrite.io/docs/references/cloud/client-web/account#getPrefs).",
      successDescription: 'Preferences',
    })
    .input(v.object({ teamId: v.string() }))
    .output(PreferencesSchema),
  putTeamsTeamIdPrefs: oc
    .route({
      method: 'PUT',
      path: '/teams/{teamId}/prefs',
      tags: ['teams'],
      summary: 'Update preferences',
      description:
        "Update the team's preferences by its unique ID. The object you pass is stored as is and replaces any previous value. The maximum allowed prefs size is 64kB and throws an error if exceeded.",
      successDescription: 'Preferences',
    })
    .input(
      v.object({
        teamId: v.string(),
        prefs: v.pipe(v.object({}), v.description('Prefs key-value JSON object.')),
      }),
    )
    .output(PreferencesSchema),
  getTokensBucketsBucketIdFilesFileId: oc
    .route({
      method: 'GET',
      path: '/tokens/buckets/{bucketId}/files/{fileId}',
      tags: ['tokens'],
      summary: 'List tokens',
      description:
        'List all the tokens created for a specific file or bucket. You can use the query params to filter your results.',
      successDescription: 'Resource Tokens List',
    })
    .input(v.object({ bucketId: v.string(), fileId: v.string(), queries: v.optional(v.string()) }))
    .output(ResourceTokenListSchema),
  postTokensBucketsBucketIdFilesFileId: oc
    .route({
      method: 'POST',
      path: '/tokens/buckets/{bucketId}/files/{fileId}',
      tags: ['tokens'],
      summary: 'Create file token',
      description:
        'Create a new token. A token is linked to a file. Token can be passed as a request URL search parameter.',
      successStatus: 201,
      successDescription: 'ResourceToken',
    })
    .input(
      v.object({
        bucketId: v.string(),
        fileId: v.string(),
        expire: v.optional(v.pipe(v.string(), v.description('Token expiry date'))),
      }),
    )
    .output(ResourceTokenSchema),
  getTokensTokenId: oc
    .route({
      method: 'GET',
      path: '/tokens/{tokenId}',
      tags: ['tokens'],
      summary: 'Get token',
      description: 'Get a token by its unique ID.',
      successDescription: 'ResourceToken',
    })
    .input(v.object({ tokenId: v.string() }))
    .output(ResourceTokenSchema),
  deleteTokensTokenId: oc
    .route({
      method: 'DELETE',
      path: '/tokens/{tokenId}',
      tags: ['tokens'],
      summary: 'Delete token',
      description: 'Delete a token by its unique ID.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ tokenId: v.string() })),
  patchTokensTokenId: oc
    .route({
      method: 'PATCH',
      path: '/tokens/{tokenId}',
      tags: ['tokens'],
      summary: 'Update token',
      description:
        "Update a token by its unique ID. Use this endpoint to update a token's expiry date.",
      successDescription: 'ResourceToken',
    })
    .input(
      v.object({
        tokenId: v.string(),
        expire: v.optional(v.pipe(v.string(), v.description('File token expiry date'))),
      }),
    )
    .output(ResourceTokenSchema),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['users'],
      summary: 'List users',
      description:
        "Get a list of all the project's users. You can use the query params to filter your results.",
      successDescription: 'Users List',
    })
    .input(
      v.object({
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
        search: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(UserListSchema),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/users',
      tags: ['users'],
      summary: 'Create user',
      description: 'Create a new user.',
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
        email: v.optional(v.pipe(v.string(), v.description('User email.'))),
        phone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
            ),
          ),
        ),
        password: v.optional(
          v.pipe(v.string(), v.description('Plain text user password. Must be at least 8 chars.')),
        ),
        name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
      }),
    )
    .output(UserSchema),
  postUsersArgon2: oc
    .route({
      method: 'POST',
      path: '/users/argon2',
      tags: ['users'],
      summary: 'Create user with Argon2 password',
      description:
        'Create a new user. Password provided must be hashed with the [Argon2](https://en.wikipedia.org/wiki/Argon2) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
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
        password: v.pipe(v.string(), v.description('User password hashed using Argon2.')),
        name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
      }),
    )
    .output(UserSchema),
  postUsersBcrypt: oc
    .route({
      method: 'POST',
      path: '/users/bcrypt',
      tags: ['users'],
      summary: 'Create user with bcrypt password',
      description:
        'Create a new user. Password provided must be hashed with the [Bcrypt](https://en.wikipedia.org/wiki/Bcrypt) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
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
        password: v.pipe(v.string(), v.description('User password hashed using Bcrypt.')),
        name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
      }),
    )
    .output(UserSchema),
  getUsersIdentities: oc
    .route({
      method: 'GET',
      path: '/users/identities',
      tags: ['users'],
      summary: 'List identities',
      description: 'Get identities for all users.',
      successDescription: 'Identities List',
    })
    .input(
      v.object({
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
        search: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(IdentityListSchema),
  deleteUsersIdentitiesIdentityId: oc
    .route({
      method: 'DELETE',
      path: '/users/identities/{identityId}',
      tags: ['users'],
      summary: 'Delete identity',
      description: 'Delete an identity by its unique ID.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ identityId: v.string() })),
  postUsersMd5: oc
    .route({
      method: 'POST',
      path: '/users/md5',
      tags: ['users'],
      summary: 'Create user with MD5 password',
      description:
        'Create a new user. Password provided must be hashed with the [MD5](https://en.wikipedia.org/wiki/MD5) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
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
        password: v.pipe(v.string(), v.description('User password hashed using MD5.')),
        name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
      }),
    )
    .output(UserSchema),
  postUsersPhpass: oc
    .route({
      method: 'POST',
      path: '/users/phpass',
      tags: ['users'],
      summary: 'Create user with PHPass password',
      description:
        'Create a new user. Password provided must be hashed with the [PHPass](https://www.openwall.com/phpass/) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
      successStatus: 201,
      successDescription: 'User',
    })
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.description(
            "User ID. Choose a custom ID or pass the string `ID.unique()`to auto generate it. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        email: v.pipe(v.string(), v.description('User email.')),
        password: v.pipe(v.string(), v.description('User password hashed using PHPass.')),
        name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
      }),
    )
    .output(UserSchema),
  postUsersScrypt: oc
    .route({
      method: 'POST',
      path: '/users/scrypt',
      tags: ['users'],
      summary: 'Create user with Scrypt password',
      description:
        'Create a new user. Password provided must be hashed with the [Scrypt](https://github.com/Tarsnap/scrypt) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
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
        password: v.pipe(v.string(), v.description('User password hashed using Scrypt.')),
        passwordSalt: v.pipe(v.string(), v.description('Optional salt used to hash password.')),
        passwordCpu: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Optional CPU cost used to hash password.'),
        ),
        passwordMemory: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Optional memory cost used to hash password.'),
        ),
        passwordParallel: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Optional parallelization cost used to hash password.'),
        ),
        passwordLength: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Optional hash length used to hash password.'),
        ),
        name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
      }),
    )
    .output(UserSchema),
  postUsersScryptModified: oc
    .route({
      method: 'POST',
      path: '/users/scrypt-modified',
      tags: ['users'],
      summary: 'Create user with Scrypt modified password',
      description:
        'Create a new user. Password provided must be hashed with the [Scrypt Modified](https://gist.github.com/Meldiron/eecf84a0225eccb5a378d45bb27462cc) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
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
        password: v.pipe(v.string(), v.description('User password hashed using Scrypt Modified.')),
        passwordSalt: v.pipe(v.string(), v.description('Salt used to hash password.')),
        passwordSaltSeparator: v.pipe(
          v.string(),
          v.description('Salt separator used to hash password.'),
        ),
        passwordSignerKey: v.pipe(v.string(), v.description('Signer key used to hash password.')),
        name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
      }),
    )
    .output(UserSchema),
  postUsersSha: oc
    .route({
      method: 'POST',
      path: '/users/sha',
      tags: ['users'],
      summary: 'Create user with SHA password',
      description:
        'Create a new user. Password provided must be hashed with the [SHA](https://en.wikipedia.org/wiki/Secure_Hash_Algorithm) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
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
        password: v.pipe(v.string(), v.description('User password hashed using SHA.')),
        passwordVersion: v.optional(
          v.pipe(
            v.picklist([
              'sha1',
              'sha224',
              'sha256',
              'sha384',
              'sha512/224',
              'sha512/256',
              'sha512',
              'sha3-224',
              'sha3-256',
              'sha3-384',
              'sha3-512',
            ]),
            v.description(
              "Optional SHA version used to hash password. Allowed values are: 'sha1', 'sha224', 'sha256', 'sha384', 'sha512/224', 'sha512/256', 'sha512', 'sha3-224', 'sha3-256', 'sha3-384', 'sha3-512'",
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
      }),
    )
    .output(UserSchema),
  getUsersUserId: oc
    .route({
      method: 'GET',
      path: '/users/{userId}',
      tags: ['users'],
      summary: 'Get user',
      description: 'Get a user by its unique ID.',
      successDescription: 'User',
    })
    .input(v.object({ userId: v.string() }))
    .output(UserSchema),
  deleteUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/users/{userId}',
      tags: ['users'],
      summary: 'Delete user',
      description:
        "Delete a user by its unique ID, thereby releasing it's ID. Since ID is released and can be reused, all user-related resources like documents or storage files should be deleted before user deletion. If you want to keep ID reserved, use the [updateStatus](https://appwrite.io/docs/server/users#usersUpdateStatus) endpoint instead.",
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ userId: v.string() })),
  patchUsersUserIdEmail: oc
    .route({
      method: 'PATCH',
      path: '/users/{userId}/email',
      tags: ['users'],
      summary: 'Update email',
      description: 'Update the user email by its unique ID.',
      successDescription: 'User',
    })
    .input(
      v.object({ userId: v.string(), email: v.pipe(v.string(), v.description('User email.')) }),
    )
    .output(UserSchema),
  postUsersUserIdJwts: oc
    .route({
      method: 'POST',
      path: '/users/{userId}/jwts',
      tags: ['users'],
      summary: 'Create user JWT',
      description:
        'Use this endpoint to create a JSON Web Token for user by its unique ID. You can use the resulting JWT to authenticate on behalf of the user. The JWT secret will become invalid if the session it uses gets deleted.',
      successStatus: 201,
      successDescription: 'JWT',
    })
    .input(
      v.object({
        userId: v.string(),
        sessionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Session ID. Use the string 'recent' to use the most recent session. Defaults to the most recent session.",
            ),
          ),
        ),
        duration: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Time in seconds before JWT expires. Default duration is 900 seconds, and maximum is 3600 seconds.',
            ),
          ),
        ),
      }),
    )
    .output(JwtSchema),
  putUsersUserIdLabels: oc
    .route({
      method: 'PUT',
      path: '/users/{userId}/labels',
      tags: ['users'],
      summary: 'Update user labels',
      description:
        "Update the user labels by its unique ID. \n\nLabels can be used to grant access to resources. While teams are a way for user's to share access to a resource, labels can be defined by the developer to grant access without an invitation. See the [Permissions docs](https://appwrite.io/docs/permissions) for more info.",
      successDescription: 'User',
    })
    .input(
      v.object({
        userId: v.string(),
        labels: v.pipe(
          v.array(v.string()),
          v.description(
            'Array of user labels. Replaces the previous labels. Maximum of 1000 labels are allowed, each up to 36 alphanumeric characters long.',
          ),
        ),
      }),
    )
    .output(UserSchema),
  getUsersUserIdLogs: oc
    .route({
      method: 'GET',
      path: '/users/{userId}/logs',
      tags: ['users'],
      summary: 'List user logs',
      description: 'Get the user activity logs list by its unique ID.',
      successDescription: 'Logs List',
    })
    .input(
      v.object({
        userId: v.string(),
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
      }),
    )
    .output(LogListSchema),
  getUsersUserIdMemberships: oc
    .route({
      method: 'GET',
      path: '/users/{userId}/memberships',
      tags: ['users'],
      summary: 'List user memberships',
      description: 'Get the user membership list by its unique ID.',
      successDescription: 'Memberships List',
    })
    .input(
      v.object({
        userId: v.string(),
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
        search: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(MembershipListSchema),
  patchUsersUserIdMfa: oc
    .route({
      method: 'PATCH',
      path: '/users/{userId}/mfa',
      tags: ['users'],
      summary: 'Update MFA',
      description: 'Enable or disable MFA on a user account.',
      successDescription: 'User',
    })
    .input(
      v.object({
        userId: v.string(),
        mfa: v.pipe(v.boolean(), v.description('Enable or disable MFA.')),
      }),
    )
    .output(UserSchema),
  deleteUsersUserIdMfaAuthenticatorsType: oc
    .route({
      method: 'DELETE',
      path: '/users/{userId}/mfa/authenticators/{type}',
      tags: ['users'],
      summary: 'Delete authenticator',
      description: 'Delete an authenticator app.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ userId: v.string(), type: v.literal('totp') })),
  getUsersUserIdMfaFactors: oc
    .route({
      method: 'GET',
      path: '/users/{userId}/mfa/factors',
      tags: ['users'],
      summary: 'List factors',
      description: 'List the factors available on the account to be used as a MFA challange.',
      successDescription: 'MFAFactors',
    })
    .input(v.object({ userId: v.string() }))
    .output(MfaFactorsSchema),
  getUsersUserIdMfaRecoveryCodes: oc
    .route({
      method: 'GET',
      path: '/users/{userId}/mfa/recovery-codes',
      tags: ['users'],
      summary: 'Get MFA recovery codes',
      description:
        'Get recovery codes that can be used as backup for MFA flow by User ID. Before getting codes, they must be generated using [createMfaRecoveryCodes](/docs/references/cloud/client-web/account#createMfaRecoveryCodes) method.',
      successDescription: 'MFA Recovery Codes',
    })
    .input(v.object({ userId: v.string() }))
    .output(MfaRecoveryCodesSchema),
  putUsersUserIdMfaRecoveryCodes: oc
    .route({
      method: 'PUT',
      path: '/users/{userId}/mfa/recovery-codes',
      tags: ['users'],
      summary: 'Update MFA recovery codes (regenerate)',
      description:
        'Regenerate recovery codes that can be used as backup for MFA flow by User ID. Before regenerating codes, they must be first generated using [createMfaRecoveryCodes](/docs/references/cloud/client-web/account#createMfaRecoveryCodes) method.',
      successDescription: 'MFA Recovery Codes',
    })
    .input(v.object({ userId: v.string() }))
    .output(MfaRecoveryCodesSchema),
  patchUsersUserIdMfaRecoveryCodes: oc
    .route({
      method: 'PATCH',
      path: '/users/{userId}/mfa/recovery-codes',
      tags: ['users'],
      summary: 'Create MFA recovery codes',
      description:
        'Generate recovery codes used as backup for MFA flow for User ID. Recovery codes can be used as a MFA verification type in [createMfaChallenge](/docs/references/cloud/client-web/account#createMfaChallenge) method by client SDK.',
      successStatus: 201,
      successDescription: 'MFA Recovery Codes',
    })
    .input(v.object({ userId: v.string() }))
    .output(MfaRecoveryCodesSchema),
  patchUsersUserIdName: oc
    .route({
      method: 'PATCH',
      path: '/users/{userId}/name',
      tags: ['users'],
      summary: 'Update name',
      description: 'Update the user name by its unique ID.',
      successDescription: 'User',
    })
    .input(
      v.object({
        userId: v.string(),
        name: v.pipe(v.string(), v.description('User name. Max length: 128 chars.')),
      }),
    )
    .output(UserSchema),
  patchUsersUserIdPassword: oc
    .route({
      method: 'PATCH',
      path: '/users/{userId}/password',
      tags: ['users'],
      summary: 'Update password',
      description: 'Update the user password by its unique ID.',
      successDescription: 'User',
    })
    .input(
      v.object({
        userId: v.string(),
        password: v.pipe(v.string(), v.description('New user password. Must be at least 8 chars.')),
      }),
    )
    .output(UserSchema),
  patchUsersUserIdPhone: oc
    .route({
      method: 'PATCH',
      path: '/users/{userId}/phone',
      tags: ['users'],
      summary: 'Update phone',
      description: 'Update the user phone by its unique ID.',
      successDescription: 'User',
    })
    .input(
      v.object({
        userId: v.string(),
        number: v.pipe(v.string(), v.description('User phone number.')),
      }),
    )
    .output(UserSchema),
  getUsersUserIdPrefs: oc
    .route({
      method: 'GET',
      path: '/users/{userId}/prefs',
      tags: ['users'],
      summary: 'Get user preferences',
      description: 'Get the user preferences by its unique ID.',
      successDescription: 'Preferences',
    })
    .input(v.object({ userId: v.string() }))
    .output(PreferencesSchema),
  patchUsersUserIdPrefs: oc
    .route({
      method: 'PATCH',
      path: '/users/{userId}/prefs',
      tags: ['users'],
      summary: 'Update user preferences',
      description:
        'Update the user preferences by its unique ID. The object you pass is stored as is, and replaces any previous value. The maximum allowed prefs size is 64kB and throws error if exceeded.',
      successDescription: 'Preferences',
    })
    .input(
      v.object({
        userId: v.string(),
        prefs: v.pipe(v.object({}), v.description('Prefs key-value JSON object.')),
      }),
    )
    .output(PreferencesSchema),
  getUsersUserIdSessions: oc
    .route({
      method: 'GET',
      path: '/users/{userId}/sessions',
      tags: ['users'],
      summary: 'List user sessions',
      description: 'Get the user sessions list by its unique ID.',
      successDescription: 'Sessions List',
    })
    .input(v.object({ userId: v.string() }))
    .output(SessionListSchema),
  postUsersUserIdSessions: oc
    .route({
      method: 'POST',
      path: '/users/{userId}/sessions',
      tags: ['users'],
      summary: 'Create session',
      description:
        'Creates a session for a user. Returns an immediately usable session object.\n\nIf you want to generate a token for a custom authentication flow, use the [POST /users/{userId}/tokens](https://appwrite.io/docs/server/users#createToken) endpoint.',
      successStatus: 201,
      successDescription: 'Session',
    })
    .input(v.object({ userId: v.string() }))
    .output(SessionSchema),
  deleteUsersUserIdSessions: oc
    .route({
      method: 'DELETE',
      path: '/users/{userId}/sessions',
      tags: ['users'],
      summary: 'Delete user sessions',
      description: "Delete all user's sessions by using the user's unique ID.",
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ userId: v.string() })),
  deleteUsersUserIdSessionsSessionId: oc
    .route({
      method: 'DELETE',
      path: '/users/{userId}/sessions/{sessionId}',
      tags: ['users'],
      summary: 'Delete user session',
      description: 'Delete a user sessions by its unique ID.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ userId: v.string(), sessionId: v.string() })),
  patchUsersUserIdStatus: oc
    .route({
      method: 'PATCH',
      path: '/users/{userId}/status',
      tags: ['users'],
      summary: 'Update user status',
      description:
        "Update the user status by its unique ID. Use this endpoint as an alternative to deleting a user if you want to keep user's ID reserved.",
      successDescription: 'User',
    })
    .input(
      v.object({
        userId: v.string(),
        status: v.pipe(
          v.boolean(),
          v.description(
            'User Status. To activate the user pass `true` and to block the user pass `false`.',
          ),
        ),
      }),
    )
    .output(UserSchema),
  getUsersUserIdTargets: oc
    .route({
      method: 'GET',
      path: '/users/{userId}/targets',
      tags: ['users'],
      summary: 'List user targets',
      description: 'List the messaging targets that are associated with a user.',
      successDescription: 'Target list',
    })
    .input(
      v.object({
        userId: v.string(),
        queries: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
      }),
    )
    .output(TargetListSchema),
  postUsersUserIdTargets: oc
    .route({
      method: 'POST',
      path: '/users/{userId}/targets',
      tags: ['users'],
      summary: 'Create user target',
      description: 'Create a messaging target.',
      successStatus: 201,
      successDescription: 'Target',
    })
    .input(
      v.object({
        userId: v.string(),
        targetId: v.pipe(
          v.string(),
          v.description(
            "Target ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        providerType: v.pipe(
          v.picklist(['email', 'sms', 'push']),
          v.description(
            'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
          ),
        ),
        identifier: v.pipe(
          v.string(),
          v.description('The target identifier (token, email, phone etc.)'),
        ),
        providerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
            ),
          ),
        ),
      }),
    )
    .output(TargetSchema),
  getUsersUserIdTargetsTargetId: oc
    .route({
      method: 'GET',
      path: '/users/{userId}/targets/{targetId}',
      tags: ['users'],
      summary: 'Get user target',
      description: "Get a user's push notification target by ID.",
      successDescription: 'Target',
    })
    .input(v.object({ userId: v.string(), targetId: v.string() }))
    .output(TargetSchema),
  deleteUsersUserIdTargetsTargetId: oc
    .route({
      method: 'DELETE',
      path: '/users/{userId}/targets/{targetId}',
      tags: ['users'],
      summary: 'Delete user target',
      description: 'Delete a messaging target.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ userId: v.string(), targetId: v.string() })),
  patchUsersUserIdTargetsTargetId: oc
    .route({
      method: 'PATCH',
      path: '/users/{userId}/targets/{targetId}',
      tags: ['users'],
      summary: 'Update user target',
      description: 'Update a messaging target.',
      successDescription: 'Target',
    })
    .input(
      v.object({
        userId: v.string(),
        targetId: v.string(),
        identifier: v.optional(
          v.pipe(v.string(), v.description('The target identifier (token, email, phone etc.)')),
        ),
        providerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
            ),
          ),
        ),
      }),
    )
    .output(TargetSchema),
  postUsersUserIdTokens: oc
    .route({
      method: 'POST',
      path: '/users/{userId}/tokens',
      tags: ['users'],
      summary: 'Create token',
      description:
        'Returns a token with a secret key for creating a session. Use the user ID and secret and submit a request to the [PUT /account/sessions/token](https://appwrite.io/docs/references/cloud/client-web/account#createSession) endpoint to complete the login process.\n',
      successStatus: 201,
      successDescription: 'Token',
    })
    .input(
      v.object({
        userId: v.string(),
        length: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Token length in characters. The default length is 6 characters'),
          ),
        ),
        expire: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Token expiration period in seconds. The default expiration is 15 minutes.',
            ),
          ),
        ),
      }),
    )
    .output(TokenSchema),
  patchUsersUserIdVerification: oc
    .route({
      method: 'PATCH',
      path: '/users/{userId}/verification',
      tags: ['users'],
      summary: 'Update email verification',
      description: 'Update the user email verification status by its unique ID.',
      successDescription: 'User',
    })
    .input(
      v.object({
        userId: v.string(),
        emailVerification: v.pipe(v.boolean(), v.description('User email verification status.')),
      }),
    )
    .output(UserSchema),
  patchUsersUserIdVerificationPhone: oc
    .route({
      method: 'PATCH',
      path: '/users/{userId}/verification/phone',
      tags: ['users'],
      summary: 'Update phone verification',
      description: 'Update the user phone verification status by its unique ID.',
      successDescription: 'User',
    })
    .input(
      v.object({
        userId: v.string(),
        phoneVerification: v.pipe(v.boolean(), v.description('User phone verification status.')),
      }),
    )
    .output(UserSchema),
}
