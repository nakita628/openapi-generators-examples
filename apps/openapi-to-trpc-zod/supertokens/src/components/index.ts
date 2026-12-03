import * as z from 'zod'

export const UserIdSchema = z.string().meta({ examples: ['fa7a0841-b533-4478-95533-0fde890c3483'] })

export type UserIdSchema = z.infer<typeof UserIdSchema>

export const TenantIdSchema = z.string().meta({ examples: ['customer1'] })

export type TenantIdSchema = z.infer<typeof TenantIdSchema>

export const TimeJoinedSchema = z.number().meta({ examples: [1623918032231] })

export type TimeJoinedSchema = z.infer<typeof TimeJoinedSchema>

export const EmailSchema = z.string().meta({ examples: ['johndoe@gmail.com'] })

export type EmailSchema = z.infer<typeof EmailSchema>

export const PhoneNumberSchema = z.string().meta({ examples: ['+14155552671'] })

export type PhoneNumberSchema = z.infer<typeof PhoneNumberSchema>

export const ThirdPartyIdSchema = z.string().meta({ examples: ['google'] })

export type ThirdPartyIdSchema = z.infer<typeof ThirdPartyIdSchema>

export const ThirdPartyUserIdSchema = z.string().meta({ examples: [106347997792363870000] })

export type ThirdPartyUserIdSchema = z.infer<typeof ThirdPartyUserIdSchema>

export const RecipeIdSchema = z.enum(['emailpassword', 'passwordless', 'thirdparty'])

export type RecipeIdSchema = z.infer<typeof RecipeIdSchema>

export const AuthRecipeUserSchema = z.object({
  id: UserIdSchema.exactOptional(),
  isPrimaryUser: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  tenantIds: z.array(TenantIdSchema).exactOptional(),
  timeJoined: TimeJoinedSchema.exactOptional(),
  emails: z.array(EmailSchema).exactOptional(),
  phoneNumbers: z.array(PhoneNumberSchema).exactOptional(),
  thirdParty: z
    .array(
      z.object({
        id: ThirdPartyIdSchema.exactOptional(),
        userId: ThirdPartyUserIdSchema.exactOptional(),
      }),
    )
    .exactOptional(),
  loginMethods: z
    .array(
      z.object({
        tenantIds: z.array(TenantIdSchema).exactOptional(),
        recipeUserId: UserIdSchema.exactOptional(),
        verified: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        timeJoined: TimeJoinedSchema.exactOptional(),
        recipeId: RecipeIdSchema.exactOptional(),
        email: EmailSchema.exactOptional(),
        phoneNumber: PhoneNumberSchema.exactOptional(),
        thirdParty: z
          .object({
            id: ThirdPartyIdSchema.exactOptional(),
            userId: ThirdPartyUserIdSchema.exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type AuthRecipeUserSchema = z.infer<typeof AuthRecipeUserSchema>

export const TokenSchema = z.string().meta({ examples: ['ZTRiOTBjNz...jI5MTZlODkxw'] })

export type TokenSchema = z.infer<typeof TokenSchema>

export const EmailVerificationVerifyTokenRequestSchema = z.object({
  userId: UserIdSchema.exactOptional(),
  email: EmailSchema.exactOptional(),
})

export type EmailVerificationVerifyTokenRequestSchema = z.infer<
  typeof EmailVerificationVerifyTokenRequestSchema
>

export const IsVerifiedSchema = z.boolean().meta({ examples: [true] })

export type IsVerifiedSchema = z.infer<typeof IsVerifiedSchema>

export const ThirdPartyEmailSchema = z.object({
  id: EmailSchema.exactOptional(),
  isVerified: IsVerifiedSchema.exactOptional(),
})

export type ThirdPartyEmailSchema = z.infer<typeof ThirdPartyEmailSchema>

export const PasswordSchema = z.string().meta({ examples: ['password123'] })

export type PasswordSchema = z.infer<typeof PasswordSchema>

export const RoleSchema = z.string().meta({ examples: ['admin'] })

export type RoleSchema = z.infer<typeof RoleSchema>

export const PaginationTokenSchema = z
  .string()
  .meta({ examples: ['ZmE3YTA4ND...OzE2MjM5MTgwMzIyMzE='] })

export type PaginationTokenSchema = z.infer<typeof PaginationTokenSchema>

export const CodeIdSchema = z
  .string()
  .meta({
    description: 'Uniquely identifies a code',
    examples: ['QZ0Mx9zG9cfqNXmPI0I/67r9bpKghUBDQZeMMbayi+I='],
  })

export type CodeIdSchema = z.infer<typeof CodeIdSchema>

export const DeviceIdSchema = z
  .string()
  .meta({
    description:
      'A random identifier that should be stored on the device that started the sign in process.',
    examples: ['TU/52WOcktSv99zqaAZuWJG9BSoS0aRLfCbep8rFEwk='],
  })

export type DeviceIdSchema = z.infer<typeof DeviceIdSchema>

export const PreAuthSessionIdSchema = z
  .string()
  .meta({
    description: 'A random identifier that can be used to identify the login attempt/device.',
    examples: ['kFmkPQEAJtACiT2w/K8fndEuNm+XozJXSZSlWEr+iGs='],
  })

export type PreAuthSessionIdSchema = z.infer<typeof PreAuthSessionIdSchema>

export const UserInputCodeSchema = z
  .string()
  .meta({
    description: 'This can be used to authenticate the user when paired with the deviceId',
    examples: [456123],
  })

export type UserInputCodeSchema = z.infer<typeof UserInputCodeSchema>

export const LinkCodeSchema = z
  .string()
  .meta({
    description: 'URL-safe string that can be used to authenticate the user, without the deviceId',
    examples: ['b10lbT_SnDC4flA6Fn7pE5TtG5k5NfigLef4QMBeGA8'],
  })

export type LinkCodeSchema = z.infer<typeof LinkCodeSchema>

export const CodeLifetimeSchema = z
  .number()
  .meta({ description: 'The maximum lifetime of the code in milliseconds', examples: [900000] })

export type CodeLifetimeSchema = z.infer<typeof CodeLifetimeSchema>

export const StatusOKSchema = z.literal('OK')

export type StatusOKSchema = z.infer<typeof StatusOKSchema>

export const OauthClientSchema = z.object({
  clientId: z
    .string()
    .meta({ examples: ['stcl_c6dd9189-33b8-4ec0-8aea-a0ffdaf75fcb'] })
    .exactOptional(),
  clientName: z
    .string()
    .meta({ examples: ['Hello'] })
    .exactOptional(),
  clientSecret: z
    .string()
    .meta({ examples: ['T98n1YIMWqr4wOM.~bV4HOPFmO'] })
    .exactOptional(),
  redirectUris: z
    .array(z.string())
    .meta({ examples: [['http://localhost:3000/auth/callback/ory']] })
    .exactOptional(),
  grantTypes: z
    .array(z.string())
    .meta({ examples: [['authorization_code', 'refresh_token']] })
    .exactOptional(),
  responseTypes: z
    .array(z.string())
    .meta({ examples: [['code', 'id_token']] })
    .exactOptional(),
  scope: z
    .string()
    .meta({ examples: ['offline_access openid email'] })
    .exactOptional(),
  audience: z
    .array(z.string())
    .meta({ examples: [[]] })
    .exactOptional(),
  policyUri: z
    .string()
    .meta({ examples: [''] })
    .exactOptional(),
  allowedCorsOrigins: z
    .array(z.string())
    .meta({ examples: [[]] })
    .exactOptional(),
  tosUri: z
    .string()
    .meta({ examples: [''] })
    .exactOptional(),
  clientUri: z
    .string()
    .meta({ examples: [''] })
    .exactOptional(),
  logoUri: z
    .string()
    .meta({ examples: [''] })
    .exactOptional(),
  tokenEndpointAuthMethod: z
    .string()
    .meta({ examples: ['client_secret_post'] })
    .exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ examples: ['2025-02-24T08:14:40Z'] })
    .exactOptional(),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ examples: ['2025-02-24T08:14:40.362463Z'] })
    .exactOptional(),
  postLogoutRedirectUris: z
    .array(z.string())
    .meta({ examples: [['http://localhost:3000']] })
    .exactOptional(),
  metadata: z
    .any()
    .meta({ examples: [{}] })
    .exactOptional(),
  authorizationCodeGrantAccessTokenLifespan: z
    .string()
    .nullable()
    .meta({ examples: ['1h0m0s'] })
    .exactOptional(),
  authorizationCodeGrantIdTokenLifespan: z
    .string()
    .nullable()
    .meta({ examples: ['1h0m0s'] })
    .exactOptional(),
  authorizationCodeGrantRefreshTokenLifespan: z
    .string()
    .nullable()
    .meta({ examples: ['1h0m0s'] })
    .exactOptional(),
  clientCredentialsGrantAccessTokenLifespan: z
    .string()
    .nullable()
    .meta({ examples: ['1h0m0s'] })
    .exactOptional(),
  implicitGrantAccessTokenLifespan: z
    .string()
    .nullable()
    .meta({ examples: ['1h0m0s'] })
    .exactOptional(),
  implicitGrantIdTokenLifespan: z
    .string()
    .nullable()
    .meta({ examples: ['1h0m0s'] })
    .exactOptional(),
  refreshTokenGrantIdTokenLifespan: z
    .string()
    .nullable()
    .meta({ examples: ['1h0m0s'] })
    .exactOptional(),
  refreshTokenGrantAccessTokenLifespan: z
    .string()
    .nullable()
    .meta({ examples: ['1h0m0s'] })
    .exactOptional(),
  refreshTokenGrantRefreshTokenLifespan: z
    .string()
    .nullable()
    .meta({ examples: ['1h0m0s'] })
    .exactOptional(),
  enableRefreshTokenRotation: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
})

export type OauthClientSchema = z.infer<typeof OauthClientSchema>

export const UserMetadataSchema = z
  .object({})
  .meta({
    description: 'should be a JSON object (not a JSON literal nor an array)',
    examples: [
      { preferences: { theme: 'dark' }, notifications: { email: true }, todos: ['example'] },
    ],
  })

export type UserMetadataSchema = z.infer<typeof UserMetadataSchema>

export const UserMetadataUpdateSchema = z
  .object({})
  .meta({
    description: 'should be a JSON object (not a JSON literal nor an array)',
    examples: [{ notifications: { sms: true }, todos: null }],
  })

export type UserMetadataUpdateSchema = z.infer<typeof UserMetadataUpdateSchema>

export const UserDataInJWTSchema = z
  .object({})
  .meta({
    description: 'should be a JSON object (not a JSON literal nor an array)',
    examples: [{ test: 123 }],
  })

export type UserDataInJWTSchema = z.infer<typeof UserDataInJWTSchema>

export const UserDataInDatabaseSchema = z
  .object({})
  .meta({
    description: 'should be a JSON object (not a JSON literal nor an array)',
    examples: [{ test: 123 }],
  })

export type UserDataInDatabaseSchema = z.infer<typeof UserDataInDatabaseSchema>

export const EnableAntiCsrfSchema = z.boolean().meta({ examples: [false] })

export type EnableAntiCsrfSchema = z.infer<typeof EnableAntiCsrfSchema>

export const HandleSchema = z.string().meta({ examples: ['68en6gd6-865b-4af6-ba00-96e5c153257d'] })

export type HandleSchema = z.infer<typeof HandleSchema>

export const MessageSchema = z.string().meta({ examples: ['Error Message'] })

export type MessageSchema = z.infer<typeof MessageSchema>

export const SessionSchema = z.object({
  handle: HandleSchema.exactOptional(),
  userId: UserIdSchema.exactOptional(),
  userDataInJWT: UserDataInJWTSchema.exactOptional(),
  tenantId: TenantIdSchema.exactOptional(),
  recipeUserId: UserIdSchema.exactOptional(),
})

export type SessionSchema = z.infer<typeof SessionSchema>

export const ExpirySchema = z.number().meta({ examples: [1637262633029] })

export type ExpirySchema = z.infer<typeof ExpirySchema>

export const TimeCreatedSchema = z.number().meta({ examples: [1637262633029] })

export type TimeCreatedSchema = z.infer<typeof TimeCreatedSchema>

export const CookieInfoSchema = z.object({
  token: TokenSchema.exactOptional(),
  expiry: ExpirySchema.exactOptional(),
  createdTime: TimeCreatedSchema.exactOptional(),
})

export type CookieInfoSchema = z.infer<typeof CookieInfoSchema>

export const SessionHandlesSchema = z.array(HandleSchema)

export type SessionHandlesSchema = z.infer<typeof SessionHandlesSchema>

export const CreateJWTPayloadSchema = z
  .object({})
  .meta({
    description: 'The payload of the JWT, should be a JSON object.',
    examples: [{ 'custom-claim': '' }],
  })

export type CreateJWTPayloadSchema = z.infer<typeof CreateJWTPayloadSchema>

export const CreateJWTAlgorithmSchema = z
  .literal('RS256')
  .meta({ description: 'The algorithm to use when creating the JWT.' })

export type CreateJWTAlgorithmSchema = z.infer<typeof CreateJWTAlgorithmSchema>

export const JwksDomainSchema = z
  .string()
  .meta({
    description: 'This is used as the value for the issuer claim in the JWT payload.',
    examples: ['https://api.test.com/'],
  })

export type JwksDomainSchema = z.infer<typeof JwksDomainSchema>

export const JwtValiditySchema = z
  .number()
  .meta({ description: 'Duration in seconds, used to calculate JWT expiry', examples: [86400] })

export type JwtValiditySchema = z.infer<typeof JwtValiditySchema>

export const JwkSchema = z
  .object({
    alg: CreateJWTAlgorithmSchema.exactOptional(),
    kty: z
      .string()
      .meta({ examples: ['RSA'] })
      .exactOptional(),
    use: z
      .string()
      .meta({ examples: ['sig'] })
      .exactOptional(),
    kid: z.string().meta({ description: 'Unique identifier for the JWK' }).exactOptional(),
    x5c: z.array(z.string()).meta({ description: 'X.509 Certificate Chain' }).exactOptional(),
  })
  .meta({ description: 'A JWK that can be used to verify a JWT' })

export type JwkSchema = z.infer<typeof JwkSchema>

export const UnauthorisedResponseSchema = z.literal('UNAUTHORISED')

export type UnauthorisedResponseSchema = z.infer<typeof UnauthorisedResponseSchema>

export const UnauthorisedMessageResponseSchema = z.object({
  status: UnauthorisedResponseSchema.exactOptional(),
  message: MessageSchema.exactOptional(),
})

export type UnauthorisedMessageResponseSchema = z.infer<typeof UnauthorisedMessageResponseSchema>

export const HelloResponseSchema = z.literal('Hello')

export type HelloResponseSchema = z.infer<typeof HelloResponseSchema>

export const StatusOKResponseSchema = z.object({ status: z.literal('OK').exactOptional() })

export type StatusOKResponseSchema = z.infer<typeof StatusOKResponseSchema>

export const WrongCredentialsResponseSchema = z.object({
  status: z.literal('WRONG_CREDENTIALS_ERROR').exactOptional(),
})

export type WrongCredentialsResponseSchema = z.infer<typeof WrongCredentialsResponseSchema>

export const UnknownUserIdResponseSchema = z.object({
  status: z.literal('UNKNOWN_USER_ID_ERROR').exactOptional(),
})

export type UnknownUserIdResponseSchema = z.infer<typeof UnknownUserIdResponseSchema>

export const UnknownRoleResponseSchema = z.object({
  status: z.literal('UNKNOWN_ROLE_ERROR').exactOptional(),
})

export type UnknownRoleResponseSchema = z.infer<typeof UnknownRoleResponseSchema>

export const TokenTheftResponseSchema = z.literal('TOKEN_THEFT_DETECTED')

export type TokenTheftResponseSchema = z.infer<typeof TokenTheftResponseSchema>

export const TryRefreshTokenResponseSchema = z.literal('TRY_REFRESH_TOKEN')

export type TryRefreshTokenResponseSchema = z.infer<typeof TryRefreshTokenResponseSchema>

export const InternalErrorSchema = z.literal('Internal Error')

export type InternalErrorSchema = z.infer<typeof InternalErrorSchema>

export const NotFoundSchema = z.literal('Not Found')

export type NotFoundSchema = z.infer<typeof NotFoundSchema>

export const MethodNotSupportedSchema = z.literal('Method not supported')

export type MethodNotSupportedSchema = z.infer<typeof MethodNotSupportedSchema>

export const InvalidJSONSchema = z.string()

export type InvalidJSONSchema = z.infer<typeof InvalidJSONSchema>

export const RequestUnauthorisedSchema = z.literal('Invalid API key')

export type RequestUnauthorisedSchema = z.infer<typeof RequestUnauthorisedSchema>

export const LicenseErrorSchema = z.literal('License Error')

export type LicenseErrorSchema = z.infer<typeof LicenseErrorSchema>

export const ThirdPartyProviderConfigSchema = z.object({
  thirdPartyId: z.string(),
  name: z.string().exactOptional(),
  clients: z
    .array(
      z.object({
        clientType: z.string().exactOptional(),
        clientId: z.string().exactOptional(),
        clientSecret: z.string().exactOptional(),
        scope: z.array(z.string()).exactOptional(),
        forcePKCE: z.boolean().exactOptional(),
        additionalConfig: z.object({}).exactOptional(),
      }),
    )
    .exactOptional(),
  authorizationEndpoint: z.string().exactOptional(),
  authorizationEndpointQueryParams: z.object({}).exactOptional(),
  tokenEndpoint: z.string().exactOptional(),
  tokenEndpointBodyParams: z.object({}).exactOptional(),
  userInfoEndpoint: z.string().exactOptional(),
  userInfoEndpointQueryParams: z.object({}).exactOptional(),
  userInfoEndpointHeaders: z.object({}).exactOptional(),
  jwksURI: z.string().exactOptional(),
  oidcDiscoveryEndpoint: z.string().exactOptional(),
  requireEmail: z.boolean().default(true).exactOptional(),
  userInfoMap: z
    .object({
      fromIdTokenPayload: z
        .object({
          userId: z.string().exactOptional(),
          email: z.string().exactOptional(),
          emailVerified: z.string().exactOptional(),
        })
        .exactOptional(),
      fromUserInfoAPI: z
        .object({
          userId: z.string().exactOptional(),
          email: z.string().exactOptional(),
          emailVerified: z.string().exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ThirdPartyProviderConfigSchema = z.infer<typeof ThirdPartyProviderConfigSchema>

export const FirstFactorsSchema = z.array(z.string().meta({ examples: ['emailpassword'] }))

export type FirstFactorsSchema = z.infer<typeof FirstFactorsSchema>

export const RequiredSecondaryFactorsSchema = z.array(z.string().meta({ examples: ['otp-phone'] }))

export type RequiredSecondaryFactorsSchema = z.infer<typeof RequiredSecondaryFactorsSchema>

export const TenantInputSchema = z.object({
  emailPasswordEnabled: z.boolean().exactOptional(),
  thirdPartyEnabled: z.boolean().exactOptional(),
  passwordlessEnabled: z.boolean().exactOptional(),
  firstFactors: FirstFactorsSchema.exactOptional(),
  requiredSecondaryFactors: RequiredSecondaryFactorsSchema.exactOptional(),
  coreConfig: z.object({}).exactOptional(),
})

export type TenantInputSchema = z.infer<typeof TenantInputSchema>

export const TenantInputV2Schema = z.object({
  firstFactors: FirstFactorsSchema.exactOptional(),
  requiredSecondaryFactors: RequiredSecondaryFactorsSchema.exactOptional(),
  coreConfig: z.object({}).exactOptional(),
})

export type TenantInputV2Schema = z.infer<typeof TenantInputV2Schema>

export const TenantConfigSchema = z.object({
  tenantId: TenantIdSchema,
  emailPassword: z.object({ enabled: z.boolean() }),
  thirdParty: z.object({
    enabled: z.boolean(),
    providers: z.array(ThirdPartyProviderConfigSchema).exactOptional(),
  }),
  passwordless: z.object({ enabled: z.boolean() }),
  firstFactors: FirstFactorsSchema.exactOptional(),
  requiredSecondaryFactors: RequiredSecondaryFactorsSchema.exactOptional(),
  coreConfig: z.object({}),
})

export type TenantConfigSchema = z.infer<typeof TenantConfigSchema>

export const TenantConfigV2Schema = z.object({
  tenantId: TenantIdSchema,
  thirdParty: z.object({ providers: z.array(ThirdPartyProviderConfigSchema).exactOptional() }),
  firstFactors: FirstFactorsSchema.exactOptional(),
  requiredSecondaryFactors: RequiredSecondaryFactorsSchema.exactOptional(),
  coreConfig: z.object({}),
})

export type TenantConfigV2Schema = z.infer<typeof TenantConfigV2Schema>

export const OauthErrorSchema = z.object({
  status: z.literal('OAUTH_ERROR'),
  error: z.string(),
  errorDescription: z.string(),
  statusCode: z.int(),
})

export type OauthErrorSchema = z.infer<typeof OauthErrorSchema>
