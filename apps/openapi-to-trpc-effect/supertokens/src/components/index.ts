import { Effect, Schema } from 'effect'

export const UserIdSchema = Schema.String.annotate({
  jsonSchemaExamples: ['fa7a0841-b533-4478-95533-0fde890c3483'],
})

export type UserIdSchema = Schema.Schema.Type<typeof UserIdSchema>

export const TenantIdSchema = Schema.String.annotate({ jsonSchemaExamples: ['customer1'] })

export type TenantIdSchema = Schema.Schema.Type<typeof TenantIdSchema>

export const TimeJoinedSchema = Schema.Number.annotate({ jsonSchemaExamples: [1623918032231] })

export type TimeJoinedSchema = Schema.Schema.Type<typeof TimeJoinedSchema>

export const EmailSchema = Schema.String.annotate({ jsonSchemaExamples: ['johndoe@gmail.com'] })

export type EmailSchema = Schema.Schema.Type<typeof EmailSchema>

export const PhoneNumberSchema = Schema.String.annotate({ jsonSchemaExamples: ['+14155552671'] })

export type PhoneNumberSchema = Schema.Schema.Type<typeof PhoneNumberSchema>

export const ThirdPartyIdSchema = Schema.String.annotate({ jsonSchemaExamples: ['google'] })

export type ThirdPartyIdSchema = Schema.Schema.Type<typeof ThirdPartyIdSchema>

export const ThirdPartyUserIdSchema = Schema.String.annotate({
  jsonSchemaExamples: [106347997792363870000],
})

export type ThirdPartyUserIdSchema = Schema.Schema.Type<typeof ThirdPartyUserIdSchema>

export const RecipeIdSchema = Schema.Literals(['emailpassword', 'passwordless', 'thirdparty'])

export type RecipeIdSchema = Schema.Schema.Type<typeof RecipeIdSchema>

export const AuthRecipeUserSchema = Schema.Struct({
  id: Schema.optionalKey(UserIdSchema),
  isPrimaryUser: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  tenantIds: Schema.optionalKey(Schema.Array(TenantIdSchema)),
  timeJoined: Schema.optionalKey(TimeJoinedSchema),
  emails: Schema.optionalKey(Schema.Array(EmailSchema)),
  phoneNumbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
  thirdParty: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(ThirdPartyIdSchema),
        userId: Schema.optionalKey(ThirdPartyUserIdSchema),
      }),
    ),
  ),
  loginMethods: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        tenantIds: Schema.optionalKey(Schema.Array(TenantIdSchema)),
        recipeUserId: Schema.optionalKey(UserIdSchema),
        verified: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        timeJoined: Schema.optionalKey(TimeJoinedSchema),
        recipeId: Schema.optionalKey(RecipeIdSchema),
        email: Schema.optionalKey(EmailSchema),
        phoneNumber: Schema.optionalKey(PhoneNumberSchema),
        thirdParty: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(ThirdPartyIdSchema),
            userId: Schema.optionalKey(ThirdPartyUserIdSchema),
          }),
        ),
      }),
    ),
  ),
})

export type AuthRecipeUserSchema = Schema.Schema.Type<typeof AuthRecipeUserSchema>

export const TokenSchema = Schema.String.annotate({
  jsonSchemaExamples: ['ZTRiOTBjNz...jI5MTZlODkxw'],
})

export type TokenSchema = Schema.Schema.Type<typeof TokenSchema>

export const EmailVerificationVerifyTokenRequestSchema = Schema.Struct({
  userId: Schema.optionalKey(UserIdSchema),
  email: Schema.optionalKey(EmailSchema),
})

export type EmailVerificationVerifyTokenRequestSchema = Schema.Schema.Type<
  typeof EmailVerificationVerifyTokenRequestSchema
>

export const IsVerifiedSchema = Schema.Boolean.annotate({ jsonSchemaExamples: [true] })

export type IsVerifiedSchema = Schema.Schema.Type<typeof IsVerifiedSchema>

export const ThirdPartyEmailSchema = Schema.Struct({
  id: Schema.optionalKey(EmailSchema),
  isVerified: Schema.optionalKey(IsVerifiedSchema),
})

export type ThirdPartyEmailSchema = Schema.Schema.Type<typeof ThirdPartyEmailSchema>

export const PasswordSchema = Schema.String.annotate({ jsonSchemaExamples: ['password123'] })

export type PasswordSchema = Schema.Schema.Type<typeof PasswordSchema>

export const RoleSchema = Schema.String.annotate({ jsonSchemaExamples: ['admin'] })

export type RoleSchema = Schema.Schema.Type<typeof RoleSchema>

export const PaginationTokenSchema = Schema.String.annotate({
  jsonSchemaExamples: ['ZmE3YTA4ND...OzE2MjM5MTgwMzIyMzE='],
})

export type PaginationTokenSchema = Schema.Schema.Type<typeof PaginationTokenSchema>

export const CodeIdSchema = Schema.String.annotate({
  description: 'Uniquely identifies a code',
  jsonSchemaExamples: ['QZ0Mx9zG9cfqNXmPI0I/67r9bpKghUBDQZeMMbayi+I='],
})

export type CodeIdSchema = Schema.Schema.Type<typeof CodeIdSchema>

export const DeviceIdSchema = Schema.String.annotate({
  description:
    'A random identifier that should be stored on the device that started the sign in process.',
  jsonSchemaExamples: ['TU/52WOcktSv99zqaAZuWJG9BSoS0aRLfCbep8rFEwk='],
})

export type DeviceIdSchema = Schema.Schema.Type<typeof DeviceIdSchema>

export const PreAuthSessionIdSchema = Schema.String.annotate({
  description: 'A random identifier that can be used to identify the login attempt/device.',
  jsonSchemaExamples: ['kFmkPQEAJtACiT2w/K8fndEuNm+XozJXSZSlWEr+iGs='],
})

export type PreAuthSessionIdSchema = Schema.Schema.Type<typeof PreAuthSessionIdSchema>

export const UserInputCodeSchema = Schema.String.annotate({
  description: 'This can be used to authenticate the user when paired with the deviceId',
  jsonSchemaExamples: [456123],
})

export type UserInputCodeSchema = Schema.Schema.Type<typeof UserInputCodeSchema>

export const LinkCodeSchema = Schema.String.annotate({
  description: 'URL-safe string that can be used to authenticate the user, without the deviceId',
  jsonSchemaExamples: ['b10lbT_SnDC4flA6Fn7pE5TtG5k5NfigLef4QMBeGA8'],
})

export type LinkCodeSchema = Schema.Schema.Type<typeof LinkCodeSchema>

export const CodeLifetimeSchema = Schema.Number.annotate({
  description: 'The maximum lifetime of the code in milliseconds',
  jsonSchemaExamples: [900000],
})

export type CodeLifetimeSchema = Schema.Schema.Type<typeof CodeLifetimeSchema>

export const StatusOKSchema = Schema.Literal('OK')

export type StatusOKSchema = Schema.Schema.Type<typeof StatusOKSchema>

export const OauthClientSchema = Schema.Struct({
  clientId: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['stcl_c6dd9189-33b8-4ec0-8aea-a0ffdaf75fcb'] }),
  ),
  clientName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Hello'] })),
  clientSecret: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['T98n1YIMWqr4wOM.~bV4HOPFmO'] }),
  ),
  redirectUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      jsonSchemaExamples: [['http://localhost:3000/auth/callback/ory']],
    }),
  ),
  grantTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      jsonSchemaExamples: [['authorization_code', 'refresh_token']],
    }),
  ),
  responseTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['code', 'id_token']] }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['offline_access openid email'] }),
  ),
  audience: Schema.optionalKey(Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [[]] })),
  policyUri: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
  allowedCorsOrigins: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [[]] }),
  ),
  tosUri: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
  clientUri: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
  logoUri: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
  tokenEndpointAuthMethod: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['client_secret_post'] }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2025-02-24T08:14:40Z'] }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2025-02-24T08:14:40.362463Z'] }),
  ),
  postLogoutRedirectUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['http://localhost:3000']] }),
  ),
  metadata: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: [{}] })),
  authorizationCodeGrantAccessTokenLifespan: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1h0m0s'] }),
  ),
  authorizationCodeGrantIdTokenLifespan: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1h0m0s'] }),
  ),
  authorizationCodeGrantRefreshTokenLifespan: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1h0m0s'] }),
  ),
  clientCredentialsGrantAccessTokenLifespan: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1h0m0s'] }),
  ),
  implicitGrantAccessTokenLifespan: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1h0m0s'] }),
  ),
  implicitGrantIdTokenLifespan: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1h0m0s'] }),
  ),
  refreshTokenGrantIdTokenLifespan: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1h0m0s'] }),
  ),
  refreshTokenGrantAccessTokenLifespan: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1h0m0s'] }),
  ),
  refreshTokenGrantRefreshTokenLifespan: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1h0m0s'] }),
  ),
  enableRefreshTokenRotation: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  ),
})

export type OauthClientSchema = Schema.Schema.Type<typeof OauthClientSchema>

export const UserMetadataSchema = Schema.Struct({}).annotate({
  description: 'should be a JSON object (not a JSON literal nor an array)',
  jsonSchemaExamples: [
    { preferences: { theme: 'dark' }, notifications: { email: true }, todos: ['example'] },
  ],
})

export type UserMetadataSchema = Schema.Schema.Type<typeof UserMetadataSchema>

export const UserMetadataUpdateSchema = Schema.Struct({}).annotate({
  description: 'should be a JSON object (not a JSON literal nor an array)',
  jsonSchemaExamples: [{ notifications: { sms: true }, todos: null }],
})

export type UserMetadataUpdateSchema = Schema.Schema.Type<typeof UserMetadataUpdateSchema>

export const UserDataInJWTSchema = Schema.Struct({}).annotate({
  description: 'should be a JSON object (not a JSON literal nor an array)',
  jsonSchemaExamples: [{ test: 123 }],
})

export type UserDataInJWTSchema = Schema.Schema.Type<typeof UserDataInJWTSchema>

export const UserDataInDatabaseSchema = Schema.Struct({}).annotate({
  description: 'should be a JSON object (not a JSON literal nor an array)',
  jsonSchemaExamples: [{ test: 123 }],
})

export type UserDataInDatabaseSchema = Schema.Schema.Type<typeof UserDataInDatabaseSchema>

export const EnableAntiCsrfSchema = Schema.Boolean.annotate({ jsonSchemaExamples: [false] })

export type EnableAntiCsrfSchema = Schema.Schema.Type<typeof EnableAntiCsrfSchema>

export const HandleSchema = Schema.String.annotate({
  jsonSchemaExamples: ['68en6gd6-865b-4af6-ba00-96e5c153257d'],
})

export type HandleSchema = Schema.Schema.Type<typeof HandleSchema>

export const MessageSchema = Schema.String.annotate({ jsonSchemaExamples: ['Error Message'] })

export type MessageSchema = Schema.Schema.Type<typeof MessageSchema>

export const SessionSchema = Schema.Struct({
  handle: Schema.optionalKey(HandleSchema),
  userId: Schema.optionalKey(UserIdSchema),
  userDataInJWT: Schema.optionalKey(UserDataInJWTSchema),
  tenantId: Schema.optionalKey(TenantIdSchema),
  recipeUserId: Schema.optionalKey(UserIdSchema),
})

export type SessionSchema = Schema.Schema.Type<typeof SessionSchema>

export const ExpirySchema = Schema.Number.annotate({ jsonSchemaExamples: [1637262633029] })

export type ExpirySchema = Schema.Schema.Type<typeof ExpirySchema>

export const TimeCreatedSchema = Schema.Number.annotate({ jsonSchemaExamples: [1637262633029] })

export type TimeCreatedSchema = Schema.Schema.Type<typeof TimeCreatedSchema>

export const CookieInfoSchema = Schema.Struct({
  token: Schema.optionalKey(TokenSchema),
  expiry: Schema.optionalKey(ExpirySchema),
  createdTime: Schema.optionalKey(TimeCreatedSchema),
})

export type CookieInfoSchema = Schema.Schema.Type<typeof CookieInfoSchema>

export const SessionHandlesSchema = Schema.Array(HandleSchema)

export type SessionHandlesSchema = Schema.Schema.Type<typeof SessionHandlesSchema>

export const CreateJWTPayloadSchema = Schema.Struct({}).annotate({
  description: 'The payload of the JWT, should be a JSON object.',
  jsonSchemaExamples: [{ 'custom-claim': '' }],
})

export type CreateJWTPayloadSchema = Schema.Schema.Type<typeof CreateJWTPayloadSchema>

export const CreateJWTAlgorithmSchema = Schema.Literal('RS256').annotate({
  description: 'The algorithm to use when creating the JWT.',
})

export type CreateJWTAlgorithmSchema = Schema.Schema.Type<typeof CreateJWTAlgorithmSchema>

export const JwksDomainSchema = Schema.String.annotate({
  description: 'This is used as the value for the issuer claim in the JWT payload.',
  jsonSchemaExamples: ['https://api.test.com/'],
})

export type JwksDomainSchema = Schema.Schema.Type<typeof JwksDomainSchema>

export const JwtValiditySchema = Schema.Number.annotate({
  description: 'Duration in seconds, used to calculate JWT expiry',
  jsonSchemaExamples: [86400],
})

export type JwtValiditySchema = Schema.Schema.Type<typeof JwtValiditySchema>

export const JwkSchema = Schema.Struct({
  alg: Schema.optionalKey(CreateJWTAlgorithmSchema),
  kty: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RSA'] })),
  use: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['sig'] })),
  kid: Schema.optionalKey(Schema.String.annotate({ description: 'Unique identifier for the JWK' })),
  x5c: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'X.509 Certificate Chain' }),
  ),
}).annotate({ description: 'A JWK that can be used to verify a JWT' })

export type JwkSchema = Schema.Schema.Type<typeof JwkSchema>

export const UnauthorisedResponseSchema = Schema.Literal('UNAUTHORISED')

export type UnauthorisedResponseSchema = Schema.Schema.Type<typeof UnauthorisedResponseSchema>

export const UnauthorisedMessageResponseSchema = Schema.Struct({
  status: Schema.optionalKey(UnauthorisedResponseSchema),
  message: Schema.optionalKey(MessageSchema),
})

export type UnauthorisedMessageResponseSchema = Schema.Schema.Type<
  typeof UnauthorisedMessageResponseSchema
>

export const HelloResponseSchema = Schema.Literal('Hello')

export type HelloResponseSchema = Schema.Schema.Type<typeof HelloResponseSchema>

export const StatusOKResponseSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.Literal('OK')),
})

export type StatusOKResponseSchema = Schema.Schema.Type<typeof StatusOKResponseSchema>

export const WrongCredentialsResponseSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.Literal('WRONG_CREDENTIALS_ERROR')),
})

export type WrongCredentialsResponseSchema = Schema.Schema.Type<
  typeof WrongCredentialsResponseSchema
>

export const UnknownUserIdResponseSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.Literal('UNKNOWN_USER_ID_ERROR')),
})

export type UnknownUserIdResponseSchema = Schema.Schema.Type<typeof UnknownUserIdResponseSchema>

export const UnknownRoleResponseSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.Literal('UNKNOWN_ROLE_ERROR')),
})

export type UnknownRoleResponseSchema = Schema.Schema.Type<typeof UnknownRoleResponseSchema>

export const TokenTheftResponseSchema = Schema.Literal('TOKEN_THEFT_DETECTED')

export type TokenTheftResponseSchema = Schema.Schema.Type<typeof TokenTheftResponseSchema>

export const TryRefreshTokenResponseSchema = Schema.Literal('TRY_REFRESH_TOKEN')

export type TryRefreshTokenResponseSchema = Schema.Schema.Type<typeof TryRefreshTokenResponseSchema>

export const InternalErrorSchema = Schema.Literal('Internal Error')

export type InternalErrorSchema = Schema.Schema.Type<typeof InternalErrorSchema>

export const NotFoundSchema = Schema.Literal('Not Found')

export type NotFoundSchema = Schema.Schema.Type<typeof NotFoundSchema>

export const MethodNotSupportedSchema = Schema.Literal('Method not supported')

export type MethodNotSupportedSchema = Schema.Schema.Type<typeof MethodNotSupportedSchema>

export const InvalidJSONSchema = Schema.String

export type InvalidJSONSchema = Schema.Schema.Type<typeof InvalidJSONSchema>

export const RequestUnauthorisedSchema = Schema.Literal('Invalid API key')

export type RequestUnauthorisedSchema = Schema.Schema.Type<typeof RequestUnauthorisedSchema>

export const LicenseErrorSchema = Schema.Literal('License Error')

export type LicenseErrorSchema = Schema.Schema.Type<typeof LicenseErrorSchema>

export const ThirdPartyProviderConfigSchema = Schema.Struct({
  thirdPartyId: Schema.String,
  name: Schema.optionalKey(Schema.String),
  clients: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        clientType: Schema.optionalKey(Schema.String),
        clientId: Schema.optionalKey(Schema.String),
        clientSecret: Schema.optionalKey(Schema.String),
        scope: Schema.optionalKey(Schema.Array(Schema.String)),
        forcePKCE: Schema.optionalKey(Schema.Boolean),
        additionalConfig: Schema.optionalKey(Schema.Struct({})),
      }),
    ),
  ),
  authorizationEndpoint: Schema.optionalKey(Schema.String),
  authorizationEndpointQueryParams: Schema.optionalKey(Schema.Struct({})),
  tokenEndpoint: Schema.optionalKey(Schema.String),
  tokenEndpointBodyParams: Schema.optionalKey(Schema.Struct({})),
  userInfoEndpoint: Schema.optionalKey(Schema.String),
  userInfoEndpointQueryParams: Schema.optionalKey(Schema.Struct({})),
  userInfoEndpointHeaders: Schema.optionalKey(Schema.Struct({})),
  jwksURI: Schema.optionalKey(Schema.String),
  oidcDiscoveryEndpoint: Schema.optionalKey(Schema.String),
  requireEmail: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  userInfoMap: Schema.optionalKey(
    Schema.Struct({
      fromIdTokenPayload: Schema.optionalKey(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          emailVerified: Schema.optionalKey(Schema.String),
        }),
      ),
      fromUserInfoAPI: Schema.optionalKey(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          emailVerified: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
})

export type ThirdPartyProviderConfigSchema = Schema.Schema.Type<
  typeof ThirdPartyProviderConfigSchema
>

export const FirstFactorsSchema = Schema.Array(
  Schema.String.annotate({ jsonSchemaExamples: ['emailpassword'] }),
)

export type FirstFactorsSchema = Schema.Schema.Type<typeof FirstFactorsSchema>

export const RequiredSecondaryFactorsSchema = Schema.Array(
  Schema.String.annotate({ jsonSchemaExamples: ['otp-phone'] }),
)

export type RequiredSecondaryFactorsSchema = Schema.Schema.Type<
  typeof RequiredSecondaryFactorsSchema
>

export const TenantInputSchema = Schema.Struct({
  emailPasswordEnabled: Schema.optionalKey(Schema.Boolean),
  thirdPartyEnabled: Schema.optionalKey(Schema.Boolean),
  passwordlessEnabled: Schema.optionalKey(Schema.Boolean),
  firstFactors: Schema.optionalKey(FirstFactorsSchema),
  requiredSecondaryFactors: Schema.optionalKey(RequiredSecondaryFactorsSchema),
  coreConfig: Schema.optionalKey(Schema.Struct({})),
})

export type TenantInputSchema = Schema.Schema.Type<typeof TenantInputSchema>

export const TenantInputV2Schema = Schema.Struct({
  firstFactors: Schema.optionalKey(FirstFactorsSchema),
  requiredSecondaryFactors: Schema.optionalKey(RequiredSecondaryFactorsSchema),
  coreConfig: Schema.optionalKey(Schema.Struct({})),
})

export type TenantInputV2Schema = Schema.Schema.Type<typeof TenantInputV2Schema>

export const TenantConfigSchema = Schema.Struct({
  tenantId: TenantIdSchema,
  emailPassword: Schema.Struct({ enabled: Schema.Boolean }),
  thirdParty: Schema.Struct({
    enabled: Schema.Boolean,
    providers: Schema.optionalKey(Schema.Array(ThirdPartyProviderConfigSchema)),
  }),
  passwordless: Schema.Struct({ enabled: Schema.Boolean }),
  firstFactors: Schema.optionalKey(FirstFactorsSchema),
  requiredSecondaryFactors: Schema.optionalKey(RequiredSecondaryFactorsSchema),
  coreConfig: Schema.Struct({}),
})

export type TenantConfigSchema = Schema.Schema.Type<typeof TenantConfigSchema>

export const TenantConfigV2Schema = Schema.Struct({
  tenantId: TenantIdSchema,
  thirdParty: Schema.Struct({
    providers: Schema.optionalKey(Schema.Array(ThirdPartyProviderConfigSchema)),
  }),
  firstFactors: Schema.optionalKey(FirstFactorsSchema),
  requiredSecondaryFactors: Schema.optionalKey(RequiredSecondaryFactorsSchema),
  coreConfig: Schema.Struct({}),
})

export type TenantConfigV2Schema = Schema.Schema.Type<typeof TenantConfigV2Schema>

export const OauthErrorSchema = Schema.Struct({
  status: Schema.Literal('OAUTH_ERROR'),
  error: Schema.String,
  errorDescription: Schema.String,
  statusCode: Schema.Number.check(Schema.isInt()),
})

export type OauthErrorSchema = Schema.Schema.Type<typeof OauthErrorSchema>
