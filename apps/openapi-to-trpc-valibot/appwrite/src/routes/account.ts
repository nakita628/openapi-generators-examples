import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccount: t.procedure.output(UserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccount: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountEmail: t.procedure
    .input(
      v.object({
        email: v.pipe(v.string(), v.description('User email.')),
        password: v.pipe(v.string(), v.description('User password. Must be at least 8 chars.')),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdentities: t.procedure
    .input(v.object({ queries: v.optional(v.array(v.string()), []) }))
    .output(IdentityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountIdentitiesIdentityId: t.procedure
    .input(v.object({ identityId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountJwts: t.procedure.output(JwtSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountLogs: t.procedure
    .input(v.object({ queries: v.optional(v.array(v.string()), []) }))
    .output(LogListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountMfa: t.procedure
    .input(v.object({ mfa: v.pipe(v.boolean(), v.description('Enable or disable MFA.')) }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountMfaAuthenticatorsType: t.procedure
    .input(
      v.object({
        type: v.literal('totp'),
        otp: v.pipe(v.string(), v.description('Valid verification token.')),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountMfaAuthenticatorsType: t.procedure
    .input(v.object({ type: v.literal('totp') }))
    .output(MfaTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountMfaAuthenticatorsType: t.procedure
    .input(v.object({ type: v.literal('totp') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountMfaChallenge: t.procedure
    .input(
      v.object({
        challengeId: v.pipe(v.string(), v.description('ID of the challenge.')),
        otp: v.pipe(v.string(), v.description('Valid verification token.')),
      }),
    )
    .output(SessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountMfaChallenge: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountMfaFactors: t.procedure.output(MfaFactorsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountMfaRecoveryCodes: t.procedure.output(MfaRecoveryCodesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccountMfaRecoveryCodes: t.procedure.output(MfaRecoveryCodesSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAccountMfaRecoveryCodes: t.procedure.output(MfaRecoveryCodesSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAccountName: t.procedure
    .input(
      v.object({ name: v.pipe(v.string(), v.description('User name. Max length: 128 chars.')) }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountPassword: t.procedure
    .input(
      v.object({
        password: v.pipe(v.string(), v.description('New user password. Must be at least 8 chars.')),
        oldPassword: v.optional(
          v.pipe(v.string(), v.description('Current user password. Must be at least 8 chars.')),
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountPhone: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountPrefs: t.procedure.output(PreferencesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAccountPrefs: t.procedure
    .input(v.object({ prefs: v.pipe(v.object({}), v.description('Prefs key-value JSON object.')) }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountRecovery: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountRecovery: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountSessions: t.procedure.output(SessionListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAccountSessions: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccountSessionsAnonymous: t.procedure.output(SessionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccountSessionsEmail: t.procedure
    .input(
      v.object({
        email: v.pipe(v.string(), v.description('User email.')),
        password: v.pipe(v.string(), v.description('User password. Must be at least 8 chars.')),
      }),
    )
    .output(SessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountSessionsMagicUrl: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountSessionsPhone: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountSessionsToken: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountSessionsSessionId: t.procedure
    .input(v.object({ sessionId: v.string() }))
    .output(SessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountSessionsSessionId: t.procedure
    .input(v.object({ sessionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountSessionsSessionId: t.procedure
    .input(v.object({ sessionId: v.string() }))
    .output(SessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountStatus: t.procedure.output(UserSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccountTokensEmail: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountTokensMagicUrl: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountTokensOauth2Provider: t.procedure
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
        success: v.optional(v.pipe(v.string(), v.url()), ''),
        failure: v.optional(v.pipe(v.string(), v.url()), ''),
        scopes: v.optional(v.array(v.string()), []),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountTokensPhone: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountVerification: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.description('User ID.')),
        secret: v.pipe(v.string(), v.description('Valid verification token.')),
      }),
    )
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountVerification: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountVerificationPhone: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.description('User ID.')),
        secret: v.pipe(v.string(), v.description('Valid verification token.')),
      }),
    )
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountVerificationPhone: t.procedure.output(TokenSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
