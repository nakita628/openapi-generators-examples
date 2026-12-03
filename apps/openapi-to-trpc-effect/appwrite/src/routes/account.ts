import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
  getAccount: t.procedure.output(Schema.toStandardSchemaV1(UserSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          email: Schema.String.annotate({ description: 'User email.' }),
          password: Schema.String.annotate({
            description: 'New user password. Must be between 8 and 256 chars.',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'User name. Max length: 128 chars.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({ description: 'User email.' }),
          password: Schema.String.annotate({
            description: 'User password. Must be at least 8 chars.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIdentities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queries: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdentityListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountIdentitiesIdentityId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ identityId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountJwts: t.procedure.output(Schema.toStandardSchemaV1(JwtSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queries: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountMfa: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ mfa: Schema.Boolean.annotate({ description: 'Enable or disable MFA.' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountMfaAuthenticatorsType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literal('totp'),
          otp: Schema.String.annotate({ description: 'Valid verification token.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountMfaAuthenticatorsType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literal('totp') })))
    .output(Schema.toStandardSchemaV1(MfaTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountMfaAuthenticatorsType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literal('totp') })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountMfaChallenge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          challengeId: Schema.String.annotate({ description: 'ID of the challenge.' }),
          otp: Schema.String.annotate({ description: 'Valid verification token.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SessionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountMfaChallenge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          factor: Schema.Literals(['email', 'phone', 'totp', 'recoverycode']).annotate({
            description:
              'Factor used for verification. Must be one of following: `email`, `phone`, `totp`, `recoveryCode`.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MfaChallengeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountMfaFactors: t.procedure
    .output(Schema.toStandardSchemaV1(MfaFactorsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountMfaRecoveryCodes: t.procedure
    .output(Schema.toStandardSchemaV1(MfaRecoveryCodesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountMfaRecoveryCodes: t.procedure
    .output(Schema.toStandardSchemaV1(MfaRecoveryCodesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountMfaRecoveryCodes: t.procedure
    .output(Schema.toStandardSchemaV1(MfaRecoveryCodesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'User name. Max length: 128 chars.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.String.annotate({
            description: 'New user password. Must be at least 8 chars.',
          }),
          oldPassword: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Current user password. Must be at least 8 chars.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountPhone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone: Schema.String.annotate({
            description:
              "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          }),
          password: Schema.String.annotate({
            description: 'User password. Must be at least 8 chars.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountPrefs: t.procedure.output(Schema.toStandardSchemaV1(PreferencesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAccountPrefs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefs: Schema.Struct({}).annotate({ description: 'Prefs key-value JSON object.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountRecovery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({ description: 'User ID.' }),
          secret: Schema.String.annotate({ description: 'Valid reset token.' }),
          password: Schema.String.annotate({
            description: 'New user password. Must be between 8 and 256 chars.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountRecovery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({ description: 'User email.' }),
          url: Schema.String.annotate({
            description:
              'URL to redirect the user back to your app from the recovery email. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountSessions: t.procedure.output(Schema.toStandardSchemaV1(SessionListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAccountSessions: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccountSessionsAnonymous: t.procedure
    .output(Schema.toStandardSchemaV1(SessionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountSessionsEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({ description: 'User email.' }),
          password: Schema.String.annotate({
            description: 'User password. Must be at least 8 chars.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SessionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountSessionsMagicUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          secret: Schema.String.annotate({ description: 'Valid verification token.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SessionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountSessionsPhone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          secret: Schema.String.annotate({ description: 'Valid verification token.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SessionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountSessionsToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          secret: Schema.String.annotate({
            description:
              'Secret of a token generated by login methods. For example, the `createMagicURLToken` or `createPhoneToken` methods.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SessionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountSessionsSessionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(SessionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountSessionsSessionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountSessionsSessionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(SessionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountStatus: t.procedure.output(Schema.toStandardSchemaV1(UserSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccountTokensEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the email address has never been used, a new account is created using the provided userId. Otherwise, if the email address is already attached to an account, the user ID is ignored.",
          }),
          email: Schema.String.annotate({ description: 'User email.' }),
          phrase: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Toggle for security phrase. If enabled, email will be send with a randomly generated phrase and the phrase will also be included in the response. Confirming phrases match increases the security of your authentication flow.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountTokensMagicUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description:
              "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the email address has never been used, a new account is created using the provided userId. Otherwise, if the email address is already attached to an account, the user ID is ignored.",
          }),
          email: Schema.String.annotate({ description: 'User email.' }),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL to redirect the user back to your app from the magic URL login. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
            }),
          ),
          phrase: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Toggle for security phrase. If enabled, email will be send with a randomly generated phrase and the phrase will also be included in the response. Confirming phrases match increases the security of your authentication flow.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountTokensOauth2Provider: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.Literals([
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
          success: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).pipe(
            Schema.withDecodingDefault(Effect.succeed('')),
          ),
          failure: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).pipe(
            Schema.withDecodingDefault(Effect.succeed('')),
          ),
          scopes: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountTokensPhone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description:
              "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the phone number has never been used, a new account is created using the provided userId. Otherwise, if the phone number is already attached to an account, the user ID is ignored.",
          }),
          phone: Schema.String.annotate({
            description:
              "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountVerification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({ description: 'User ID.' }),
          secret: Schema.String.annotate({ description: 'Valid verification token.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountVerification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.annotate({
            description:
              'URL to redirect the user back to your app from the verification email. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountVerificationPhone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({ description: 'User ID.' }),
          secret: Schema.String.annotate({ description: 'Valid verification token.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountVerificationPhone: t.procedure
    .output(Schema.toStandardSchemaV1(TokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
