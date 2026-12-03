import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'

export const ZonedDateTimeSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))
  .annotate({
    description:
      'The number of milliseconds since the unix epoch: January 1, 1970 00:00:00 UTC. This value is always in UTC.',
    jsonSchemaExamples: ['1659380719000'],
  })

export type ZonedDateTimeSchema = Schema.Schema.Type<typeof ZonedDateTimeSchema>

export const APIKeyMetaDataSchema = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type APIKeyMetaDataSchema = Schema.Schema.Type<typeof APIKeyMetaDataSchema>

export const APIKeyPermissionsSchema = Schema.Struct({
  endpoints: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.Unknown).check(Schema.isUnique())),
  ),
})

export type APIKeyPermissionsSchema = Schema.Schema.Type<typeof APIKeyPermissionsSchema>

export const APIKeySchema = Schema.Struct({
  expirationInstant: Schema.optionalKey(ZonedDateTimeSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  ipAccessControlListId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  key: Schema.optionalKey(Schema.String),
  keyManager: Schema.optionalKey(Schema.Boolean),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  metaData: Schema.optionalKey(APIKeyMetaDataSchema),
  name: Schema.optionalKey(Schema.String),
  permissions: Schema.optionalKey(APIKeyPermissionsSchema),
  retrievable: Schema.optionalKey(Schema.Boolean),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: 'domain POJO to represent AuthenticationKey' })

export type APIKeySchema = Schema.Schema.Type<typeof APIKeySchema>

export const APIKeyRequestSchema = Schema.Struct({
  apiKey: Schema.optionalKey(APIKeySchema),
  sourceKeyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: 'Authentication key request object.' })

export type APIKeyRequestSchema = Schema.Schema.Type<typeof APIKeyRequestSchema>

export const APIKeyResponseSchema = Schema.Struct({
  apiKey: Schema.optionalKey(APIKeySchema),
}).annotate({ description: 'Authentication key response object.' })

export type APIKeyResponseSchema = Schema.Schema.Type<typeof APIKeyResponseSchema>

export const TokenTypeSchema = Schema.Literals(['Bearer', 'MAC', 'DPoP']).annotate({
  description:
    '<ul>  <li>Bearer Token type as defined by <a href="https:tools.ietf.orghtmlrfc6750">RFC 6750<a>.<li>  <li>MAC Token type as referenced by <a href="https:tools.ietf.orghtmlrfc6749">RFC 6749<a> and  <a href="https:tools.ietf.orghtmldraft-ietf-oauth-v2-http-mac-05">  Draft RFC on OAuth 2.0 Message Authentication Code (MAC) Tokens<a>  <li>  <li>DPoP Token type as defined by <a href="https:datatracker.ietf.orgdochtmlrfc9449">RFC 9449<a><li>  <ul>',
})

export type TokenTypeSchema = Schema.Schema.Type<typeof TokenTypeSchema>

export const AccessTokenSchema = Schema.Struct({
  expires_in: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id_token: Schema.optionalKey(Schema.String),
  issued_token_type: Schema.optionalKey(Schema.String),
  refresh_token: Schema.optionalKey(Schema.String),
  refresh_token_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  scope: Schema.optionalKey(Schema.String),
  access_token: Schema.optionalKey(Schema.String),
  token_type: Schema.optionalKey(TokenTypeSchema),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: '' })

export type AccessTokenSchema = Schema.Schema.Type<typeof AccessTokenSchema>

export const AccessTokenIntrospectRequestSchema = Schema.Struct({
  client_id: Schema.optionalKey(Schema.String),
  tenantId: Schema.optionalKey(Schema.String),
  token: Schema.optionalKey(Schema.String),
  token_type_hint: Schema.optionalKey(Schema.String),
}).annotate({ description: 'The request object for introspecting an access token.' })

export type AccessTokenIntrospectRequestSchema = Schema.Schema.Type<
  typeof AccessTokenIntrospectRequestSchema
>

export const ActionDataSchema = Schema.Struct({
  actioneeUserId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  actionerUserId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  applicationIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  comment: Schema.optionalKey(Schema.String),
  emailUser: Schema.optionalKey(Schema.Boolean),
  expiry: Schema.optionalKey(ZonedDateTimeSchema),
  notifyUser: Schema.optionalKey(Schema.Boolean),
  option: Schema.optionalKey(Schema.String),
  reasonId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userActionId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type ActionDataSchema = Schema.Schema.Type<typeof ActionDataSchema>

export const LocationSchema = Schema.Struct({
  city: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  latitude: Schema.optionalKey(Schema.Number),
  longitude: Schema.optionalKey(Schema.Number),
  region: Schema.optionalKey(Schema.String),
  zipcode: Schema.optionalKey(Schema.String),
  displayString: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'Location information. Useful for IP addresses and other displayable data objects.',
})

export type LocationSchema = Schema.Schema.Type<typeof LocationSchema>

export const EventInfoSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  deviceDescription: Schema.optionalKey(Schema.String),
  deviceName: Schema.optionalKey(Schema.String),
  deviceType: Schema.optionalKey(Schema.String),
  ipAddress: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(LocationSchema),
  os: Schema.optionalKey(Schema.String),
  userAgent: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Information about a user event (login, register, etc) that helps identify the source of the event (location, device type, OS, etc).',
})

export type EventInfoSchema = Schema.Schema.Type<typeof EventInfoSchema>

export const ActionRequestSchema = Schema.Struct({
  action: Schema.optionalKey(ActionDataSchema),
  broadcast: Schema.optionalKey(Schema.Boolean),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({ description: 'The user action request object.' })

export type ActionRequestSchema = Schema.Schema.Type<typeof ActionRequestSchema>

export const HistoryItemSchema = Schema.Struct({
  actionerUserId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  comment: Schema.optionalKey(Schema.String),
  createInstant: Schema.optionalKey(ZonedDateTimeSchema),
  expiry: Schema.optionalKey(ZonedDateTimeSchema),
})

export type HistoryItemSchema = Schema.Schema.Type<typeof HistoryItemSchema>

export const LogHistorySchema = Schema.Struct({
  historyItems: Schema.optionalKey(Schema.Array(HistoryItemSchema)),
}).annotate({
  description:
    'A historical state of a user log event. Since events can be modified, this stores the historical state.',
})

export type LogHistorySchema = Schema.Schema.Type<typeof LogHistorySchema>

export const UserActionLogSchema = Schema.Struct({
  actioneeUserId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  actionerUserId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  applicationIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  comment: Schema.optionalKey(Schema.String),
  emailUserOnEnd: Schema.optionalKey(Schema.Boolean),
  endEventSent: Schema.optionalKey(Schema.Boolean),
  expiry: Schema.optionalKey(ZonedDateTimeSchema),
  history: Schema.optionalKey(LogHistorySchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  localizedName: Schema.optionalKey(Schema.String),
  localizedOption: Schema.optionalKey(Schema.String),
  localizedReason: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  notifyUserOnEnd: Schema.optionalKey(Schema.Boolean),
  option: Schema.optionalKey(Schema.String),
  reason: Schema.optionalKey(Schema.String),
  reasonCode: Schema.optionalKey(Schema.String),
  userActionId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: 'A log for an action that was taken on a User.' })

export type UserActionLogSchema = Schema.Schema.Type<typeof UserActionLogSchema>

export const ActionResponseSchema = Schema.Struct({
  action: Schema.optionalKey(UserActionLogSchema),
  actions: Schema.optionalKey(Schema.Array(UserActionLogSchema)),
}).annotate({ description: 'The user action response object.' })

export type ActionResponseSchema = Schema.Schema.Type<typeof ActionResponseSchema>

export const AlgorithmSchema = Schema.Literals([
  'ES256',
  'ES384',
  'ES512',
  'HS256',
  'HS384',
  'HS512',
  'PS256',
  'PS384',
  'PS512',
  'RS256',
  'RS384',
  'RS512',
  'none',
]).annotate({
  description:
    'Available JSON Web Algorithms (JWA) as described in RFC 7518 available for this JWT implementation.',
})

export type AlgorithmSchema = Schema.Schema.Type<typeof AlgorithmSchema>

export const AppleApplicationConfigurationSchema = Schema.Struct({
  bundleId: Schema.optionalKey(Schema.String),
  buttonText: Schema.optionalKey(Schema.String),
  keyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  scope: Schema.optionalKey(Schema.String),
  servicesId: Schema.optionalKey(Schema.String),
  teamId: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  createRegistration: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type AppleApplicationConfigurationSchema = Schema.Schema.Type<
  typeof AppleApplicationConfigurationSchema
>

export const ProviderLambdaConfigurationSchema = Schema.Struct({
  reconcileId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type ProviderLambdaConfigurationSchema = Schema.Schema.Type<
  typeof ProviderLambdaConfigurationSchema
>

export const IdentityProviderLinkingStrategySchema = Schema.Literals([
  'CreatePendingLink',
  'Disabled',
  'LinkAnonymously',
  'LinkByEmail',
  'LinkByEmailForExistingUser',
  'LinkByUsername',
  'LinkByUsernameForExistingUser',
  'Unsupported',
]).annotate({ description: 'The IdP behavior when no user link has been made yet.' })

export type IdentityProviderLinkingStrategySchema = Schema.Schema.Type<
  typeof IdentityProviderLinkingStrategySchema
>

export const IdentityProviderLimitUserLinkingPolicySchema = Schema.Struct({
  maximumLinks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type IdentityProviderLimitUserLinkingPolicySchema = Schema.Schema.Type<
  typeof IdentityProviderLimitUserLinkingPolicySchema
>

export const IdentityProviderTenantConfigurationSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  limitUserLinkCount: Schema.optionalKey(IdentityProviderLimitUserLinkingPolicySchema),
}).annotate({ description: '' })

export type IdentityProviderTenantConfigurationSchema = Schema.Schema.Type<
  typeof IdentityProviderTenantConfigurationSchema
>

export const IdentityProviderTypeSchema = Schema.Literals([
  'Apple',
  'EpicGames',
  'ExternalJWT',
  'Facebook',
  'Google',
  'HYPR',
  'LinkedIn',
  'Nintendo',
  'OpenIDConnect',
  'SAMLv2',
  'SAMLv2IdPInitiated',
  'SonyPSN',
  'Steam',
  'Twitch',
  'Twitter',
  'Xbox',
]).annotate({ description: '' })

export type IdentityProviderTypeSchema = Schema.Schema.Type<typeof IdentityProviderTypeSchema>

export const AppleIdentityProviderSchema = Schema.Struct({
  bundleId: Schema.optionalKey(Schema.String),
  buttonText: Schema.optionalKey(Schema.String),
  keyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  scope: Schema.optionalKey(Schema.String),
  servicesId: Schema.optionalKey(Schema.String),
  teamId: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  applicationConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, AppleApplicationConfigurationSchema),
  ),
  attributeMappings: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  debug: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lambdaConfiguration: Schema.optionalKey(ProviderLambdaConfigurationSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  linkingStrategy: Schema.optionalKey(IdentityProviderLinkingStrategySchema),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  tenantConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, IdentityProviderTenantConfigurationSchema),
  ),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(IdentityProviderTypeSchema),
}).annotate({ description: '' })

export type AppleIdentityProviderSchema = Schema.Schema.Type<typeof AppleIdentityProviderSchema>

export const ApplicationAccessControlConfigurationSchema = Schema.Struct({
  uiIPAccessControlListId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: '' })

export type ApplicationAccessControlConfigurationSchema = Schema.Schema.Type<
  typeof ApplicationAccessControlConfigurationSchema
>

export const AuthenticationTokenConfigurationSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type AuthenticationTokenConfigurationSchema = Schema.Schema.Type<
  typeof AuthenticationTokenConfigurationSchema
>

export const UsernameModerationSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type UsernameModerationSchema = Schema.Schema.Type<typeof UsernameModerationSchema>

export const CleanSpeakConfigurationSchema = Schema.Struct({
  apiKey: Schema.optionalKey(Schema.String),
  applicationIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  usernameModeration: Schema.optionalKey(UsernameModerationSchema),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'CleanSpeak configuration at the system and application level.' })

export type CleanSpeakConfigurationSchema = Schema.Schema.Type<typeof CleanSpeakConfigurationSchema>

export const ApplicationEmailConfigurationSchema = Schema.Struct({
  emailUpdateEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  emailVerificationEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  emailVerifiedEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  forgotPasswordEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  loginIdInUseOnCreateEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  loginIdInUseOnUpdateEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  loginNewDeviceEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  loginSuspiciousEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  passwordResetSuccessEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  passwordUpdateEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  passwordlessEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  setPasswordEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  twoFactorMethodAddEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  twoFactorMethodRemoveEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type ApplicationEmailConfigurationSchema = Schema.Schema.Type<
  typeof ApplicationEmailConfigurationSchema
>

export const ApplicationExternalIdentifierConfigurationSchema = Schema.Struct({
  twoFactorTrustIdTimeToLiveInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: '' })

export type ApplicationExternalIdentifierConfigurationSchema = Schema.Schema.Type<
  typeof ApplicationExternalIdentifierConfigurationSchema
>

export const SelfServiceFormConfigurationSchema = Schema.Struct({
  requireCurrentPasswordOnPasswordChange: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type SelfServiceFormConfigurationSchema = Schema.Schema.Type<
  typeof SelfServiceFormConfigurationSchema
>

export const ApplicationFormConfigurationSchema = Schema.Struct({
  adminRegistrationFormId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  selfServiceFormConfiguration: Schema.optionalKey(SelfServiceFormConfigurationSchema),
  selfServiceFormId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: '' })

export type ApplicationFormConfigurationSchema = Schema.Schema.Type<
  typeof ApplicationFormConfigurationSchema
>

export const RefreshTokenExpirationPolicySchema = Schema.Literals([
  'Fixed',
  'SlidingWindow',
  'SlidingWindowWithMaximumLifetime',
]).annotate({ description: '' })

export type RefreshTokenExpirationPolicySchema = Schema.Schema.Type<
  typeof RefreshTokenExpirationPolicySchema
>

export const RefreshTokenOneTimeUseConfigurationSchema = Schema.Struct({
  gracePeriodInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({
  description:
    'Refresh token one-time use configuration. This configuration is utilized when the usage policy is  configured for one-time use.',
})

export type RefreshTokenOneTimeUseConfigurationSchema = Schema.Schema.Type<
  typeof RefreshTokenOneTimeUseConfigurationSchema
>

export const RefreshTokenRevocationPolicySchema = Schema.Struct({
  onLoginPrevented: Schema.optionalKey(Schema.Boolean),
  onMultiFactorEnable: Schema.optionalKey(Schema.Boolean),
  onOneTimeTokenReuse: Schema.optionalKey(Schema.Boolean),
  onPasswordChanged: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type RefreshTokenRevocationPolicySchema = Schema.Schema.Type<
  typeof RefreshTokenRevocationPolicySchema
>

export const RefreshTokenSlidingWindowConfigurationSchema = Schema.Struct({
  maximumTimeToLiveInMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: '' })

export type RefreshTokenSlidingWindowConfigurationSchema = Schema.Schema.Type<
  typeof RefreshTokenSlidingWindowConfigurationSchema
>

export const RefreshTokenUsagePolicySchema = Schema.Literals(['Reusable', 'OneTimeUse']).annotate({
  description: '',
})

export type RefreshTokenUsagePolicySchema = Schema.Schema.Type<typeof RefreshTokenUsagePolicySchema>

export const JWTConfigurationSchema = Schema.Struct({
  accessTokenKeyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  accessTokenVerificationKeyIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())),
  ),
  idTokenKeyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  idTokenVerificationKeyIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  refreshTokenExpirationPolicy: Schema.optionalKey(RefreshTokenExpirationPolicySchema),
  refreshTokenOneTimeUseConfiguration: Schema.optionalKey(
    RefreshTokenOneTimeUseConfigurationSchema,
  ),
  refreshTokenRevocationPolicy: Schema.optionalKey(RefreshTokenRevocationPolicySchema),
  refreshTokenSlidingWindowConfiguration: Schema.optionalKey(
    RefreshTokenSlidingWindowConfigurationSchema,
  ),
  refreshTokenTimeToLiveInMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  refreshTokenUsagePolicy: Schema.optionalKey(RefreshTokenUsagePolicySchema),
  timeToLiveInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description:
    'JWT Configuration. A JWT Configuration for an Application may not be active if it is using the global configuration, the configuration  may be <code>enabled = false<code>.',
})

export type JWTConfigurationSchema = Schema.Schema.Type<typeof JWTConfigurationSchema>

export const LambdaConfigurationSchema = Schema.Struct({
  accessTokenPopulateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  idTokenPopulateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  multiFactorRequirementId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  samlv2PopulateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  selfServiceRegistrationValidationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userinfoPopulateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type LambdaConfigurationSchema = Schema.Schema.Type<typeof LambdaConfigurationSchema>

export const LoginConfigurationSchema = Schema.Struct({
  allowTokenRefresh: Schema.optionalKey(Schema.Boolean),
  generateRefreshTokens: Schema.optionalKey(Schema.Boolean),
  requireAuthentication: Schema.optionalKey(Schema.Boolean),
})

export type LoginConfigurationSchema = Schema.Schema.Type<typeof LoginConfigurationSchema>

export const MultiFactorEmailTemplateSchema = Schema.Struct({
  templateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type MultiFactorEmailTemplateSchema = Schema.Schema.Type<
  typeof MultiFactorEmailTemplateSchema
>

export const MultiFactorLoginPolicySchema = Schema.Literals([
  'ChallengeOnHighRisk',
  'ChallengeOnMediumRisk',
  'Disabled',
  'Enabled',
  'Required',
]).annotate({ description: '' })

export type MultiFactorLoginPolicySchema = Schema.Schema.Type<typeof MultiFactorLoginPolicySchema>

export const MultiFactorSMSTemplateSchema = Schema.Struct({
  templateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type MultiFactorSMSTemplateSchema = Schema.Schema.Type<typeof MultiFactorSMSTemplateSchema>

export const ApplicationMultiFactorTrustPolicySchema = Schema.Literals([
  'Any',
  'This',
  'None',
]).annotate({ description: '' })

export type ApplicationMultiFactorTrustPolicySchema = Schema.Schema.Type<
  typeof ApplicationMultiFactorTrustPolicySchema
>

export const MultiFactorVoiceTemplateSchema = Schema.Struct({
  templateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type MultiFactorVoiceTemplateSchema = Schema.Schema.Type<
  typeof MultiFactorVoiceTemplateSchema
>

export const ApplicationMultiFactorConfigurationSchema = Schema.Struct({
  email: Schema.optionalKey(MultiFactorEmailTemplateSchema),
  loginPolicy: Schema.optionalKey(MultiFactorLoginPolicySchema),
  sms: Schema.optionalKey(MultiFactorSMSTemplateSchema),
  trustPolicy: Schema.optionalKey(ApplicationMultiFactorTrustPolicySchema),
  voice: Schema.optionalKey(MultiFactorVoiceTemplateSchema),
}).annotate({ description: '' })

export type ApplicationMultiFactorConfigurationSchema = Schema.Schema.Type<
  typeof ApplicationMultiFactorConfigurationSchema
>

export const Oauth2AuthorizedURLValidationPolicySchema = Schema.Literals([
  'AllowWildcards',
  'ExactMatch',
]).annotate({ description: '' })

export type Oauth2AuthorizedURLValidationPolicySchema = Schema.Schema.Type<
  typeof Oauth2AuthorizedURLValidationPolicySchema
>

export const ClientAuthenticationPolicySchema = Schema.Literals([
  'Required',
  'NotRequired',
  'NotRequiredWhenUsingPKCE',
]).annotate({ description: '' })

export type ClientAuthenticationPolicySchema = Schema.Schema.Type<
  typeof ClientAuthenticationPolicySchema
>

export const OAuthScopeConsentModeSchema = Schema.Literals([
  'AlwaysPrompt',
  'RememberDecision',
  'NeverPrompt',
]).annotate({
  description:
    'Controls the policy for requesting user permission to grant access to requested scopes during an OAuth workflow  for a third-party application.',
})

export type OAuthScopeConsentModeSchema = Schema.Schema.Type<typeof OAuthScopeConsentModeSchema>

export const LogoutBehaviorSchema = Schema.Literals(['RedirectOnly', 'AllApplications']).annotate({
  description: '',
})

export type LogoutBehaviorSchema = Schema.Schema.Type<typeof LogoutBehaviorSchema>

export const ProofKeyForCodeExchangePolicySchema = Schema.Literals([
  'Required',
  'NotRequired',
  'NotRequiredWhenUsingClientAuthentication',
]).annotate({ description: '' })

export type ProofKeyForCodeExchangePolicySchema = Schema.Schema.Type<
  typeof ProofKeyForCodeExchangePolicySchema
>

export const RequirableSchema = Schema.Struct({
  required: Schema.optionalKey(Schema.Boolean),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description:
    'Something that can be required and thus also optional. This currently extends Enableable because anything that is  requiredoptional is almost always enableable as well.',
})

export type RequirableSchema = Schema.Schema.Type<typeof RequirableSchema>

export const ProvidedScopePolicySchema = Schema.Struct({
  address: Schema.optionalKey(RequirableSchema),
  email: Schema.optionalKey(RequirableSchema),
  phone: Schema.optionalKey(RequirableSchema),
  profile: Schema.optionalKey(RequirableSchema),
}).annotate({ description: 'The handling policy for scopes provided by FusionAuth' })

export type ProvidedScopePolicySchema = Schema.Schema.Type<typeof ProvidedScopePolicySchema>

export const OAuthApplicationRelationshipSchema = Schema.Literals([
  'FirstParty',
  'ThirdParty',
]).annotate({
  description:
    "The application's relationship to the authorization server. First-party applications will be granted implicit permission for requested scopes.  Third-party applications will use the {@link OAuthScopeConsentMode} policy.",
})

export type OAuthApplicationRelationshipSchema = Schema.Schema.Type<
  typeof OAuthApplicationRelationshipSchema
>

export const OAuthScopeHandlingPolicySchema = Schema.Literals(['Compatibility', 'Strict']).annotate(
  {
    description:
      'Controls the policy for whether OAuth workflows will more strictly adhere to the OAuth and OIDC specification  or run in backwards compatibility mode.',
  },
)

export type OAuthScopeHandlingPolicySchema = Schema.Schema.Type<
  typeof OAuthScopeHandlingPolicySchema
>

export const UnknownScopePolicySchema = Schema.Literals(['Allow', 'Remove', 'Reject']).annotate({
  description: 'Policy for handling unknown OAuth scopes in the request',
})

export type UnknownScopePolicySchema = Schema.Schema.Type<typeof UnknownScopePolicySchema>

export const OAuth2ConfigurationSchema = Schema.Struct({
  authorizedOriginURLs: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  authorizedRedirectURLs: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  authorizedResourceUris: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  authorizedURLValidationPolicy: Schema.optionalKey(Oauth2AuthorizedURLValidationPolicySchema),
  clientAuthenticationPolicy: Schema.optionalKey(ClientAuthenticationPolicySchema),
  clientId: Schema.optionalKey(Schema.String),
  clientSecret: Schema.optionalKey(Schema.String),
  consentMode: Schema.optionalKey(OAuthScopeConsentModeSchema),
  debug: Schema.optionalKey(Schema.Boolean),
  deviceVerificationURL: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  enabledGrants: Schema.optionalKey(Schema.Array(Schema.Unknown).check(Schema.isUnique())),
  generateRefreshTokens: Schema.optionalKey(Schema.Boolean),
  logoutBehavior: Schema.optionalKey(LogoutBehaviorSchema),
  logoutURL: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  proofKeyForCodeExchangePolicy: Schema.optionalKey(ProofKeyForCodeExchangePolicySchema),
  providedScopePolicy: Schema.optionalKey(ProvidedScopePolicySchema),
  relationship: Schema.optionalKey(OAuthApplicationRelationshipSchema),
  requireClientAuthentication: Schema.optionalKey(Schema.Boolean),
  requireRegistration: Schema.optionalKey(Schema.Boolean),
  scopeHandlingPolicy: Schema.optionalKey(OAuthScopeHandlingPolicySchema),
  unknownScopePolicy: Schema.optionalKey(UnknownScopePolicySchema),
}).annotate({ description: '' })

export type OAuth2ConfigurationSchema = Schema.Schema.Type<typeof OAuth2ConfigurationSchema>

export const PasswordlessStrategySchema = Schema.Literals(['ClickableLink', 'FormField']).annotate({
  description: '',
})

export type PasswordlessStrategySchema = Schema.Schema.Type<typeof PasswordlessStrategySchema>

export const PasswordlessConfigurationSchema = Schema.Struct({
  emailLoginStrategy: Schema.optionalKey(PasswordlessStrategySchema),
  phoneLoginStrategy: Schema.optionalKey(PasswordlessStrategySchema),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type PasswordlessConfigurationSchema = Schema.Schema.Type<
  typeof PasswordlessConfigurationSchema
>

export const ApplicationPhoneConfigurationSchema = Schema.Struct({
  forgotPasswordTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  identityUpdateTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  loginIdInUseOnCreateTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  loginIdInUseOnUpdateTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  loginNewDeviceTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  loginSuspiciousTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  passwordResetSuccessTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  passwordUpdateTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  passwordlessTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  setPasswordTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  twoFactorMethodAddTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  twoFactorMethodRemoveTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  verificationCompleteTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  verificationTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: 'Hold application phone configuration for template overrides.' })

export type ApplicationPhoneConfigurationSchema = Schema.Schema.Type<
  typeof ApplicationPhoneConfigurationSchema
>

export const LoginIdTypeSchema = Schema.Literals(['email', 'phoneNumber', 'username']).annotate({
  description: 'This is separate from IdentityType.',
})

export type LoginIdTypeSchema = Schema.Schema.Type<typeof LoginIdTypeSchema>

export const RegistrationTypeSchema = Schema.Literals(['basic', 'advanced'])

export type RegistrationTypeSchema = Schema.Schema.Type<typeof RegistrationTypeSchema>

export const RegistrationConfigurationSchema = Schema.Struct({
  birthDate: Schema.optionalKey(RequirableSchema),
  completeRegistration: Schema.optionalKey(Schema.Boolean),
  confirmPassword: Schema.optionalKey(Schema.Boolean),
  firstName: Schema.optionalKey(RequirableSchema),
  formId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  fullName: Schema.optionalKey(RequirableSchema),
  lastName: Schema.optionalKey(RequirableSchema),
  loginIdType: Schema.optionalKey(LoginIdTypeSchema),
  middleName: Schema.optionalKey(RequirableSchema),
  mobilePhone: Schema.optionalKey(RequirableSchema),
  preferredLanguages: Schema.optionalKey(RequirableSchema),
  type: Schema.optionalKey(RegistrationTypeSchema),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type RegistrationConfigurationSchema = Schema.Schema.Type<
  typeof RegistrationConfigurationSchema
>

export const TimeBasedDeletePolicySchema = Schema.Struct({
  enabledInstant: Schema.optionalKey(ZonedDateTimeSchema),
  numberOfDaysToRetain: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'A policy for deleting Users based upon some external criteria.' })

export type TimeBasedDeletePolicySchema = Schema.Schema.Type<typeof TimeBasedDeletePolicySchema>

export const ApplicationRegistrationDeletePolicySchema = Schema.Struct({
  unverified: Schema.optionalKey(TimeBasedDeletePolicySchema),
}).annotate({ description: 'A Application-level policy for deleting Users.' })

export type ApplicationRegistrationDeletePolicySchema = Schema.Schema.Type<
  typeof ApplicationRegistrationDeletePolicySchema
>

export const ApplicationRoleSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  isDefault: Schema.optionalKey(Schema.Boolean),
  isSuperRole: Schema.optionalKey(Schema.Boolean),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  name: Schema.optionalKey(Schema.String),
}).annotate({ description: 'A role given to a user for a specific application.' })

export type ApplicationRoleSchema = Schema.Schema.Type<typeof ApplicationRoleSchema>

export const SAMLv2AssertionEncryptionConfigurationSchema = Schema.Struct({
  digestAlgorithm: Schema.optionalKey(Schema.String),
  encryptionAlgorithm: Schema.optionalKey(Schema.String),
  keyLocation: Schema.optionalKey(Schema.String),
  keyTransportAlgorithm: Schema.optionalKey(Schema.String),
  keyTransportEncryptionKeyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  maskGenerationFunction: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type SAMLv2AssertionEncryptionConfigurationSchema = Schema.Schema.Type<
  typeof SAMLv2AssertionEncryptionConfigurationSchema
>

export const SAMLv2IdPInitiatedLoginConfigurationSchema = Schema.Struct({
  nameIdFormat: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'IdP Initiated login configuration' })

export type SAMLv2IdPInitiatedLoginConfigurationSchema = Schema.Schema.Type<
  typeof SAMLv2IdPInitiatedLoginConfigurationSchema
>

export const LoginHintConfigurationSchema = Schema.Struct({
  parameterName: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type LoginHintConfigurationSchema = Schema.Schema.Type<typeof LoginHintConfigurationSchema>

export const SAMLLogoutBehaviorSchema = Schema.Literals(['AllParticipants', 'OnlyOriginator'])

export type SAMLLogoutBehaviorSchema = Schema.Schema.Type<typeof SAMLLogoutBehaviorSchema>

export const CanonicalizationMethodSchema = Schema.Literals([
  'exclusive',
  'exclusive_with_comments',
  'inclusive',
  'inclusive_with_comments',
]).annotate({
  description:
    'XML canonicalization method enumeration. This is used for the IdP and SP side of FusionAuth SAML.',
})

export type CanonicalizationMethodSchema = Schema.Schema.Type<typeof CanonicalizationMethodSchema>

export const SAMLv2SingleLogoutSchema = Schema.Struct({
  keyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  xmlSignatureC14nMethod: Schema.optionalKey(CanonicalizationMethodSchema),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type SAMLv2SingleLogoutSchema = Schema.Schema.Type<typeof SAMLv2SingleLogoutSchema>

export const SAMLv2LogoutSchema = Schema.Struct({
  behavior: Schema.optionalKey(SAMLLogoutBehaviorSchema),
  defaultVerificationKeyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  keyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  requireSignedRequests: Schema.optionalKey(Schema.Boolean),
  singleLogout: Schema.optionalKey(SAMLv2SingleLogoutSchema),
  verificationKeyIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  xmlSignatureC14nMethod: Schema.optionalKey(CanonicalizationMethodSchema),
})

export type SAMLv2LogoutSchema = Schema.Schema.Type<typeof SAMLv2LogoutSchema>

export const XMLSignatureLocationSchema = Schema.Literals(['Assertion', 'Response'])

export type XMLSignatureLocationSchema = Schema.Schema.Type<typeof XMLSignatureLocationSchema>

export const SAMLv2ConfigurationSchema = Schema.Struct({
  assertionEncryptionConfiguration: Schema.optionalKey(
    SAMLv2AssertionEncryptionConfigurationSchema,
  ),
  audience: Schema.optionalKey(Schema.String),
  authorizedRedirectURLs: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  debug: Schema.optionalKey(Schema.Boolean),
  defaultVerificationKeyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  initiatedLogin: Schema.optionalKey(SAMLv2IdPInitiatedLoginConfigurationSchema),
  issuer: Schema.optionalKey(Schema.String),
  keyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  loginHintConfiguration: Schema.optionalKey(LoginHintConfigurationSchema),
  logout: Schema.optionalKey(SAMLv2LogoutSchema),
  logoutURL: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  requireSignedRequests: Schema.optionalKey(Schema.Boolean),
  verificationKeyIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  xmlSignatureC14nMethod: Schema.optionalKey(CanonicalizationMethodSchema),
  xmlSignatureLocation: Schema.optionalKey(XMLSignatureLocationSchema),
  callbackURL: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type SAMLv2ConfigurationSchema = Schema.Schema.Type<typeof SAMLv2ConfigurationSchema>

export const ApplicationOAuthScopeSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  defaultConsentDetail: Schema.optionalKey(Schema.String),
  defaultConsentMessage: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  name: Schema.optionalKey(Schema.String),
  required: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'A custom OAuth scope for a specific application.' })

export type ApplicationOAuthScopeSchema = Schema.Schema.Type<typeof ApplicationOAuthScopeSchema>

export const ObjectStateSchema = Schema.Literals(['Active', 'Inactive', 'PendingDelete']).annotate({
  description: '',
})

export type ObjectStateSchema = Schema.Schema.Type<typeof ObjectStateSchema>

export const UniversalApplicationConfigurationSchema = Schema.Struct({
  universal: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type UniversalApplicationConfigurationSchema = Schema.Schema.Type<
  typeof UniversalApplicationConfigurationSchema
>

export const UnverifiedBehaviorSchema = Schema.Literals(['Allow', 'Gated']).annotate({
  description: '',
})

export type UnverifiedBehaviorSchema = Schema.Schema.Type<typeof UnverifiedBehaviorSchema>

export const RegistrationUnverifiedOptionsSchema = Schema.Struct({
  behavior: Schema.optionalKey(UnverifiedBehaviorSchema),
}).annotate({ description: '' })

export type RegistrationUnverifiedOptionsSchema = Schema.Schema.Type<
  typeof RegistrationUnverifiedOptionsSchema
>

export const VerificationStrategySchema = Schema.Literals(['ClickableLink', 'FormField']).annotate({
  description: '',
})

export type VerificationStrategySchema = Schema.Schema.Type<typeof VerificationStrategySchema>

export const ApplicationWebAuthnWorkflowConfigurationSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type ApplicationWebAuthnWorkflowConfigurationSchema = Schema.Schema.Type<
  typeof ApplicationWebAuthnWorkflowConfigurationSchema
>

export const ApplicationWebAuthnConfigurationSchema = Schema.Struct({
  bootstrapWorkflow: Schema.optionalKey(ApplicationWebAuthnWorkflowConfigurationSchema),
  reauthenticationWorkflow: Schema.optionalKey(ApplicationWebAuthnWorkflowConfigurationSchema),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'Application-level configuration for WebAuthn' })

export type ApplicationWebAuthnConfigurationSchema = Schema.Schema.Type<
  typeof ApplicationWebAuthnConfigurationSchema
>

export const ApplicationSchema = Schema.Struct({
  accessControlConfiguration: Schema.optionalKey(ApplicationAccessControlConfigurationSchema),
  active: Schema.optionalKey(Schema.Boolean),
  authenticationTokenConfiguration: Schema.optionalKey(AuthenticationTokenConfigurationSchema),
  baseURL: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  cleanSpeakConfiguration: Schema.optionalKey(CleanSpeakConfigurationSchema),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  emailConfiguration: Schema.optionalKey(ApplicationEmailConfigurationSchema),
  externalIdentifierConfiguration: Schema.optionalKey(
    ApplicationExternalIdentifierConfigurationSchema,
  ),
  formConfiguration: Schema.optionalKey(ApplicationFormConfigurationSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  jwtConfiguration: Schema.optionalKey(JWTConfigurationSchema),
  lambdaConfiguration: Schema.optionalKey(LambdaConfigurationSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  loginConfiguration: Schema.optionalKey(LoginConfigurationSchema),
  multiFactorConfiguration: Schema.optionalKey(ApplicationMultiFactorConfigurationSchema),
  name: Schema.optionalKey(Schema.String),
  oauthConfiguration: Schema.optionalKey(OAuth2ConfigurationSchema),
  passwordlessConfiguration: Schema.optionalKey(PasswordlessConfigurationSchema),
  phoneConfiguration: Schema.optionalKey(ApplicationPhoneConfigurationSchema),
  registrationConfiguration: Schema.optionalKey(RegistrationConfigurationSchema),
  registrationDeletePolicy: Schema.optionalKey(ApplicationRegistrationDeletePolicySchema),
  roles: Schema.optionalKey(Schema.Array(ApplicationRoleSchema)),
  samlv2Configuration: Schema.optionalKey(SAMLv2ConfigurationSchema),
  scopes: Schema.optionalKey(Schema.Array(ApplicationOAuthScopeSchema)),
  state: Schema.optionalKey(ObjectStateSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  themeId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  universalConfiguration: Schema.optionalKey(UniversalApplicationConfigurationSchema),
  unverified: Schema.optionalKey(RegistrationUnverifiedOptionsSchema),
  verificationEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  verificationStrategy: Schema.optionalKey(VerificationStrategySchema),
  verifyRegistration: Schema.optionalKey(Schema.Boolean),
  webAuthnConfiguration: Schema.optionalKey(ApplicationWebAuthnConfigurationSchema),
}).annotate({ description: '' })

export type ApplicationSchema = Schema.Schema.Type<typeof ApplicationSchema>

export const ApplicationEventSchema = Schema.Struct({}).annotate({
  description: 'Events that are bound to applications.',
})

export type ApplicationEventSchema = Schema.Schema.Type<typeof ApplicationEventSchema>

export const ApplicationOAuthScopeRequestSchema = Schema.Struct({
  scope: Schema.optionalKey(ApplicationOAuthScopeSchema),
}).annotate({ description: 'The Application Scope API request object.' })

export type ApplicationOAuthScopeRequestSchema = Schema.Schema.Type<
  typeof ApplicationOAuthScopeRequestSchema
>

export const ApplicationOAuthScopeResponseSchema = Schema.Struct({
  scope: Schema.optionalKey(ApplicationOAuthScopeSchema),
}).annotate({ description: 'The Application Scope API response.' })

export type ApplicationOAuthScopeResponseSchema = Schema.Schema.Type<
  typeof ApplicationOAuthScopeResponseSchema
>

export const ApplicationRequestSchema = Schema.Struct({
  application: Schema.optionalKey(ApplicationSchema),
  role: Schema.optionalKey(ApplicationRoleSchema),
  sourceApplicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({ description: 'The Application API request object.' })

export type ApplicationRequestSchema = Schema.Schema.Type<typeof ApplicationRequestSchema>

export const ApplicationResponseSchema = Schema.Struct({
  application: Schema.optionalKey(ApplicationSchema),
  applications: Schema.optionalKey(Schema.Array(ApplicationSchema)),
  role: Schema.optionalKey(ApplicationRoleSchema),
}).annotate({ description: 'The Application API response.' })

export type ApplicationResponseSchema = Schema.Schema.Type<typeof ApplicationResponseSchema>

export const ApplicationSearchCriteriaSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(ObjectStateSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  universal: Schema.optionalKey(Schema.Boolean),
  numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  orderBy: Schema.optionalKey(Schema.String),
  startRow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: 'Search criteria for Applications' })

export type ApplicationSearchCriteriaSchema = Schema.Schema.Type<
  typeof ApplicationSearchCriteriaSchema
>

export const ApplicationSearchRequestSchema = Schema.Struct({
  search: Schema.optionalKey(ApplicationSearchCriteriaSchema),
  expand: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ description: 'Search request for Applications' })

export type ApplicationSearchRequestSchema = Schema.Schema.Type<
  typeof ApplicationSearchRequestSchema
>

export const ApplicationSearchResponseSchema = Schema.Struct({
  applications: Schema.optionalKey(Schema.Array(ApplicationSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  expandable: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ description: 'Application search response' })

export type ApplicationSearchResponseSchema = Schema.Schema.Type<
  typeof ApplicationSearchResponseSchema
>

export const AttachmentSchema = Schema.Struct({
  attachment: Schema.optionalKey(Schema.instanceOf(File)),
  mime: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'This class is a simple attachment with a byte array, name and MIME type.',
})

export type AttachmentSchema = Schema.Schema.Type<typeof AttachmentSchema>

export const AttestationConveyancePreferenceSchema = Schema.Literals([
  'none',
  'indirect',
  'direct',
  'enterprise',
]).annotate({
  description:
    'Used to communicate whether and how authenticator attestation should be delivered to the Relying Party',
})

export type AttestationConveyancePreferenceSchema = Schema.Schema.Type<
  typeof AttestationConveyancePreferenceSchema
>

export const AttestationTypeSchema = Schema.Literals([
  'basic',
  'self',
  'attestationCa',
  'anonymizationCa',
  'none',
]).annotate({
  description:
    'Used to indicate what type of attestation was included in the authenticator response for a given WebAuthn credential at the time it was created',
})

export type AttestationTypeSchema = Schema.Schema.Type<typeof AttestationTypeSchema>

export const AuditLogSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  insertUser: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  newValue: Schema.optionalKey(Schema.Struct({})),
  oldValue: Schema.optionalKey(Schema.Struct({})),
  reason: Schema.optionalKey(Schema.String),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: 'An audit log.' })

export type AuditLogSchema = Schema.Schema.Type<typeof AuditLogSchema>

export const DeleteConfigurationSchema = Schema.Struct({
  numberOfDaysToRetain: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type DeleteConfigurationSchema = Schema.Schema.Type<typeof DeleteConfigurationSchema>

export const AuditLogConfigurationSchema = Schema.Struct({
  delete: Schema.optionalKey(DeleteConfigurationSchema),
})

export type AuditLogConfigurationSchema = Schema.Schema.Type<typeof AuditLogConfigurationSchema>

export const EventTypeSchema = Schema.Literals([
  'JWTPublicKeyUpdate',
  'JWTRefreshTokenRevoke',
  'JWTRefresh',
  'AuditLogCreate',
  'EventLogCreate',
  'KickstartSuccess',
  'GroupCreate',
  'GroupCreateComplete',
  'GroupDelete',
  'GroupDeleteComplete',
  'GroupMemberAdd',
  'GroupMemberAddComplete',
  'GroupMemberRemove',
  'GroupMemberRemoveComplete',
  'GroupMemberUpdate',
  'GroupMemberUpdateComplete',
  'GroupUpdate',
  'GroupUpdateComplete',
  'UserAction',
  'UserBulkCreate',
  'UserCreate',
  'UserCreateComplete',
  'UserDeactivate',
  'UserDelete',
  'UserDeleteComplete',
  'UserEmailUpdate',
  'UserEmailVerified',
  'UserIdentityProviderLink',
  'UserIdentityProviderUnlink',
  'UserLoginIdDuplicateOnCreate',
  'UserLoginIdDuplicateOnUpdate',
  'UserLoginFailed',
  'UserLoginNewDevice',
  'UserLoginSuccess',
  'UserLoginSuspicious',
  'UserTwoFactorChallenge',
  'UserPasswordBreach',
  'UserPasswordResetSend',
  'UserPasswordResetStart',
  'UserPasswordResetSuccess',
  'UserPasswordUpdate',
  'UserReactivate',
  'UserRegistrationCreate',
  'UserRegistrationCreateComplete',
  'UserRegistrationDelete',
  'UserRegistrationDeleteComplete',
  'UserRegistrationUpdate',
  'UserRegistrationUpdateComplete',
  'UserRegistrationVerified',
  'UserTwoFactorMethodAdd',
  'UserTwoFactorMethodRemove',
  'UserUpdate',
  'UserUpdateComplete',
  'Test',
  'UserIdentityVerified',
  'UserIdentityUpdate',
  'UserTwoFactorFailedAttempt',
  'UserTwoFactorSuccess',
  'EntityCreate',
  'EntityCreateComplete',
  'EntityDelete',
  'EntityDeleteComplete',
  'EntityUpdate',
  'EntityUpdateComplete',
  'TokenExchange',
  'TokenExchangeComplete',
  'CimdRegistrationSuccess',
  'CimdRegistrationFailed',
]).annotate({ description: 'Models the event types that FusionAuth produces.' })

export type EventTypeSchema = Schema.Schema.Type<typeof EventTypeSchema>

export const AuditLogCreateEventSchema = Schema.Struct({
  auditLog: Schema.optionalKey(AuditLogSchema),
  createInstant: Schema.optionalKey(ZonedDateTimeSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  info: Schema.optionalKey(EventInfoSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(EventTypeSchema),
}).annotate({ description: 'Event to indicate an audit log was created.' })

export type AuditLogCreateEventSchema = Schema.Schema.Type<typeof AuditLogCreateEventSchema>

export const AuditLogSearchCriteriaSchema = Schema.Struct({
  end: Schema.optionalKey(ZonedDateTimeSchema),
  message: Schema.optionalKey(Schema.String),
  newValue: Schema.optionalKey(Schema.String),
  oldValue: Schema.optionalKey(Schema.String),
  reason: Schema.optionalKey(Schema.String),
  start: Schema.optionalKey(ZonedDateTimeSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  user: Schema.optionalKey(Schema.String),
  numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  orderBy: Schema.optionalKey(Schema.String),
  startRow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: '' })

export type AuditLogSearchCriteriaSchema = Schema.Schema.Type<typeof AuditLogSearchCriteriaSchema>

export const ZoneIdSchema = Schema.String.check(Schema.isPattern(/^w+\/w+$/)).annotate({
  description: 'Timezone Identifier',
  jsonSchemaExamples: ['America/Denver'],
})

export type ZoneIdSchema = Schema.Schema.Type<typeof ZoneIdSchema>

export const AuditLogExportRequestSchema = Schema.Struct({
  criteria: Schema.optionalKey(AuditLogSearchCriteriaSchema),
  dateTimeSecondsFormat: Schema.optionalKey(Schema.String),
  zoneId: Schema.optionalKey(ZoneIdSchema),
}).annotate({ description: '' })

export type AuditLogExportRequestSchema = Schema.Schema.Type<typeof AuditLogExportRequestSchema>

export const AuditLogRequestSchema = Schema.Struct({
  auditLog: Schema.optionalKey(AuditLogSchema),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({ description: '' })

export type AuditLogRequestSchema = Schema.Schema.Type<typeof AuditLogRequestSchema>

export const AuditLogResponseSchema = Schema.Struct({
  auditLog: Schema.optionalKey(AuditLogSchema),
}).annotate({ description: 'Audit log response.' })

export type AuditLogResponseSchema = Schema.Schema.Type<typeof AuditLogResponseSchema>

export const AuditLogSearchRequestSchema = Schema.Struct({
  search: Schema.optionalKey(AuditLogSearchCriteriaSchema),
}).annotate({ description: '' })

export type AuditLogSearchRequestSchema = Schema.Schema.Type<typeof AuditLogSearchRequestSchema>

export const AuditLogSearchResponseSchema = Schema.Struct({
  auditLogs: Schema.optionalKey(Schema.Array(AuditLogSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'Audit log response.' })

export type AuditLogSearchResponseSchema = Schema.Schema.Type<typeof AuditLogSearchResponseSchema>

export const AuthenticationThreatsSchema = Schema.Literals([
  'BotDetected',
  'BlocklistedIp',
  'DormantAccount',
  'DormantPassword',
  'ImpossibleTravel',
  'RecentIdentityChange',
  'RecentPasswordChange',
  'SuspiciousUserAgent',
  'UnrecognizedDevice',
  'UntrustedDevice',
]).annotate({ description: '' })

export type AuthenticationThreatsSchema = Schema.Schema.Type<typeof AuthenticationThreatsSchema>

export const AuthenticatorAttachmentSchema = Schema.Literals([
  'platform',
  'crossPlatform',
]).annotate({
  description:
    'Describes the <a href="https:www.w3.orgTRwebauthn-2#authenticator-attachment-modality">authenticator attachment modality<a>.',
})

export type AuthenticatorAttachmentSchema = Schema.Schema.Type<typeof AuthenticatorAttachmentSchema>

export const AuthenticatorAttachmentPreferenceSchema = Schema.Literals([
  'any',
  'platform',
  'crossPlatform',
]).annotate({
  description:
    'Describes the authenticator attachment modality preference for a WebAuthn workflow. See {@link AuthenticatorAttachment}',
})

export type AuthenticatorAttachmentPreferenceSchema = Schema.Schema.Type<
  typeof AuthenticatorAttachmentPreferenceSchema
>

export const TOTPAlgorithmSchema = Schema.Literals(['HmacSHA1', 'HmacSHA256', 'HmacSHA512'])

export type TOTPAlgorithmSchema = Schema.Schema.Type<typeof TOTPAlgorithmSchema>

export const AuthenticatorConfigurationSchema = Schema.Struct({
  algorithm: Schema.optionalKey(TOTPAlgorithmSchema),
  codeLength: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  timeStep: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: '' })

export type AuthenticatorConfigurationSchema = Schema.Schema.Type<
  typeof AuthenticatorConfigurationSchema
>

export const ResidentKeyRequirementSchema = Schema.Literals([
  'discouraged',
  'preferred',
  'required',
]).annotate({
  description:
    'Describes the Relying Party\'s requirements for <a href="https:www.w3.orgTRwebauthn-2#client-side-discoverable-credential">client-side  discoverable credentials<a> (formerly known as "resident keys")',
})

export type ResidentKeyRequirementSchema = Schema.Schema.Type<typeof ResidentKeyRequirementSchema>

export const UserVerificationRequirementSchema = Schema.Literals([
  'required',
  'preferred',
  'discouraged',
]).annotate({
  description:
    'Used to express whether the Relying Party requires <a href="https:www.w3.orgTRwebauthn-2#user-verification">user verification<a> for the  current operation.',
})

export type UserVerificationRequirementSchema = Schema.Schema.Type<
  typeof UserVerificationRequirementSchema
>

export const AuthenticatorSelectionCriteriaSchema = Schema.Struct({
  authenticatorAttachment: Schema.optionalKey(AuthenticatorAttachmentSchema),
  requireResidentKey: Schema.optionalKey(Schema.Boolean),
  residentKey: Schema.optionalKey(ResidentKeyRequirementSchema),
  userVerification: Schema.optionalKey(UserVerificationRequirementSchema),
}).annotate({
  description:
    'Used by the Relying Party to specify their requirements for authenticator attributes. Fields use the deprecated "resident key" terminology to refer  to client-side discoverable credentials to maintain backwards compatibility with WebAuthn Level 1.',
})

export type AuthenticatorSelectionCriteriaSchema = Schema.Schema.Type<
  typeof AuthenticatorSelectionCriteriaSchema
>

export const ConnectorTypeSchema = Schema.Literals(['FusionAuth', 'Generic', 'LDAP']).annotate({
  description:
    'The types of connectors. This enum is stored as an ordinal on the <code>identities<code> table, order must be maintained.',
})

export type ConnectorTypeSchema = Schema.Schema.Type<typeof ConnectorTypeSchema>

export const BaseConnectorConfigurationSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  debug: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(ConnectorTypeSchema),
}).annotate({
  description:
    "Do not require a setter for 'type', it is defined by the concrete class and is not mutable",
})

export type BaseConnectorConfigurationSchema = Schema.Schema.Type<
  typeof BaseConnectorConfigurationSchema
>

export const SortSchema = Schema.Literals(['asc', 'desc']).annotate({ description: '' })

export type SortSchema = Schema.Schema.Type<typeof SortSchema>

export const SortFieldSchema = Schema.Struct({
  missing: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  order: Schema.optionalKey(SortSchema),
}).annotate({ description: '' })

export type SortFieldSchema = Schema.Schema.Type<typeof SortFieldSchema>

export const BaseElasticSearchCriteriaSchema = Schema.Struct({
  accurateTotal: Schema.optionalKey(Schema.Boolean),
  ids: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  nextResults: Schema.optionalKey(Schema.String),
  query: Schema.optionalKey(Schema.String),
  queryString: Schema.optionalKey(Schema.String),
  sortFields: Schema.optionalKey(Schema.Array(SortFieldSchema)),
  numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  orderBy: Schema.optionalKey(Schema.String),
  startRow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: '' })

export type BaseElasticSearchCriteriaSchema = Schema.Schema.Type<
  typeof BaseElasticSearchCriteriaSchema
>

export const EntityJWTConfigurationSchema = Schema.Struct({
  accessTokenKeyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  accessTokenVerificationKeyIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())),
  ),
  timeToLiveInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'JWT Configuration for entities.' })

export type EntityJWTConfigurationSchema = Schema.Schema.Type<typeof EntityJWTConfigurationSchema>

export const EntityTypePermissionSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  isDefault: Schema.optionalKey(Schema.Boolean),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  name: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Models a specific entity type permission. This permission can be granted to users or other entities.',
})

export type EntityTypePermissionSchema = Schema.Schema.Type<typeof EntityTypePermissionSchema>

export const EntityTypeSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  jwtConfiguration: Schema.optionalKey(EntityJWTConfigurationSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  name: Schema.optionalKey(Schema.String),
  permissions: Schema.optionalKey(Schema.Array(EntityTypePermissionSchema)),
}).annotate({
  description:
    'Models an entity type that has a specific set of permissions. These are global objects and can be used across tenants.',
})

export type EntityTypeSchema = Schema.Schema.Type<typeof EntityTypeSchema>

export const EntitySchema = Schema.Struct({
  actAsTokenExchangeClient: Schema.optionalKey(Schema.Boolean),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  clientId: Schema.optionalKey(Schema.String),
  clientSecret: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  name: Schema.optionalKey(Schema.String),
  parentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(EntityTypeSchema),
}).annotate({
  description:
    'Models an entity that a user can be granted permissions to. Or an entity that can be granted permissions to another entity.',
})

export type EntitySchema = Schema.Schema.Type<typeof EntitySchema>

export const BaseEntityEventSchema = Schema.Struct({
  entity: Schema.optionalKey(EntitySchema),
  createInstant: Schema.optionalKey(ZonedDateTimeSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  info: Schema.optionalKey(EventInfoSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(EventTypeSchema),
}).annotate({ description: 'Base class for all {@link Entity}-related events.' })

export type BaseEntityEventSchema = Schema.Schema.Type<typeof BaseEntityEventSchema>

export const BaseEventSchema = Schema.Struct({
  createInstant: Schema.optionalKey(ZonedDateTimeSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  info: Schema.optionalKey(EventInfoSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(EventTypeSchema),
}).annotate({ description: 'Base class for all FusionAuth events.' })

export type BaseEventSchema = Schema.Schema.Type<typeof BaseEventSchema>

export const BaseEventRequestSchema = Schema.Struct({
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({
  description:
    'Base class for requests that can contain event information. This event information is used when sending Webhooks or emails  during the transaction. The caller is responsible for ensuring that the event information is correct.',
})

export type BaseEventRequestSchema = Schema.Schema.Type<typeof BaseEventRequestSchema>

export const BaseExportRequestSchema = Schema.Struct({
  dateTimeSecondsFormat: Schema.optionalKey(Schema.String),
  zoneId: Schema.optionalKey(ZoneIdSchema),
}).annotate({ description: '' })

export type BaseExportRequestSchema = Schema.Schema.Type<typeof BaseExportRequestSchema>

export const GroupSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  name: Schema.optionalKey(Schema.String),
  roles: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(ApplicationRoleSchema))),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: '' })

export type GroupSchema = Schema.Schema.Type<typeof GroupSchema>

export const BaseGroupEventSchema = Schema.Struct({
  group: Schema.optionalKey(GroupSchema),
  createInstant: Schema.optionalKey(ZonedDateTimeSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  info: Schema.optionalKey(EventInfoSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(EventTypeSchema),
}).annotate({ description: 'Base class for all {@link Group} and {@link GroupMember} events.' })

export type BaseGroupEventSchema = Schema.Schema.Type<typeof BaseGroupEventSchema>

export const BaseIdentityProviderApplicationConfigurationSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  createRegistration: Schema.optionalKey(Schema.Boolean),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type BaseIdentityProviderApplicationConfigurationSchema = Schema.Schema.Type<
  typeof BaseIdentityProviderApplicationConfigurationSchema
>

export const DeviceInfoSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  lastAccessedAddress: Schema.optionalKey(Schema.String),
  lastAccessedInstant: Schema.optionalKey(ZonedDateTimeSchema),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
}).annotate({ description: '' })

export type DeviceInfoSchema = Schema.Schema.Type<typeof DeviceInfoSchema>

export const MetaDataSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  device: Schema.optionalKey(DeviceInfoSchema),
  resources: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  scopes: Schema.optionalKey(Schema.Array(Schema.Unknown).check(Schema.isUnique())),
})

export type MetaDataSchema = Schema.Schema.Type<typeof MetaDataSchema>

export const BaseLoginRequestSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  botDetectionScore: Schema.optionalKey(Schema.Number),
  ipAddress: Schema.optionalKey(Schema.String),
  metaData: Schema.optionalKey(MetaDataSchema),
  newDevice: Schema.optionalKey(Schema.Boolean),
  noJWT: Schema.optionalKey(Schema.Boolean),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({ description: '' })

export type BaseLoginRequestSchema = Schema.Schema.Type<typeof BaseLoginRequestSchema>

export const MessengerTypeSchema = Schema.Literals(['Generic', 'Kafka', 'Twilio']).annotate({
  description: '',
})

export type MessengerTypeSchema = Schema.Schema.Type<typeof MessengerTypeSchema>

export const BaseMessengerConfigurationSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  debug: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  messageTypes: Schema.optionalKey(Schema.Array(Schema.Unknown).check(Schema.isUnique())),
  name: Schema.optionalKey(Schema.String),
  transport: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(MessengerTypeSchema),
}).annotate({
  description:
    "Do not require a setter for 'type', it is defined by the concrete class and is not mutable",
})

export type BaseMessengerConfigurationSchema = Schema.Schema.Type<
  typeof BaseMessengerConfigurationSchema
>

export const BaseSearchCriteriaSchema = Schema.Struct({
  numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  orderBy: Schema.optionalKey(Schema.String),
  startRow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: '' })

export type BaseSearchCriteriaSchema = Schema.Schema.Type<typeof BaseSearchCriteriaSchema>

export const LocaleSchema = Schema.String.annotate({
  description: 'A Locale object represents a specific geographical, political, or cultural region.',
  jsonSchemaExamples: ['en_US'],
})

export type LocaleSchema = Schema.Schema.Type<typeof LocaleSchema>

export const LocalDateSchema = Schema.String.check(
  Schema.isPattern(/^[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]$/),
).annotate({
  description: 'A date without a time-zone in the ISO-8601 calendar system, such as 2007-12-03.',
  jsonSchemaExamples: ['2007-12-03'],
})

export type LocalDateSchema = Schema.Schema.Type<typeof LocalDateSchema>

export const TwoFactorMethodSchema = Schema.Struct({
  authenticator: Schema.optionalKey(AuthenticatorConfigurationSchema),
  email: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  lastUsed: Schema.optionalKey(Schema.Boolean),
  method: Schema.optionalKey(Schema.String),
  mobilePhone: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  secret: Schema.optionalKey(Schema.String),
}).annotate({ description: '' })

export type TwoFactorMethodSchema = Schema.Schema.Type<typeof TwoFactorMethodSchema>

export const UserTwoFactorConfigurationSchema = Schema.Struct({
  methods: Schema.optionalKey(Schema.Array(TwoFactorMethodSchema)),
  recoveryCodes: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ description: '' })

export type UserTwoFactorConfigurationSchema = Schema.Schema.Type<
  typeof UserTwoFactorConfigurationSchema
>

export const GroupMemberSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  groupId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: "A User's membership into a Group" })

export type GroupMemberSchema = Schema.Schema.Type<typeof GroupMemberSchema>

export const ContentStatusSchema = Schema.Literals(['ACTIVE', 'PENDING', 'REJECTED']).annotate({
  description: 'Status for content like usernames, profile attributes, etc.',
})

export type ContentStatusSchema = Schema.Schema.Type<typeof ContentStatusSchema>

export const UserRegistrationSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  preferredLanguages: Schema.optionalKey(Schema.Array(LocaleSchema)),
  tokens: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  authenticationToken: Schema.optionalKey(Schema.String),
  cleanSpeakId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastLoginInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  roles: Schema.optionalKey(Schema.Array(Schema.Unknown).check(Schema.isUnique())),
  timezone: Schema.optionalKey(ZoneIdSchema),
  username: Schema.optionalKey(Schema.String),
  usernameStatus: Schema.optionalKey(ContentStatusSchema),
  verified: Schema.optionalKey(Schema.Boolean),
  verifiedInstant: Schema.optionalKey(ZonedDateTimeSchema),
}).annotate({ description: 'User registration information for a single application.' })

export type UserRegistrationSchema = Schema.Schema.Type<typeof UserRegistrationSchema>

export const IdentityTypeSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Model identity types provided by FusionAuth.' })

export type IdentityTypeSchema = Schema.Schema.Type<typeof IdentityTypeSchema>

export const IdentityVerifiedReasonSchema = Schema.Literals([
  'Skipped',
  'Trusted',
  'Unverifiable',
  'Implicit',
  'Pending',
  'Completed',
  'Disabled',
  'Administrative',
  'Import',
]).annotate({
  description: 'Models the reason that {@link UserIdentity#verified} was set to true or false.',
})

export type IdentityVerifiedReasonSchema = Schema.Schema.Type<typeof IdentityVerifiedReasonSchema>

export const UserIdentitySchema = Schema.Struct({
  displayValue: Schema.optionalKey(Schema.String),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastLoginInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  moderationStatus: Schema.optionalKey(ContentStatusSchema),
  primary: Schema.optionalKey(Schema.Boolean),
  type: Schema.optionalKey(IdentityTypeSchema),
  value: Schema.optionalKey(Schema.String),
  verified: Schema.optionalKey(Schema.Boolean),
  verifiedInstant: Schema.optionalKey(ZonedDateTimeSchema),
  verifiedReason: Schema.optionalKey(IdentityVerifiedReasonSchema),
}).annotate({ description: '' })

export type UserIdentitySchema = Schema.Schema.Type<typeof UserIdentitySchema>

export const BreachedPasswordStatusSchema = Schema.Literals([
  'None',
  'ExactMatch',
  'SubAddressMatch',
  'PasswordOnly',
  'CommonPassword',
]).annotate({ description: '' })

export type BreachedPasswordStatusSchema = Schema.Schema.Type<typeof BreachedPasswordStatusSchema>

export const ChangePasswordReasonSchema = Schema.Literals([
  'Administrative',
  'Breached',
  'Expired',
  'Validation',
]).annotate({ description: '' })

export type ChangePasswordReasonSchema = Schema.Schema.Type<typeof ChangePasswordReasonSchema>

export const UserSchema = Schema.Struct({
  preferredLanguages: Schema.optionalKey(Schema.Array(LocaleSchema)),
  active: Schema.optionalKey(Schema.Boolean),
  birthDate: Schema.optionalKey(LocalDateSchema),
  cleanSpeakId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  email: Schema.optionalKey(Schema.String),
  expiry: Schema.optionalKey(ZonedDateTimeSchema),
  firstName: Schema.optionalKey(Schema.String),
  fullName: Schema.optionalKey(Schema.String),
  imageUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastName: Schema.optionalKey(Schema.String),
  legacyIdentifier: Schema.optionalKey(Schema.String),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  middleName: Schema.optionalKey(Schema.String),
  mobilePhone: Schema.optionalKey(Schema.String),
  parentEmail: Schema.optionalKey(Schema.String),
  phoneNumber: Schema.optionalKey(Schema.String),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  timezone: Schema.optionalKey(ZoneIdSchema),
  twoFactor: Schema.optionalKey(UserTwoFactorConfigurationSchema),
  memberships: Schema.optionalKey(Schema.Array(GroupMemberSchema)),
  registrations: Schema.optionalKey(Schema.Array(UserRegistrationSchema)),
  identities: Schema.optionalKey(Schema.Array(UserIdentitySchema)),
  breachedPasswordLastCheckedInstant: Schema.optionalKey(ZonedDateTimeSchema),
  breachedPasswordStatus: Schema.optionalKey(BreachedPasswordStatusSchema),
  connectorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  encryptionScheme: Schema.optionalKey(Schema.String),
  factor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  lastLoginInstant: Schema.optionalKey(ZonedDateTimeSchema),
  password: Schema.optionalKey(Schema.String),
  passwordChangeReason: Schema.optionalKey(ChangePasswordReasonSchema),
  passwordChangeRequired: Schema.optionalKey(Schema.Boolean),
  passwordLastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  salt: Schema.optionalKey(Schema.String),
  uniqueUsername: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
  usernameStatus: Schema.optionalKey(ContentStatusSchema),
  verified: Schema.optionalKey(Schema.Boolean),
  verifiedInstant: Schema.optionalKey(ZonedDateTimeSchema),
}).annotate({
  description:
    'The public, global view of a User. This object contains all global information about the user including birthdate, registration information  preferred languages, global attributes, etc.',
})

export type UserSchema = Schema.Schema.Type<typeof UserSchema>

export const BaseUserEventSchema = Schema.Struct({
  user: Schema.optionalKey(UserSchema),
  createInstant: Schema.optionalKey(ZonedDateTimeSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  info: Schema.optionalKey(EventInfoSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(EventTypeSchema),
}).annotate({ description: 'Base class for all {@link User}-related events.' })

export type BaseUserEventSchema = Schema.Schema.Type<typeof BaseUserEventSchema>

export const BreachActionSchema = Schema.Literals([
  'Off',
  'RecordOnly',
  'NotifyUser',
  'RequireChange',
])

export type BreachActionSchema = Schema.Schema.Type<typeof BreachActionSchema>

export const BreachMatchModeSchema = Schema.Literals(['Low', 'Medium', 'High'])

export type BreachMatchModeSchema = Schema.Schema.Type<typeof BreachMatchModeSchema>

export const BreachedPasswordTenantMetricSchema = Schema.Struct({
  actionRequired: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  matchedCommonPasswordCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  matchedExactCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  matchedPasswordCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  matchedSubAddressCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  passwordsCheckedCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: '' })

export type BreachedPasswordTenantMetricSchema = Schema.Schema.Type<
  typeof BreachedPasswordTenantMetricSchema
>

export const HTTPMethodSchema = Schema.Literals([
  'GET',
  'POST',
  'PUT',
  'DELETE',
  'HEAD',
  'OPTIONS',
  'PATCH',
]).annotate({ description: '' })

export type HTTPMethodSchema = Schema.Schema.Type<typeof HTTPMethodSchema>

export const CORSConfigurationSchema = Schema.Struct({
  allowCredentials: Schema.optionalKey(Schema.Boolean),
  allowedHeaders: Schema.optionalKey(Schema.Array(Schema.String)),
  allowedMethods: Schema.optionalKey(Schema.Array(HTTPMethodSchema)),
  allowedOrigins: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  debug: Schema.optionalKey(Schema.Boolean),
  exposedHeaders: Schema.optionalKey(Schema.Array(Schema.String)),
  preflightMaxAgeInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type CORSConfigurationSchema = Schema.Schema.Type<typeof CORSConfigurationSchema>

export const CaptchaMethodSchema = Schema.Literals([
  'GoogleRecaptchaV2',
  'GoogleRecaptchaV3',
  'HCaptcha',
  'HCaptchaEnterprise',
]).annotate({ description: '' })

export type CaptchaMethodSchema = Schema.Schema.Type<typeof CaptchaMethodSchema>

export const CertificateInformationSchema = Schema.Struct({
  issuer: Schema.optionalKey(Schema.String),
  md5Fingerprint: Schema.optionalKey(Schema.String),
  serialNumber: Schema.optionalKey(Schema.String),
  sha1Fingerprint: Schema.optionalKey(Schema.String),
  sha1Thumbprint: Schema.optionalKey(Schema.String),
  sha256Fingerprint: Schema.optionalKey(Schema.String),
  sha256Thumbprint: Schema.optionalKey(Schema.String),
  subject: Schema.optionalKey(Schema.String),
  validFrom: Schema.optionalKey(ZonedDateTimeSchema),
  validTo: Schema.optionalKey(ZonedDateTimeSchema),
})

export type CertificateInformationSchema = Schema.Schema.Type<typeof CertificateInformationSchema>

export const ChangePasswordRequestSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  changePasswordId: Schema.optionalKey(Schema.String),
  currentPassword: Schema.optionalKey(Schema.String),
  loginId: Schema.optionalKey(Schema.String),
  loginIdTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  password: Schema.optionalKey(Schema.String),
  refreshToken: Schema.optionalKey(Schema.String),
  trustChallenge: Schema.optionalKey(Schema.String),
  trustToken: Schema.optionalKey(Schema.String),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({ description: 'Change password request object.' })

export type ChangePasswordRequestSchema = Schema.Schema.Type<typeof ChangePasswordRequestSchema>

export const ChangePasswordResponseSchema = Schema.Struct({
  oneTimePassword: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
}).annotate({ description: 'Change password response object.' })

export type ChangePasswordResponseSchema = Schema.Schema.Type<typeof ChangePasswordResponseSchema>

export const CimdClientRegistrationResourceOverrideSchema = Schema.Struct({
  providedScopePolicy: Schema.optionalKey(ProvidedScopePolicySchema),
  scopes: Schema.optionalKey(Schema.Array(ApplicationOAuthScopeSchema)),
}).annotate({
  description:
    'Application configuration overrides for one OAuth resource requested by a CIMD client registration.',
})

export type CimdClientRegistrationResourceOverrideSchema = Schema.Schema.Type<
  typeof CimdClientRegistrationResourceOverrideSchema
>

export const CimdClientRegistrationStateSchema = Schema.Literals([
  'Active',
  'Grace',
  'Expired',
]).annotate({
  description:
    'The computed lifecycle state of a {@link CimdClientRegistration}. Never persisted; derived at read time from  {@code cacheExpirationInstant} and {@code graceExpirationInstant}.',
})

export type CimdClientRegistrationStateSchema = Schema.Schema.Type<
  typeof CimdClientRegistrationStateSchema
>

export const CimdClientRegistrationSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  cacheExpirationInstant: Schema.optionalKey(ZonedDateTimeSchema),
  cimdDomainId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  clientIdUrl: Schema.optionalKey(Schema.String),
  clientName: Schema.optionalKey(Schema.String),
  clientUri: Schema.optionalKey(Schema.String),
  graceExpirationInstant: Schema.optionalKey(ZonedDateTimeSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  jwtPopulateLambdaId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  overridesByResource: Schema.optionalKey(
    Schema.Record(Schema.String, CimdClientRegistrationResourceOverrideSchema),
  ),
  redirectUris: Schema.optionalKey(Schema.Array(Schema.String)),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  state: Schema.optionalKey(CimdClientRegistrationStateSchema),
}).annotate({
  description:
    'A CIMD (Client ID Metadata Document) client registration. Represents one concrete, fetched {@code client_id} URL registered against  a {@link CimdDomain}.',
})

export type CimdClientRegistrationSchema = Schema.Schema.Type<typeof CimdClientRegistrationSchema>

export const CimdClientRegistrationDecisionSchema = Schema.Literals([
  'ALLOW',
  'DENY',
  'REVOKE',
]).annotate({ description: 'The decision returned by a CIMD Client Registration lambda.' })

export type CimdClientRegistrationDecisionSchema = Schema.Schema.Type<
  typeof CimdClientRegistrationDecisionSchema
>

export const CimdClientRegistrationResponseSchema = Schema.Struct({
  registration: Schema.optionalKey(CimdClientRegistrationSchema),
}).annotate({ description: 'CIMD client registration API response object.' })

export type CimdClientRegistrationResponseSchema = Schema.Schema.Type<
  typeof CimdClientRegistrationResponseSchema
>

export const CimdClientRegistrationSearchCriteriaSchema = Schema.Struct({
  cimdDomainId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  clientId: Schema.optionalKey(Schema.String),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  orderBy: Schema.optionalKey(Schema.String),
  startRow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: 'Search criteria for CIMD client registrations.' })

export type CimdClientRegistrationSearchCriteriaSchema = Schema.Schema.Type<
  typeof CimdClientRegistrationSearchCriteriaSchema
>

export const CimdClientRegistrationSearchRequestSchema = Schema.Struct({
  search: Schema.optionalKey(CimdClientRegistrationSearchCriteriaSchema),
}).annotate({ description: 'Search request for CIMD client registrations.' })

export type CimdClientRegistrationSearchRequestSchema = Schema.Schema.Type<
  typeof CimdClientRegistrationSearchRequestSchema
>

export const CimdClientRegistrationSearchResponseSchema = Schema.Struct({
  registrations: Schema.optionalKey(Schema.Array(CimdClientRegistrationSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'CIMD client registration search response.' })

export type CimdClientRegistrationSearchResponseSchema = Schema.Schema.Type<
  typeof CimdClientRegistrationSearchResponseSchema
>

export const CimdDomainOAuthScopeSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  defaultConsentDetail: Schema.optionalKey(Schema.String),
  defaultConsentMessage: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  domainId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  name: Schema.optionalKey(Schema.String),
  required: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'A custom OAuth scope for a CIMD domain.' })

export type CimdDomainOAuthScopeSchema = Schema.Schema.Type<typeof CimdDomainOAuthScopeSchema>

export const CimdDomainSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  allowLocalhostRedirectUris: Schema.optionalKey(Schema.Boolean),
  authorizedResourceUris: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  consentMode: Schema.optionalKey(OAuthScopeConsentModeSchema),
  debug: Schema.optionalKey(Schema.Boolean),
  domain: Schema.optionalKey(Schema.String),
  gracePeriodInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  jwtPopulateLambdaId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  maxCacheTtlInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  providedScopePolicy: Schema.optionalKey(ProvidedScopePolicySchema),
  registrationLambdaId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  scopes: Schema.optionalKey(Schema.Array(CimdDomainOAuthScopeSchema)),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({
  description:
    'A CIMD (Client ID Metadata Document) domain. Represents one trusted {@code client_id} domain (or the wildcard {@code } for open mode)  within a tenant.',
})

export type CimdDomainSchema = Schema.Schema.Type<typeof CimdDomainSchema>

export const CimdDomainOAuthScopeRequestSchema = Schema.Struct({
  scope: Schema.optionalKey(CimdDomainOAuthScopeSchema),
}).annotate({ description: 'The CIMD domain OAuth scope API request object.' })

export type CimdDomainOAuthScopeRequestSchema = Schema.Schema.Type<
  typeof CimdDomainOAuthScopeRequestSchema
>

export const CimdDomainOAuthScopeResponseSchema = Schema.Struct({
  scope: Schema.optionalKey(CimdDomainOAuthScopeSchema),
}).annotate({ description: 'The CIMD domain OAuth scope API response object.' })

export type CimdDomainOAuthScopeResponseSchema = Schema.Schema.Type<
  typeof CimdDomainOAuthScopeResponseSchema
>

export const CimdDomainRequestSchema = Schema.Struct({
  domain: Schema.optionalKey(CimdDomainSchema),
}).annotate({ description: 'CIMD domain API request object.' })

export type CimdDomainRequestSchema = Schema.Schema.Type<typeof CimdDomainRequestSchema>

export const CimdDomainResponseSchema = Schema.Struct({
  domain: Schema.optionalKey(CimdDomainSchema),
  domains: Schema.optionalKey(Schema.Array(CimdDomainSchema)),
}).annotate({ description: 'CIMD domain API response object.' })

export type CimdDomainResponseSchema = Schema.Schema.Type<typeof CimdDomainResponseSchema>

export const CimdDomainSearchCriteriaSchema = Schema.Struct({
  domain: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  orderBy: Schema.optionalKey(Schema.String),
  startRow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: 'Search criteria for CIMD domains.' })

export type CimdDomainSearchCriteriaSchema = Schema.Schema.Type<
  typeof CimdDomainSearchCriteriaSchema
>

export const CimdDomainSearchRequestSchema = Schema.Struct({
  search: Schema.optionalKey(CimdDomainSearchCriteriaSchema),
}).annotate({ description: 'Search request for CIMD domains.' })

export type CimdDomainSearchRequestSchema = Schema.Schema.Type<typeof CimdDomainSearchRequestSchema>

export const CimdDomainSearchResponseSchema = Schema.Struct({
  domains: Schema.optionalKey(Schema.Array(CimdDomainSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'CIMD domain search response.' })

export type CimdDomainSearchResponseSchema = Schema.Schema.Type<
  typeof CimdDomainSearchResponseSchema
>

export const CimdRegistrationFailedReasonSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Information about why a CIMD client registration failed.' })

export type CimdRegistrationFailedReasonSchema = Schema.Schema.Type<
  typeof CimdRegistrationFailedReasonSchema
>

export const CimdRegistrationFailedEventSchema = Schema.Struct({
  cimdDomainId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  clientId: Schema.optionalKey(Schema.String),
  reason: Schema.optionalKey(CimdRegistrationFailedReasonSchema),
  resource: Schema.optionalKey(Schema.String),
  createInstant: Schema.optionalKey(ZonedDateTimeSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  info: Schema.optionalKey(EventInfoSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(EventTypeSchema),
}).annotate({
  description:
    'Models the CIMD Registration Failed Event.  <p>  This event is fired when a CIMD client registration fails. This event cannot be made transactional.',
})

export type CimdRegistrationFailedEventSchema = Schema.Schema.Type<
  typeof CimdRegistrationFailedEventSchema
>

export const CimdRegistrationFailedReasonCodeSchema = Schema.Struct({}).annotate({
  description: 'Reasons why a CIMD client registration failed.',
})

export type CimdRegistrationFailedReasonCodeSchema = Schema.Schema.Type<
  typeof CimdRegistrationFailedReasonCodeSchema
>

export const CimdRegistrationSuccessEventSchema = Schema.Struct({
  cimdClientRegistrationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  cimdDomainId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  clientId: Schema.optionalKey(Schema.String),
  clientName: Schema.optionalKey(Schema.String),
  resource: Schema.optionalKey(Schema.String),
  createInstant: Schema.optionalKey(ZonedDateTimeSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  info: Schema.optionalKey(EventInfoSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(EventTypeSchema),
}).annotate({
  description:
    'Models the CIMD Registration Success Event.  <p>  This event is fired when a CIMD client registration succeeds. This event cannot be made transactional.',
})

export type CimdRegistrationSuccessEventSchema = Schema.Schema.Type<
  typeof CimdRegistrationSuccessEventSchema
>

export const ClientAuthenticationMethodSchema = Schema.Literals([
  'none',
  'client_secret_basic',
  'client_secret_post',
])

export type ClientAuthenticationMethodSchema = Schema.Schema.Type<
  typeof ClientAuthenticationMethodSchema
>

export const ClientCredentialsAccessTokenIntrospectRequestSchema = Schema.Struct({
  tenantId: Schema.optionalKey(Schema.String),
  token: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Contains the parameters used to introspect an access token that was obtained via the client credentials grant.',
})

export type ClientCredentialsAccessTokenIntrospectRequestSchema = Schema.Schema.Type<
  typeof ClientCredentialsAccessTokenIntrospectRequestSchema
>

export const ClientCredentialsGrantRequestSchema = Schema.Struct({
  client_id: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  grant_type: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
  tenantId: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'The request object to make a Client Credentials grant request to obtain an access token.',
})

export type ClientCredentialsGrantRequestSchema = Schema.Schema.Type<
  typeof ClientCredentialsGrantRequestSchema
>

export const ClientMetadataSchema = Schema.Struct({
  clientId: Schema.optionalKey(Schema.String),
  clientIdHost: Schema.optionalKey(Schema.String),
  clientIdPath: Schema.optionalKey(Schema.String),
  clientName: Schema.optionalKey(Schema.String),
  clientUri: Schema.optionalKey(Schema.String),
  clientUriHost: Schema.optionalKey(Schema.String),
  clientUriPath: Schema.optionalKey(Schema.String),
  redirectUris: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  description:
    "Represents the inbound lambda parameter 'clientMetadata' for CIMD Client Registration lambdas.",
})

export type ClientMetadataSchema = Schema.Schema.Type<typeof ClientMetadataSchema>

export const ClientRegistrationContextSchema = Schema.Struct({
  authenticationThreats: Schema.optionalKey(Schema.Array(Schema.Unknown).check(Schema.isUnique())),
  eventInfo: Schema.optionalKey(EventInfoSchema),
  resource: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    "Represents the inbound lambda parameter 'context' for CIMD Client Registration lambdas.",
})

export type ClientRegistrationContextSchema = Schema.Schema.Type<
  typeof ClientRegistrationContextSchema
>

export const ClientRegistrationLambdaResultSchema = Schema.Struct({
  decision: Schema.optionalKey(CimdClientRegistrationDecisionSchema),
  jwtPopulateLambdaId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  providedScopePolicy: Schema.optionalKey(ProvidedScopePolicySchema),
  scopes: Schema.optionalKey(Schema.Array(CimdDomainOAuthScopeSchema)),
  ttlInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({
  description:
    "Represents the outbound parameter 'result' for CIMD Client Registration lambdas. The parameter is pre-populated with defaults from the CIMD Domain  configuration",
})

export type ClientRegistrationLambdaResultSchema = Schema.Schema.Type<
  typeof ClientRegistrationLambdaResultSchema
>

export const ClientRiskSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    "Represents the inbound lambda parameter 'clientRisk' inside the 'context' parameter for MFA Required lambdas.",
})

export type ClientRiskSchema = Schema.Schema.Type<typeof ClientRiskSchema>

export const ClientRiskConfigurationSchema = Schema.Struct({
  blocklistedIp: Schema.optionalKey(Schema.Boolean),
  botDetected: Schema.optionalKey(Schema.Boolean),
  dormantAccount: Schema.optionalKey(Schema.Boolean),
  dormantPassword: Schema.optionalKey(Schema.Boolean),
  impossibleTravel: Schema.optionalKey(Schema.Boolean),
  recentIdentityChange: Schema.optionalKey(Schema.Boolean),
  recentPasswordChange: Schema.optionalKey(Schema.Boolean),
  suspiciousUserAgent: Schema.optionalKey(Schema.Boolean),
  unrecognizedDevice: Schema.optionalKey(Schema.Boolean),
  untrustedDevice: Schema.optionalKey(Schema.Boolean),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description:
    'Flags to enable or disable specific risk signals that contribute to the composite client risk calculation.',
})

export type ClientRiskConfigurationSchema = Schema.Schema.Type<typeof ClientRiskConfigurationSchema>

export const ConnectorLambdaConfigurationSchema = Schema.Struct({
  reconcileId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
})

export type ConnectorLambdaConfigurationSchema = Schema.Schema.Type<
  typeof ConnectorLambdaConfigurationSchema
>

export const ConnectorPolicySchema = Schema.Struct({
  connectorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  domains: Schema.optionalKey(Schema.Array(Schema.Unknown).check(Schema.isUnique())),
  migrate: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type ConnectorPolicySchema = Schema.Schema.Type<typeof ConnectorPolicySchema>

export const ConnectorRequestSchema = Schema.Struct({
  connector: Schema.optionalKey(BaseConnectorConfigurationSchema),
}).annotate({ description: '' })

export type ConnectorRequestSchema = Schema.Schema.Type<typeof ConnectorRequestSchema>

export const ConnectorResponseSchema = Schema.Struct({
  connector: Schema.optionalKey(BaseConnectorConfigurationSchema),
  connectors: Schema.optionalKey(Schema.Array(BaseConnectorConfigurationSchema)),
}).annotate({ description: '' })

export type ConnectorResponseSchema = Schema.Schema.Type<typeof ConnectorResponseSchema>

export const LocalizedIntegersSchema = Schema.Struct({}).annotate({
  description: 'Models a set of localized Integers that can be stored as JSON.',
})

export type LocalizedIntegersSchema = Schema.Schema.Type<typeof LocalizedIntegersSchema>

export const EmailPlusSchema = Schema.Struct({
  emailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  maximumTimeToSendEmailInHours: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  minimumTimeToSendEmailInHours: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type EmailPlusSchema = Schema.Schema.Type<typeof EmailPlusSchema>

export const ConsentSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  consentEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  countryMinimumAgeForSelfConsent: Schema.optionalKey(LocalizedIntegersSchema),
  defaultMinimumAgeForSelfConsent: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  emailPlus: Schema.optionalKey(EmailPlusSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  multipleValuesAllowed: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  values: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ description: 'Models a consent.' })

export type ConsentSchema = Schema.Schema.Type<typeof ConsentSchema>

export const ConsentRequestSchema = Schema.Struct({
  consent: Schema.optionalKey(ConsentSchema),
}).annotate({ description: 'API request for User consent types.' })

export type ConsentRequestSchema = Schema.Schema.Type<typeof ConsentRequestSchema>

export const ConsentResponseSchema = Schema.Struct({
  consent: Schema.optionalKey(ConsentSchema),
  consents: Schema.optionalKey(Schema.Array(ConsentSchema)),
}).annotate({ description: 'API response for consent.' })

export type ConsentResponseSchema = Schema.Schema.Type<typeof ConsentResponseSchema>

export const ConsentSearchCriteriaSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  orderBy: Schema.optionalKey(Schema.String),
  startRow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: 'Search criteria for Consents' })

export type ConsentSearchCriteriaSchema = Schema.Schema.Type<typeof ConsentSearchCriteriaSchema>

export const ConsentSearchRequestSchema = Schema.Struct({
  search: Schema.optionalKey(ConsentSearchCriteriaSchema),
}).annotate({ description: 'Search request for Consents' })

export type ConsentSearchRequestSchema = Schema.Schema.Type<typeof ConsentSearchRequestSchema>

export const ConsentSearchResponseSchema = Schema.Struct({
  consents: Schema.optionalKey(Schema.Array(ConsentSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'Consent search response' })

export type ConsentSearchResponseSchema = Schema.Schema.Type<typeof ConsentSearchResponseSchema>

export const ConsentStatusSchema = Schema.Literals(['Active', 'Revoked']).annotate({
  description: 'Models a consent.',
})

export type ConsentStatusSchema = Schema.Schema.Type<typeof ConsentStatusSchema>

export const MultiFactorActionSchema = Schema.Literals([
  'changePassword',
  'login',
  'stepUp',
]).annotate({
  description:
    'Communicate various actionscontexts in which multi-factor authentication can be used.',
})

export type MultiFactorActionSchema = Schema.Schema.Type<typeof MultiFactorActionSchema>

export const StartInstantSchema = Schema.Struct({
  applications: Schema.optionalKey(Schema.Record(Schema.String, ZonedDateTimeSchema)),
  tenant: Schema.optionalKey(ZonedDateTimeSchema),
})

export type StartInstantSchema = Schema.Schema.Type<typeof StartInstantSchema>

export const TrustSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  expirationInstant: Schema.optionalKey(ZonedDateTimeSchema),
  id: Schema.optionalKey(Schema.String),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  startInstants: Schema.optionalKey(StartInstantSchema),
  state: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({
  description:
    "Represents the inbound lambda parameter 'mfaTrust' inside the 'context' parameter for MFA Required lambdas.",
})

export type TrustSchema = Schema.Schema.Type<typeof TrustSchema>

export const PoliciesSchema = Schema.Struct({
  applicationLoginPolicy: Schema.optionalKey(MultiFactorLoginPolicySchema),
  applicationMultiFactorTrustPolicy: Schema.optionalKey(ApplicationMultiFactorTrustPolicySchema),
  tenantLoginPolicy: Schema.optionalKey(MultiFactorLoginPolicySchema),
}).annotate({
  description: "Represents the inbound lambda parameter 'policies' for MFA Required lambdas.",
})

export type PoliciesSchema = Schema.Schema.Type<typeof PoliciesSchema>

export const ContextSchema = Schema.Struct({
  accessToken: Schema.optionalKey(Schema.String),
  action: Schema.optionalKey(MultiFactorActionSchema),
  application: Schema.optionalKey(ApplicationSchema),
  authenticationThreats: Schema.optionalKey(Schema.Array(Schema.Unknown).check(Schema.isUnique())),
  authenticationType: Schema.optionalKey(Schema.String),
  clientRisk: Schema.optionalKey(ClientRiskSchema),
  eventInfo: Schema.optionalKey(EventInfoSchema),
  mfaTrust: Schema.optionalKey(TrustSchema),
  policies: Schema.optionalKey(PoliciesSchema),
}).annotate({
  description: "Represents the inbound lambda parameter 'context' for MFA Required lambdas.",
})

export type ContextSchema = Schema.Schema.Type<typeof ContextSchema>

export const CoseAlgorithmIdentifierSchema = Schema.Literals([
  'ES256',
  'ES384',
  'ES512',
  'RS256',
  'RS384',
  'RS512',
  'PS256',
  'PS384',
  'PS512',
]).annotate({
  description:
    'A number identifying a cryptographic algorithm. Values should be registered with the <a  href="https:www.iana.orgassignmentscosecose.xhtml#algorithms">IANA COSE Algorithms registry<a>',
})

export type CoseAlgorithmIdentifierSchema = Schema.Schema.Type<typeof CoseAlgorithmIdentifierSchema>

export const CoseEllipticCurveSchema = Schema.Literals([
  'Reserved',
  'P256',
  'P384',
  'P521',
  'X25519',
  'X448',
  'Ed25519',
  'Ed448',
  'Secp256k1',
]).annotate({
  description:
    'COSE Elliptic Curve identifier to determine which elliptic curve to use with a given key',
})

export type CoseEllipticCurveSchema = Schema.Schema.Type<typeof CoseEllipticCurveSchema>

export const CoseKeyTypeSchema = Schema.Literals([
  'Reserved',
  'OKP',
  'EC2',
  'RSA',
  'Symmetric',
]).annotate({ description: 'COSE key type' })

export type CoseKeyTypeSchema = Schema.Schema.Type<typeof CoseKeyTypeSchema>

export const CountSchema = Schema.Struct({
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  interval: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: '' })

export type CountSchema = Schema.Schema.Type<typeof CountSchema>

export const CredentialPropertiesOutputSchema = Schema.Struct({
  rk: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'Contains the output for the {@code credProps} extension' })

export type CredentialPropertiesOutputSchema = Schema.Schema.Type<
  typeof CredentialPropertiesOutputSchema
>

export const DailyActiveUserReportResponseSchema = Schema.Struct({
  dailyActiveUsers: Schema.optionalKey(Schema.Array(CountSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'Response for the daily active user report.' })

export type DailyActiveUserReportResponseSchema = Schema.Schema.Type<
  typeof DailyActiveUserReportResponseSchema
>

export const DenialSchema = Schema.Struct({
  error_code: Schema.optionalKey(Schema.String),
  error_description: Schema.optionalKey(Schema.String),
})

export type DenialSchema = Schema.Schema.Type<typeof DenialSchema>

export const DeviceApprovalRequestSchema = Schema.Struct({
  client_id: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  token: Schema.optionalKey(Schema.String),
  user_code: Schema.optionalKey(Schema.String),
}).annotate({ description: 'The request object to approve a device grant.' })

export type DeviceApprovalRequestSchema = Schema.Schema.Type<typeof DeviceApprovalRequestSchema>

export const IdentityProviderLinkSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  displayName: Schema.optionalKey(Schema.String),
  identityProviderId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  identityProviderName: Schema.optionalKey(Schema.String),
  identityProviderType: Schema.optionalKey(IdentityProviderTypeSchema),
  identityProviderUserId: Schema.optionalKey(Schema.String),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastLoginInstant: Schema.optionalKey(ZonedDateTimeSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  token: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: '' })

export type IdentityProviderLinkSchema = Schema.Schema.Type<typeof IdentityProviderLinkSchema>

export const DeviceApprovalResponseSchema = Schema.Struct({
  deviceGrantStatus: Schema.optionalKey(Schema.String),
  deviceInfo: Schema.optionalKey(DeviceInfoSchema),
  identityProviderLink: Schema.optionalKey(IdentityProviderLinkSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: '' })

export type DeviceApprovalResponseSchema = Schema.Schema.Type<typeof DeviceApprovalResponseSchema>

export const DeviceAuthorizationRequestSchema = Schema.Struct({
  client_id: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: '' })

export type DeviceAuthorizationRequestSchema = Schema.Schema.Type<
  typeof DeviceAuthorizationRequestSchema
>

export const DeviceResponseSchema = Schema.Struct({
  device_code: Schema.optionalKey(Schema.String),
  expires_in: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  interval: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  user_code: Schema.optionalKey(Schema.String),
  verification_uri: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  verification_uri_complete: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
}).annotate({ description: '' })

export type DeviceResponseSchema = Schema.Schema.Type<typeof DeviceResponseSchema>

export const DeviceTypeSchema = Schema.Literals([
  'BROWSER',
  'DESKTOP',
  'LAPTOP',
  'MOBILE',
  'OTHER',
  'SERVER',
  'TABLET',
  'TV',
  'UNKNOWN',
])

export type DeviceTypeSchema = Schema.Schema.Type<typeof DeviceTypeSchema>

export const PendingIdPLinkSchema = Schema.Struct({
  displayName: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  identityProviderId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  identityProviderLinks: Schema.optionalKey(Schema.Array(IdentityProviderLinkSchema)),
  identityProviderName: Schema.optionalKey(Schema.String),
  identityProviderTenantConfiguration: Schema.optionalKey(
    IdentityProviderTenantConfigurationSchema,
  ),
  identityProviderType: Schema.optionalKey(IdentityProviderTypeSchema),
  identityProviderUserId: Schema.optionalKey(Schema.String),
  user: Schema.optionalKey(UserSchema),
  username: Schema.optionalKey(Schema.String),
}).annotate({ description: '' })

export type PendingIdPLinkSchema = Schema.Schema.Type<typeof PendingIdPLinkSchema>

export const DeviceUserCodeResponseSchema = Schema.Struct({
  client_id: Schema.optionalKey(Schema.String),
  deviceInfo: Schema.optionalKey(DeviceInfoSchema),
  expires_in: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pendingIdPLink: Schema.optionalKey(PendingIdPLinkSchema),
  scope: Schema.optionalKey(Schema.String),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  user_code: Schema.optionalKey(Schema.String),
}).annotate({ description: '' })

export type DeviceUserCodeResponseSchema = Schema.Schema.Type<typeof DeviceUserCodeResponseSchema>

export const DisplayableRawLoginSchema = Schema.Struct({
  applicationName: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(LocationSchema),
  loginId: Schema.optionalKey(Schema.String),
  loginIdType: Schema.optionalKey(IdentityTypeSchema),
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  instant: Schema.optionalKey(ZonedDateTimeSchema),
  ipAddress: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({
  description: 'A displayable raw login that includes application name and user loginId.',
})

export type DisplayableRawLoginSchema = Schema.Schema.Type<typeof DisplayableRawLoginSchema>

export const DomainBasedIdentityProviderSchema = Schema.Struct({}).annotate({
  description: 'Interface for all identity providers that can be domain based.',
})

export type DomainBasedIdentityProviderSchema = Schema.Schema.Type<
  typeof DomainBasedIdentityProviderSchema
>

export const EmailAddressSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String),
  display: Schema.optionalKey(Schema.String),
}).annotate({ description: 'An email address.' })

export type EmailAddressSchema = Schema.Schema.Type<typeof EmailAddressSchema>

export const EmailSchema = Schema.Struct({
  attachments: Schema.optionalKey(Schema.Array(AttachmentSchema)),
  bcc: Schema.optionalKey(Schema.Array(EmailAddressSchema)),
  cc: Schema.optionalKey(Schema.Array(EmailAddressSchema)),
  from: Schema.optionalKey(EmailAddressSchema),
  html: Schema.optionalKey(Schema.String),
  replyTo: Schema.optionalKey(EmailAddressSchema),
  subject: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(Schema.String),
  to: Schema.optionalKey(Schema.Array(EmailAddressSchema)),
}).annotate({ description: 'This class is an abstraction of a simple email message.' })

export type EmailSchema = Schema.Schema.Type<typeof EmailSchema>

export const EmailHeaderSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
}).annotate({ description: '' })

export type EmailHeaderSchema = Schema.Schema.Type<typeof EmailHeaderSchema>

export const EmailSecurityTypeSchema = Schema.Literals(['NONE', 'SSL', 'TLS'])

export type EmailSecurityTypeSchema = Schema.Schema.Type<typeof EmailSecurityTypeSchema>

export const EmailUnverifiedOptionsSchema = Schema.Struct({
  allowEmailChangeWhenGated: Schema.optionalKey(Schema.Boolean),
  behavior: Schema.optionalKey(UnverifiedBehaviorSchema),
}).annotate({ description: '' })

export type EmailUnverifiedOptionsSchema = Schema.Schema.Type<typeof EmailUnverifiedOptionsSchema>

export const EmailConfigurationSchema = Schema.Struct({
  additionalHeaders: Schema.optionalKey(Schema.Array(EmailHeaderSchema)),
  adminTwoFactorMethodRemoveEmailTemplateId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()),
  ),
  debug: Schema.optionalKey(Schema.Boolean),
  defaultFromEmail: Schema.optionalKey(Schema.String),
  defaultFromName: Schema.optionalKey(Schema.String),
  emailUpdateEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  emailVerifiedEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  forgotPasswordEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  host: Schema.optionalKey(Schema.String),
  implicitEmailVerificationAllowed: Schema.optionalKey(Schema.Boolean),
  loginIdInUseOnCreateEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  loginIdInUseOnUpdateEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  loginNewDeviceEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  loginSuspiciousEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  password: Schema.optionalKey(Schema.String),
  passwordResetSuccessEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  passwordUpdateEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  passwordlessEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  properties: Schema.optionalKey(Schema.String),
  security: Schema.optionalKey(EmailSecurityTypeSchema),
  setPasswordEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  twoFactorMethodAddEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  twoFactorMethodRemoveEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  unverified: Schema.optionalKey(EmailUnverifiedOptionsSchema),
  username: Schema.optionalKey(Schema.String),
  verificationEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  verificationStrategy: Schema.optionalKey(VerificationStrategySchema),
  verifyEmail: Schema.optionalKey(Schema.Boolean),
  verifyEmailWhenChanged: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type EmailConfigurationSchema = Schema.Schema.Type<typeof EmailConfigurationSchema>

export const LocalizedStringsSchema = Schema.Struct({}).annotate({
  description: 'Models a set of localized Strings that can be stored as JSON.',
})

export type LocalizedStringsSchema = Schema.Schema.Type<typeof LocalizedStringsSchema>

export const EmailTemplateSchema = Schema.Struct({
  defaultFromName: Schema.optionalKey(Schema.String),
  defaultHtmlTemplate: Schema.optionalKey(Schema.String),
  defaultSubject: Schema.optionalKey(Schema.String),
  defaultTextTemplate: Schema.optionalKey(Schema.String),
  fromEmail: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  localizedFromNames: Schema.optionalKey(LocalizedStringsSchema),
  localizedHtmlTemplates: Schema.optionalKey(LocalizedStringsSchema),
  localizedSubjects: Schema.optionalKey(LocalizedStringsSchema),
  localizedTextTemplates: Schema.optionalKey(LocalizedStringsSchema),
  name: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Stores an email template used to send emails to users.' })

export type EmailTemplateSchema = Schema.Schema.Type<typeof EmailTemplateSchema>

export const EmailTemplateErrorsSchema = Schema.Struct({
  parseErrors: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  renderErrors: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type EmailTemplateErrorsSchema = Schema.Schema.Type<typeof EmailTemplateErrorsSchema>

export const EmailTemplateRequestSchema = Schema.Struct({
  emailTemplate: Schema.optionalKey(EmailTemplateSchema),
}).annotate({ description: 'Email template request.' })

export type EmailTemplateRequestSchema = Schema.Schema.Type<typeof EmailTemplateRequestSchema>

export const EmailTemplateResponseSchema = Schema.Struct({
  emailTemplate: Schema.optionalKey(EmailTemplateSchema),
  emailTemplates: Schema.optionalKey(Schema.Array(EmailTemplateSchema)),
}).annotate({ description: 'Email template response.' })

export type EmailTemplateResponseSchema = Schema.Schema.Type<typeof EmailTemplateResponseSchema>

export const EmailTemplateSearchCriteriaSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  orderBy: Schema.optionalKey(Schema.String),
  startRow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: 'Search criteria for Email templates' })

export type EmailTemplateSearchCriteriaSchema = Schema.Schema.Type<
  typeof EmailTemplateSearchCriteriaSchema
>

export const EmailTemplateSearchRequestSchema = Schema.Struct({
  search: Schema.optionalKey(EmailTemplateSearchCriteriaSchema),
}).annotate({ description: 'Search request for email templates' })

export type EmailTemplateSearchRequestSchema = Schema.Schema.Type<
  typeof EmailTemplateSearchRequestSchema
>

export const EmailTemplateSearchResponseSchema = Schema.Struct({
  emailTemplates: Schema.optionalKey(Schema.Array(EmailTemplateSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'Email template search response' })

export type EmailTemplateSearchResponseSchema = Schema.Schema.Type<
  typeof EmailTemplateSearchResponseSchema
>

export const EnableableSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'Something that can be enabled and thus also disabled.' })

export type EnableableSchema = Schema.Schema.Type<typeof EnableableSchema>

export const EntityCreateCompleteEventSchema = Schema.Struct({
  entity: Schema.optionalKey(EntitySchema),
}).annotate({
  description:
    'Models the Entity Create Complete Event.  <p>  This is different than the entity.create event in that it will be sent after the entity has been created. This event cannot be made  transactional.',
})

export type EntityCreateCompleteEventSchema = Schema.Schema.Type<
  typeof EntityCreateCompleteEventSchema
>

export const EntityCreateEventSchema = Schema.Struct({
  entity: Schema.optionalKey(EntitySchema),
}).annotate({ description: 'Models the Entity Create Event.' })

export type EntityCreateEventSchema = Schema.Schema.Type<typeof EntityCreateEventSchema>

export const EntityDeleteCompleteEventSchema = Schema.Struct({
  entity: Schema.optionalKey(EntitySchema),
}).annotate({
  description:
    'Models the Entity Delete Complete Event.  <p>  This is different than the entity.delete event in that it will be sent after the entity has been deleted. This event cannot be made  transactional.',
})

export type EntityDeleteCompleteEventSchema = Schema.Schema.Type<
  typeof EntityDeleteCompleteEventSchema
>

export const EntityDeleteEventSchema = Schema.Struct({
  entity: Schema.optionalKey(EntitySchema),
}).annotate({ description: 'Models the Entity Delete Event.' })

export type EntityDeleteEventSchema = Schema.Schema.Type<typeof EntityDeleteEventSchema>

export const EntityGrantSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  entity: Schema.optionalKey(EntitySchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  permissions: Schema.optionalKey(Schema.Array(Schema.Unknown).check(Schema.isUnique())),
  recipientEntityId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: 'A grant for an entity to a user or another entity.' })

export type EntityGrantSchema = Schema.Schema.Type<typeof EntityGrantSchema>

export const EntityGrantRequestSchema = Schema.Struct({
  grant: Schema.optionalKey(EntityGrantSchema),
}).annotate({ description: 'Entity grant API request object.' })

export type EntityGrantRequestSchema = Schema.Schema.Type<typeof EntityGrantRequestSchema>

export const EntityGrantResponseSchema = Schema.Struct({
  grants: Schema.optionalKey(Schema.Array(EntityGrantSchema)),
  grant: Schema.optionalKey(EntityGrantSchema),
}).annotate({ description: 'Entity grant API response object.' })

export type EntityGrantResponseSchema = Schema.Schema.Type<typeof EntityGrantResponseSchema>

export const EntityGrantSearchCriteriaSchema = Schema.Struct({
  entityId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  orderBy: Schema.optionalKey(Schema.String),
  startRow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: 'Search criteria for entity grants.' })

export type EntityGrantSearchCriteriaSchema = Schema.Schema.Type<
  typeof EntityGrantSearchCriteriaSchema
>

export const EntityGrantSearchRequestSchema = Schema.Struct({
  search: Schema.optionalKey(EntityGrantSearchCriteriaSchema),
}).annotate({ description: 'Search request for entity grants.' })

export type EntityGrantSearchRequestSchema = Schema.Schema.Type<
  typeof EntityGrantSearchRequestSchema
>

export const EntityGrantSearchResponseSchema = Schema.Struct({
  grants: Schema.optionalKey(Schema.Array(EntityGrantSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'Search request for entity grants.' })

export type EntityGrantSearchResponseSchema = Schema.Schema.Type<
  typeof EntityGrantSearchResponseSchema
>

export const EntityRequestSchema = Schema.Struct({
  entity: Schema.optionalKey(EntitySchema),
}).annotate({ description: 'Entity API request object.' })

export type EntityRequestSchema = Schema.Schema.Type<typeof EntityRequestSchema>

export const EntityResponseSchema = Schema.Struct({
  entity: Schema.optionalKey(EntitySchema),
}).annotate({ description: 'Entity API response object.' })

export type EntityResponseSchema = Schema.Schema.Type<typeof EntityResponseSchema>

export const EntitySearchCriteriaSchema = Schema.Struct({
  accurateTotal: Schema.optionalKey(Schema.Boolean),
  ids: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  nextResults: Schema.optionalKey(Schema.String),
  query: Schema.optionalKey(Schema.String),
  queryString: Schema.optionalKey(Schema.String),
  sortFields: Schema.optionalKey(Schema.Array(SortFieldSchema)),
}).annotate({
  description:
    'This class is the entity query. It provides a build pattern as well as public fields for use on forms and in actions.',
})

export type EntitySearchCriteriaSchema = Schema.Schema.Type<typeof EntitySearchCriteriaSchema>

export const EntitySearchRequestSchema = Schema.Struct({
  search: Schema.optionalKey(EntitySearchCriteriaSchema),
}).annotate({ description: 'Search request for entities' })

export type EntitySearchRequestSchema = Schema.Schema.Type<typeof EntitySearchRequestSchema>

export const EntitySearchResponseSchema = Schema.Struct({
  entities: Schema.optionalKey(Schema.Array(EntitySchema)),
  nextResults: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'Search request for entities' })

export type EntitySearchResponseSchema = Schema.Schema.Type<typeof EntitySearchResponseSchema>

export const EntityTypeRequestSchema = Schema.Struct({
  entityType: Schema.optionalKey(EntityTypeSchema),
  permission: Schema.optionalKey(EntityTypePermissionSchema),
}).annotate({ description: 'Entity Type API request object.' })

export type EntityTypeRequestSchema = Schema.Schema.Type<typeof EntityTypeRequestSchema>

export const EntityTypeResponseSchema = Schema.Struct({
  entityType: Schema.optionalKey(EntityTypeSchema),
  entityTypes: Schema.optionalKey(Schema.Array(EntityTypeSchema)),
  permission: Schema.optionalKey(EntityTypePermissionSchema),
}).annotate({ description: 'Entity Type API response object.' })

export type EntityTypeResponseSchema = Schema.Schema.Type<typeof EntityTypeResponseSchema>

export const EntityTypeSearchCriteriaSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  orderBy: Schema.optionalKey(Schema.String),
  startRow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: 'Search criteria for entity types.' })

export type EntityTypeSearchCriteriaSchema = Schema.Schema.Type<
  typeof EntityTypeSearchCriteriaSchema
>

export const EntityTypeSearchRequestSchema = Schema.Struct({
  search: Schema.optionalKey(EntityTypeSearchCriteriaSchema),
}).annotate({ description: 'Search request for entity types.' })

export type EntityTypeSearchRequestSchema = Schema.Schema.Type<typeof EntityTypeSearchRequestSchema>

export const EntityTypeSearchResponseSchema = Schema.Struct({
  entityTypes: Schema.optionalKey(Schema.Array(EntityTypeSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'Search response for entity types.' })

export type EntityTypeSearchResponseSchema = Schema.Schema.Type<
  typeof EntityTypeSearchResponseSchema
>

export const EntityUpdateCompleteEventSchema = Schema.Struct({
  original: Schema.optionalKey(EntitySchema),
  entity: Schema.optionalKey(EntitySchema),
}).annotate({
  description:
    'Models the Entity Update Complete Event.  <p>  This is different than the entity.update event in that it will be sent after the entity has been updated. This event cannot be made  transactional.',
})

export type EntityUpdateCompleteEventSchema = Schema.Schema.Type<
  typeof EntityUpdateCompleteEventSchema
>

export const EntityUpdateEventSchema = Schema.Struct({
  original: Schema.optionalKey(EntitySchema),
  entity: Schema.optionalKey(EntitySchema),
}).annotate({ description: 'Models the Entity Update Event.' })

export type EntityUpdateEventSchema = Schema.Schema.Type<typeof EntityUpdateEventSchema>

export const EpicGamesApplicationConfigurationSchema = Schema.Struct({
  buttonText: Schema.optionalKey(Schema.String),
  client_id: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  createRegistration: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type EpicGamesApplicationConfigurationSchema = Schema.Schema.Type<
  typeof EpicGamesApplicationConfigurationSchema
>

export const EpicGamesIdentityProviderSchema = Schema.Struct({
  buttonText: Schema.optionalKey(Schema.String),
  client_id: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  applicationConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, EpicGamesApplicationConfigurationSchema),
  ),
  attributeMappings: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  debug: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lambdaConfiguration: Schema.optionalKey(ProviderLambdaConfigurationSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  linkingStrategy: Schema.optionalKey(IdentityProviderLinkingStrategySchema),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  tenantConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, IdentityProviderTenantConfigurationSchema),
  ),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(IdentityProviderTypeSchema),
}).annotate({ description: 'Epic gaming login provider.' })

export type EpicGamesIdentityProviderSchema = Schema.Schema.Type<
  typeof EpicGamesIdentityProviderSchema
>

export const ErrorSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  message: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Defines an error.' })

export type ErrorSchema = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorsSchema = Schema.Struct({
  fieldErrors: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(ErrorSchema))),
  generalErrors: Schema.optionalKey(Schema.Array(ErrorSchema)),
}).annotate({
  description:
    'Standard error domain object that can also be used as the response from an API call.',
})

export type ErrorsSchema = Schema.Schema.Type<typeof ErrorsSchema>

export const TransactionTypeSchema = Schema.Literals([
  'None',
  'Any',
  'SimpleMajority',
  'SuperMajority',
  'AbsoluteMajority',
]).annotate({
  description: 'The transaction types for Webhooks and other event systems within FusionAuth.',
})

export type TransactionTypeSchema = Schema.Schema.Type<typeof TransactionTypeSchema>

export const EventConfigurationDataSchema = Schema.Struct({
  transactionType: Schema.optionalKey(TransactionTypeSchema),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type EventConfigurationDataSchema = Schema.Schema.Type<typeof EventConfigurationDataSchema>

export const EventConfigurationSchema = Schema.Struct({
  events: Schema.optionalKey(Schema.Record(Schema.String, EventConfigurationDataSchema)),
}).annotate({ description: '' })

export type EventConfigurationSchema = Schema.Schema.Type<typeof EventConfigurationSchema>

export const EventLogTypeSchema = Schema.Literals(['Information', 'Debug', 'Error']).annotate({
  description: 'Event Log Type',
})

export type EventLogTypeSchema = Schema.Schema.Type<typeof EventLogTypeSchema>

export const EventLogSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  message: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(EventLogTypeSchema),
}).annotate({
  description:
    'Event log used internally by FusionAuth to help developers debug hooks, Webhooks, email templates, etc.',
})

export type EventLogSchema = Schema.Schema.Type<typeof EventLogSchema>

export const EventLogConfigurationSchema = Schema.Struct({
  numberToRetain: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type EventLogConfigurationSchema = Schema.Schema.Type<typeof EventLogConfigurationSchema>

export const EventLogCreateEventSchema = Schema.Struct({
  eventLog: Schema.optionalKey(EventLogSchema),
  createInstant: Schema.optionalKey(ZonedDateTimeSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  info: Schema.optionalKey(EventInfoSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(EventTypeSchema),
}).annotate({ description: 'An Event "event" to indicate an event log was created.' })

export type EventLogCreateEventSchema = Schema.Schema.Type<typeof EventLogCreateEventSchema>

export const EventLogResponseSchema = Schema.Struct({
  eventLog: Schema.optionalKey(EventLogSchema),
}).annotate({ description: 'Event log response.' })

export type EventLogResponseSchema = Schema.Schema.Type<typeof EventLogResponseSchema>

export const EventLogSearchCriteriaSchema = Schema.Struct({
  end: Schema.optionalKey(ZonedDateTimeSchema),
  message: Schema.optionalKey(Schema.String),
  start: Schema.optionalKey(ZonedDateTimeSchema),
  type: Schema.optionalKey(EventLogTypeSchema),
  numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  orderBy: Schema.optionalKey(Schema.String),
  startRow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: 'Search criteria for the event log.' })

export type EventLogSearchCriteriaSchema = Schema.Schema.Type<typeof EventLogSearchCriteriaSchema>

export const EventLogSearchRequestSchema = Schema.Struct({
  search: Schema.optionalKey(EventLogSearchCriteriaSchema),
}).annotate({ description: '' })

export type EventLogSearchRequestSchema = Schema.Schema.Type<typeof EventLogSearchRequestSchema>

export const EventLogSearchResponseSchema = Schema.Struct({
  eventLogs: Schema.optionalKey(Schema.Array(EventLogSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'Event log response.' })

export type EventLogSearchResponseSchema = Schema.Schema.Type<typeof EventLogSearchResponseSchema>

export const EventRequestSchema = Schema.Struct({
  event: Schema.optionalKey(BaseEventSchema),
}).annotate({
  description:
    'Container for the event information. This is the JSON that is sent from FusionAuth to webhooks.',
})

export type EventRequestSchema = Schema.Schema.Type<typeof EventRequestSchema>

export const ExistingUserStrategySchema = Schema.Literals(['mustExist', 'mustNotExist']).annotate({
  description:
    'Represent the various statesexpectations of a user in the context of starting verification',
})

export type ExistingUserStrategySchema = Schema.Schema.Type<typeof ExistingUserStrategySchema>

export const ExpandableRequestSchema = Schema.Struct({
  expand: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ description: 'An expandable API request.' })

export type ExpandableRequestSchema = Schema.Schema.Type<typeof ExpandableRequestSchema>

export const ExpandableResponseSchema = Schema.Struct({
  expandable: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ description: 'An expandable API response.' })

export type ExpandableResponseSchema = Schema.Schema.Type<typeof ExpandableResponseSchema>

export const ExpiryUnitSchema = Schema.Literals([
  'MINUTES',
  'HOURS',
  'DAYS',
  'WEEKS',
  'MONTHS',
  'YEARS',
]).annotate({ description: '' })

export type ExpiryUnitSchema = Schema.Schema.Type<typeof ExpiryUnitSchema>

export const SecureGeneratorTypeSchema = Schema.Literals([
  'randomDigits',
  'randomBytes',
  'randomAlpha',
  'randomAlphaNumeric',
]).annotate({ description: '' })

export type SecureGeneratorTypeSchema = Schema.Schema.Type<typeof SecureGeneratorTypeSchema>

export const SecureGeneratorConfigurationSchema = Schema.Struct({
  length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  type: Schema.optionalKey(SecureGeneratorTypeSchema),
}).annotate({ description: '' })

export type SecureGeneratorConfigurationSchema = Schema.Schema.Type<
  typeof SecureGeneratorConfigurationSchema
>

export const ExternalIdentifierConfigurationSchema = Schema.Struct({
  authorizationGrantIdTimeToLiveInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  changePasswordIdGenerator: Schema.optionalKey(SecureGeneratorConfigurationSchema),
  changePasswordIdTimeToLiveInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  deviceCodeTimeToLiveInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  deviceUserCodeIdGenerator: Schema.optionalKey(SecureGeneratorConfigurationSchema),
  emailVerificationIdGenerator: Schema.optionalKey(SecureGeneratorConfigurationSchema),
  emailVerificationIdTimeToLiveInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  emailVerificationOneTimeCodeGenerator: Schema.optionalKey(SecureGeneratorConfigurationSchema),
  externalAuthenticationIdTimeToLiveInSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()),
  ),
  identityProviderConnectionTestTimeToLiveInSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()),
  ),
  loginIntentTimeToLiveInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  oneTimePasswordTimeToLiveInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  passwordlessLoginGenerator: Schema.optionalKey(SecureGeneratorConfigurationSchema),
  passwordlessLoginOneTimeCodeGenerator: Schema.optionalKey(SecureGeneratorConfigurationSchema),
  passwordlessLoginTimeToLiveInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pendingAccountLinkTimeToLiveInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  phoneVerificationIdGenerator: Schema.optionalKey(SecureGeneratorConfigurationSchema),
  phoneVerificationIdTimeToLiveInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  phoneVerificationOneTimeCodeGenerator: Schema.optionalKey(SecureGeneratorConfigurationSchema),
  registrationVerificationIdGenerator: Schema.optionalKey(SecureGeneratorConfigurationSchema),
  registrationVerificationIdTimeToLiveInSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()),
  ),
  registrationVerificationOneTimeCodeGenerator: Schema.optionalKey(
    SecureGeneratorConfigurationSchema,
  ),
  rememberOAuthScopeConsentChoiceTimeToLiveInSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()),
  ),
  samlv2AuthNRequestIdTimeToLiveInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  setupPasswordIdGenerator: Schema.optionalKey(SecureGeneratorConfigurationSchema),
  setupPasswordIdTimeToLiveInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  trustTokenTimeToLiveInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  twoFactorIdTimeToLiveInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  twoFactorOneTimeCodeIdGenerator: Schema.optionalKey(SecureGeneratorConfigurationSchema),
  twoFactorOneTimeCodeIdTimeToLiveInSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()),
  ),
  twoFactorTrustIdTimeToLiveInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  webAuthnAuthenticationChallengeTimeToLiveInSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()),
  ),
  webAuthnRegistrationChallengeTimeToLiveInSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()),
  ),
}).annotate({ description: '' })

export type ExternalIdentifierConfigurationSchema = Schema.Schema.Type<
  typeof ExternalIdentifierConfigurationSchema
>

export const ExternalJWTApplicationConfigurationSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  createRegistration: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type ExternalJWTApplicationConfigurationSchema = Schema.Schema.Type<
  typeof ExternalJWTApplicationConfigurationSchema
>

export const IdentityProviderOauth2ConfigurationSchema = Schema.Struct({
  authorization_endpoint: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  clientAuthenticationMethod: Schema.optionalKey(ClientAuthenticationMethodSchema),
  client_id: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  emailClaim: Schema.optionalKey(Schema.String),
  emailVerifiedClaim: Schema.optionalKey(Schema.String),
  issuer: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  scope: Schema.optionalKey(Schema.String),
  token_endpoint: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  uniqueIdClaim: Schema.optionalKey(Schema.String),
  userinfo_endpoint: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  usernameClaim: Schema.optionalKey(Schema.String),
}).annotate({ description: '' })

export type IdentityProviderOauth2ConfigurationSchema = Schema.Schema.Type<
  typeof IdentityProviderOauth2ConfigurationSchema
>

export const ExternalJWTIdentityProviderSchema = Schema.Struct({
  claimMap: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  domains: Schema.optionalKey(Schema.Array(Schema.Unknown).check(Schema.isUnique())),
  defaultKeyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  verificationKeyIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  headerKeyParameter: Schema.optionalKey(Schema.String),
  oauth2: Schema.optionalKey(IdentityProviderOauth2ConfigurationSchema),
  uniqueIdentityClaim: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  applicationConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, ExternalJWTApplicationConfigurationSchema),
  ),
  attributeMappings: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  debug: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lambdaConfiguration: Schema.optionalKey(ProviderLambdaConfigurationSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  linkingStrategy: Schema.optionalKey(IdentityProviderLinkingStrategySchema),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  tenantConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, IdentityProviderTenantConfigurationSchema),
  ),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(IdentityProviderTypeSchema),
}).annotate({ description: 'External JWT-only identity provider.' })

export type ExternalJWTIdentityProviderSchema = Schema.Schema.Type<
  typeof ExternalJWTIdentityProviderSchema
>

export const FIPSSchema = Schema.Struct({}).annotate({
  description:
    'Determines if FusionAuth is in FIPS mode based on the system property <code>fusionauth.fips.enabled<code>. This can only be enabled once and  should be enabled when the VM starts or as close to that point as possible.  <p>  Once this has been enabled, it cannot be disabled.  <p>  This also provides some helpers for FIPS things such as password length requirements.',
})

export type FIPSSchema = Schema.Schema.Type<typeof FIPSSchema>

export const IdentityProviderLoginMethodSchema = Schema.Literals([
  'UsePopup',
  'UseRedirect',
  'UseVendorJavaScript',
]).annotate({ description: '' })

export type IdentityProviderLoginMethodSchema = Schema.Schema.Type<
  typeof IdentityProviderLoginMethodSchema
>

export const FacebookApplicationConfigurationSchema = Schema.Struct({
  appId: Schema.optionalKey(Schema.String),
  buttonText: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  fields: Schema.optionalKey(Schema.String),
  loginMethod: Schema.optionalKey(IdentityProviderLoginMethodSchema),
  permissions: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  createRegistration: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type FacebookApplicationConfigurationSchema = Schema.Schema.Type<
  typeof FacebookApplicationConfigurationSchema
>

export const FacebookIdentityProviderSchema = Schema.Struct({
  appId: Schema.optionalKey(Schema.String),
  buttonText: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  fields: Schema.optionalKey(Schema.String),
  loginMethod: Schema.optionalKey(IdentityProviderLoginMethodSchema),
  permissions: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  applicationConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, FacebookApplicationConfigurationSchema),
  ),
  attributeMappings: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  debug: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lambdaConfiguration: Schema.optionalKey(ProviderLambdaConfigurationSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  linkingStrategy: Schema.optionalKey(IdentityProviderLinkingStrategySchema),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  tenantConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, IdentityProviderTenantConfigurationSchema),
  ),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(IdentityProviderTypeSchema),
}).annotate({ description: 'Facebook social login provider.' })

export type FacebookIdentityProviderSchema = Schema.Schema.Type<
  typeof FacebookIdentityProviderSchema
>

export const FailedAuthenticationActionCancelPolicySchema = Schema.Struct({
  onPasswordReset: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description:
    'A policy to configure if and when the user-action is canceled prior to the expiration of the action.',
})

export type FailedAuthenticationActionCancelPolicySchema = Schema.Schema.Type<
  typeof FailedAuthenticationActionCancelPolicySchema
>

export const FailedAuthenticationConfigurationSchema = Schema.Struct({
  actionCancelPolicy: Schema.optionalKey(FailedAuthenticationActionCancelPolicySchema),
  actionDuration: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  actionDurationUnit: Schema.optionalKey(ExpiryUnitSchema),
  emailUser: Schema.optionalKey(Schema.Boolean),
  resetCountInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  tooManyAttempts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  userActionId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({
  description:
    'Configuration for the behavior of failed login attempts. This helps us protect against brute force password attacks.',
})

export type FailedAuthenticationConfigurationSchema = Schema.Schema.Type<
  typeof FailedAuthenticationConfigurationSchema
>

export const FamilyRoleSchema = Schema.Literals(['Child', 'Teen', 'Adult'])

export type FamilyRoleSchema = Schema.Schema.Type<typeof FamilyRoleSchema>

export const FamilyMemberSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  owner: Schema.optionalKey(Schema.Boolean),
  role: Schema.optionalKey(FamilyRoleSchema),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: 'Models a single family member.' })

export type FamilyMemberSchema = Schema.Schema.Type<typeof FamilyMemberSchema>

export const FamilySchema = Schema.Struct({
  members: Schema.optionalKey(Schema.Array(FamilyMemberSchema)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
}).annotate({ description: 'Models a family grouping of users.' })

export type FamilySchema = Schema.Schema.Type<typeof FamilySchema>

export const FamilyConfigurationSchema = Schema.Struct({
  allowChildRegistrations: Schema.optionalKey(Schema.Boolean),
  confirmChildEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  deleteOrphanedAccounts: Schema.optionalKey(Schema.Boolean),
  deleteOrphanedAccountsDays: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  familyRequestEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  maximumChildAge: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  minimumOwnerAge: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  parentEmailRequired: Schema.optionalKey(Schema.Boolean),
  parentRegistrationEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type FamilyConfigurationSchema = Schema.Schema.Type<typeof FamilyConfigurationSchema>

export const FamilyEmailRequestSchema = Schema.Struct({
  parentEmail: Schema.optionalKey(Schema.String),
}).annotate({ description: "API request for sending out family requests to parent's." })

export type FamilyEmailRequestSchema = Schema.Schema.Type<typeof FamilyEmailRequestSchema>

export const FamilyRequestSchema = Schema.Struct({
  familyMember: Schema.optionalKey(FamilyMemberSchema),
}).annotate({ description: 'API request for managing families and members.' })

export type FamilyRequestSchema = Schema.Schema.Type<typeof FamilyRequestSchema>

export const FamilyResponseSchema = Schema.Struct({
  families: Schema.optionalKey(Schema.Array(FamilySchema)),
  family: Schema.optionalKey(FamilySchema),
}).annotate({ description: 'API response for managing families and members.' })

export type FamilyResponseSchema = Schema.Schema.Type<typeof FamilyResponseSchema>

export const FaviconSchema = Schema.Struct({
  href: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  rel: Schema.optionalKey(Schema.String),
  sizes: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Components of a Favicon in an HTML {@code <head>} element.' })

export type FaviconSchema = Schema.Schema.Type<typeof FaviconSchema>

export const ForgotPasswordRequestSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  changePasswordId: Schema.optionalKey(Schema.String),
  loginId: Schema.optionalKey(Schema.String),
  loginIdTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  sendForgotPasswordEmail: Schema.optionalKey(Schema.Boolean),
  sendForgotPasswordMessage: Schema.optionalKey(Schema.Boolean),
  state: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  email: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({ description: 'Forgot password request object.' })

export type ForgotPasswordRequestSchema = Schema.Schema.Type<typeof ForgotPasswordRequestSchema>

export const ForgotPasswordResponseSchema = Schema.Struct({
  changePasswordId: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Forgot password response object.' })

export type ForgotPasswordResponseSchema = Schema.Schema.Type<typeof ForgotPasswordResponseSchema>

export const FormStepTypeSchema = Schema.Literals([
  'collectData',
  'verifyEmail',
  'verifyPhoneNumber',
]).annotate({
  description:
    'Denotes the type of form step. This is used to configure different behavior on form steps in the registration flow.',
})

export type FormStepTypeSchema = Schema.Schema.Type<typeof FormStepTypeSchema>

export const FormStepSchema = Schema.Struct({
  fields: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  type: Schema.optionalKey(FormStepTypeSchema),
}).annotate({ description: '' })

export type FormStepSchema = Schema.Schema.Type<typeof FormStepSchema>

export const FormTypeSchema = Schema.Literals([
  'registration',
  'adminRegistration',
  'adminUser',
  'selfServiceUser',
]).annotate({ description: '' })

export type FormTypeSchema = Schema.Schema.Type<typeof FormTypeSchema>

export const FormSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  name: Schema.optionalKey(Schema.String),
  steps: Schema.optionalKey(Schema.Array(FormStepSchema)),
  type: Schema.optionalKey(FormTypeSchema),
}).annotate({ description: '' })

export type FormSchema = Schema.Schema.Type<typeof FormSchema>

export const FormControlSchema = Schema.Literals([
  'checkbox',
  'number',
  'password',
  'radio',
  'select',
  'textarea',
  'text',
]).annotate({ description: '' })

export type FormControlSchema = Schema.Schema.Type<typeof FormControlSchema>

export const FormDataTypeSchema = Schema.Literals([
  'bool',
  'consent',
  'date',
  'email',
  'number',
  'phoneNumber',
  'string',
]).annotate({ description: '' })

export type FormDataTypeSchema = Schema.Schema.Type<typeof FormDataTypeSchema>

export const FormFieldValidatorSchema = Schema.Struct({
  expression: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type FormFieldValidatorSchema = Schema.Schema.Type<typeof FormFieldValidatorSchema>

export const FormFieldSchema = Schema.Struct({
  confirm: Schema.optionalKey(Schema.Boolean),
  consentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  control: Schema.optionalKey(FormControlSchema),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  key: Schema.optionalKey(Schema.String),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  name: Schema.optionalKey(Schema.String),
  options: Schema.optionalKey(Schema.Array(Schema.String)),
  required: Schema.optionalKey(Schema.Boolean),
  type: Schema.optionalKey(FormDataTypeSchema),
  validator: Schema.optionalKey(FormFieldValidatorSchema),
}).annotate({ description: '' })

export type FormFieldSchema = Schema.Schema.Type<typeof FormFieldSchema>

export const FormFieldAdminPolicySchema = Schema.Literals(['Edit', 'View']).annotate({
  description: '',
})

export type FormFieldAdminPolicySchema = Schema.Schema.Type<typeof FormFieldAdminPolicySchema>

export const FormFieldRequestSchema = Schema.Struct({
  field: Schema.optionalKey(FormFieldSchema),
  fields: Schema.optionalKey(Schema.Array(FormFieldSchema)),
}).annotate({ description: 'The FormField API request object.' })

export type FormFieldRequestSchema = Schema.Schema.Type<typeof FormFieldRequestSchema>

export const FormFieldResponseSchema = Schema.Struct({
  field: Schema.optionalKey(FormFieldSchema),
  fields: Schema.optionalKey(Schema.Array(FormFieldSchema)),
}).annotate({ description: 'Form field response.' })

export type FormFieldResponseSchema = Schema.Schema.Type<typeof FormFieldResponseSchema>

export const FormRequestSchema = Schema.Struct({ form: Schema.optionalKey(FormSchema) }).annotate({
  description: 'Form response.',
})

export type FormRequestSchema = Schema.Schema.Type<typeof FormRequestSchema>

export const FormResponseSchema = Schema.Struct({
  form: Schema.optionalKey(FormSchema),
  forms: Schema.optionalKey(Schema.Array(FormSchema)),
}).annotate({ description: 'Form response.' })

export type FormResponseSchema = Schema.Schema.Type<typeof FormResponseSchema>

export const FusionAuthConnectorConfigurationSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  debug: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(ConnectorTypeSchema),
}).annotate({ description: 'Models the FusionAuth connector.' })

export type FusionAuthConnectorConfigurationSchema = Schema.Schema.Type<
  typeof FusionAuthConnectorConfigurationSchema
>

export const HTTPHeadersSchema = Schema.Struct({}).annotate({
  description: 'Type for webhook headers.',
})

export type HTTPHeadersSchema = Schema.Schema.Type<typeof HTTPHeadersSchema>

export const GenericConnectorConfigurationSchema = Schema.Struct({
  authenticationURL: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  connectTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  headers: Schema.optionalKey(HTTPHeadersSchema),
  httpAuthenticationPassword: Schema.optionalKey(Schema.String),
  httpAuthenticationUsername: Schema.optionalKey(Schema.String),
  readTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  sslCertificateKeyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  debug: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(ConnectorTypeSchema),
}).annotate({ description: 'Models a generic connector.' })

export type GenericConnectorConfigurationSchema = Schema.Schema.Type<
  typeof GenericConnectorConfigurationSchema
>

export const GenericMessengerConfigurationSchema = Schema.Struct({
  connectTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  headers: Schema.optionalKey(HTTPHeadersSchema),
  httpAuthenticationPassword: Schema.optionalKey(Schema.String),
  httpAuthenticationUsername: Schema.optionalKey(Schema.String),
  readTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  sslCertificate: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  debug: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  messageTypes: Schema.optionalKey(Schema.Array(Schema.Unknown).check(Schema.isUnique())),
  name: Schema.optionalKey(Schema.String),
  transport: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(MessengerTypeSchema),
}).annotate({ description: '' })

export type GenericMessengerConfigurationSchema = Schema.Schema.Type<
  typeof GenericMessengerConfigurationSchema
>

export const GoogleIdentityProviderPropertiesSchema = Schema.Struct({
  api: Schema.optionalKey(Schema.String),
  button: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Google social login provider parameters.' })

export type GoogleIdentityProviderPropertiesSchema = Schema.Schema.Type<
  typeof GoogleIdentityProviderPropertiesSchema
>

export const GoogleApplicationConfigurationSchema = Schema.Struct({
  buttonText: Schema.optionalKey(Schema.String),
  client_id: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  loginMethod: Schema.optionalKey(IdentityProviderLoginMethodSchema),
  properties: Schema.optionalKey(GoogleIdentityProviderPropertiesSchema),
  scope: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  createRegistration: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type GoogleApplicationConfigurationSchema = Schema.Schema.Type<
  typeof GoogleApplicationConfigurationSchema
>

export const GoogleIdentityProviderSchema = Schema.Struct({
  buttonText: Schema.optionalKey(Schema.String),
  client_id: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  loginMethod: Schema.optionalKey(IdentityProviderLoginMethodSchema),
  properties: Schema.optionalKey(GoogleIdentityProviderPropertiesSchema),
  scope: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  applicationConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, GoogleApplicationConfigurationSchema),
  ),
  attributeMappings: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  debug: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lambdaConfiguration: Schema.optionalKey(ProviderLambdaConfigurationSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  linkingStrategy: Schema.optionalKey(IdentityProviderLinkingStrategySchema),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  tenantConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, IdentityProviderTenantConfigurationSchema),
  ),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(IdentityProviderTypeSchema),
}).annotate({ description: 'Google social login provider.' })

export type GoogleIdentityProviderSchema = Schema.Schema.Type<typeof GoogleIdentityProviderSchema>

export const GrantTypeSchema = Schema.Literals([
  'authorization_code',
  'implicit',
  'password',
  'client_credentials',
  'token_exchange',
  'refresh_token',
  'unknown',
  'device_code',
]).annotate({
  description:
    'Authorization Grant types as defined by the <a href="https:tools.ietf.orghtmlrfc6749">OAuth 2.0 Authorization  Framework - RFC 6749<a>.  <p>  Specific names as defined by <a href="https:tools.ietf.orghtmlrfc7591#section-4.1">  OAuth 2.0 Dynamic Client Registration Protocol - RFC 7591 Section 4.1<a>',
})

export type GrantTypeSchema = Schema.Schema.Type<typeof GrantTypeSchema>

export const GrantedSchema = Schema.Struct({
  aud: Schema.optionalKey(Schema.Array(Schema.String)),
  expires_in: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  scope: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type GrantedSchema = Schema.Schema.Type<typeof GrantedSchema>

export const GroupCreateCompleteEventSchema = Schema.Struct({
  group: Schema.optionalKey(GroupSchema),
}).annotate({ description: 'Models the Group Created Event.' })

export type GroupCreateCompleteEventSchema = Schema.Schema.Type<
  typeof GroupCreateCompleteEventSchema
>

export const GroupCreateEventSchema = Schema.Struct({
  group: Schema.optionalKey(GroupSchema),
}).annotate({ description: 'Models the Group Create Event.' })

export type GroupCreateEventSchema = Schema.Schema.Type<typeof GroupCreateEventSchema>

export const GroupDeleteCompleteEventSchema = Schema.Struct({
  group: Schema.optionalKey(GroupSchema),
}).annotate({ description: 'Models the Group Create Complete Event.' })

export type GroupDeleteCompleteEventSchema = Schema.Schema.Type<
  typeof GroupDeleteCompleteEventSchema
>

export const GroupDeleteEventSchema = Schema.Struct({
  group: Schema.optionalKey(GroupSchema),
}).annotate({ description: 'Models the Group Delete Event.' })

export type GroupDeleteEventSchema = Schema.Schema.Type<typeof GroupDeleteEventSchema>

export const GroupMemberAddCompleteEventSchema = Schema.Struct({
  members: Schema.optionalKey(Schema.Array(GroupMemberSchema)),
  group: Schema.optionalKey(GroupSchema),
}).annotate({ description: 'Models the Group Member Add Complete Event.' })

export type GroupMemberAddCompleteEventSchema = Schema.Schema.Type<
  typeof GroupMemberAddCompleteEventSchema
>

export const GroupMemberAddEventSchema = Schema.Struct({
  members: Schema.optionalKey(Schema.Array(GroupMemberSchema)),
  group: Schema.optionalKey(GroupSchema),
}).annotate({ description: 'Models the Group Member Add Event.' })

export type GroupMemberAddEventSchema = Schema.Schema.Type<typeof GroupMemberAddEventSchema>

export const GroupMemberRemoveCompleteEventSchema = Schema.Struct({
  members: Schema.optionalKey(Schema.Array(GroupMemberSchema)),
  group: Schema.optionalKey(GroupSchema),
}).annotate({ description: 'Models the Group Member Remove Complete Event.' })

export type GroupMemberRemoveCompleteEventSchema = Schema.Schema.Type<
  typeof GroupMemberRemoveCompleteEventSchema
>

export const GroupMemberRemoveEventSchema = Schema.Struct({
  members: Schema.optionalKey(Schema.Array(GroupMemberSchema)),
  group: Schema.optionalKey(GroupSchema),
}).annotate({ description: 'Models the Group Member Remove Event.' })

export type GroupMemberRemoveEventSchema = Schema.Schema.Type<typeof GroupMemberRemoveEventSchema>

export const GroupMemberSearchCriteriaSchema = Schema.Struct({
  groupId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  orderBy: Schema.optionalKey(Schema.String),
  startRow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: 'Search criteria for Group Members' })

export type GroupMemberSearchCriteriaSchema = Schema.Schema.Type<
  typeof GroupMemberSearchCriteriaSchema
>

export const GroupMemberSearchRequestSchema = Schema.Struct({
  search: Schema.optionalKey(GroupMemberSearchCriteriaSchema),
}).annotate({ description: 'Search request for Group Members.' })

export type GroupMemberSearchRequestSchema = Schema.Schema.Type<
  typeof GroupMemberSearchRequestSchema
>

export const GroupMemberSearchResponseSchema = Schema.Struct({
  members: Schema.optionalKey(Schema.Array(GroupMemberSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'Search response for Group Members' })

export type GroupMemberSearchResponseSchema = Schema.Schema.Type<
  typeof GroupMemberSearchResponseSchema
>

export const GroupMemberUpdateCompleteEventSchema = Schema.Struct({
  members: Schema.optionalKey(Schema.Array(GroupMemberSchema)),
  group: Schema.optionalKey(GroupSchema),
}).annotate({ description: 'Models the Group Member Update Complete Event.' })

export type GroupMemberUpdateCompleteEventSchema = Schema.Schema.Type<
  typeof GroupMemberUpdateCompleteEventSchema
>

export const GroupMemberUpdateEventSchema = Schema.Struct({
  members: Schema.optionalKey(Schema.Array(GroupMemberSchema)),
  group: Schema.optionalKey(GroupSchema),
}).annotate({ description: 'Models the Group Member Update Event.' })

export type GroupMemberUpdateEventSchema = Schema.Schema.Type<typeof GroupMemberUpdateEventSchema>

export const GroupRequestSchema = Schema.Struct({
  group: Schema.optionalKey(GroupSchema),
  roleIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
}).annotate({ description: 'Group API request object.' })

export type GroupRequestSchema = Schema.Schema.Type<typeof GroupRequestSchema>

export const GroupResponseSchema = Schema.Struct({
  group: Schema.optionalKey(GroupSchema),
  groups: Schema.optionalKey(Schema.Array(GroupSchema)),
}).annotate({ description: 'Group API response object.' })

export type GroupResponseSchema = Schema.Schema.Type<typeof GroupResponseSchema>

export const GroupSearchCriteriaSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  orderBy: Schema.optionalKey(Schema.String),
  startRow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: 'Search criteria for Groups' })

export type GroupSearchCriteriaSchema = Schema.Schema.Type<typeof GroupSearchCriteriaSchema>

export const GroupSearchRequestSchema = Schema.Struct({
  search: Schema.optionalKey(GroupSearchCriteriaSchema),
}).annotate({ description: 'Search request for Groups.' })

export type GroupSearchRequestSchema = Schema.Schema.Type<typeof GroupSearchRequestSchema>

export const GroupSearchResponseSchema = Schema.Struct({
  groups: Schema.optionalKey(Schema.Array(GroupSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'Search response for Groups' })

export type GroupSearchResponseSchema = Schema.Schema.Type<typeof GroupSearchResponseSchema>

export const GroupUpdateCompleteEventSchema = Schema.Struct({
  original: Schema.optionalKey(GroupSchema),
  group: Schema.optionalKey(GroupSchema),
}).annotate({ description: 'Models the Group Update Complete Event.' })

export type GroupUpdateCompleteEventSchema = Schema.Schema.Type<
  typeof GroupUpdateCompleteEventSchema
>

export const GroupUpdateEventSchema = Schema.Struct({
  original: Schema.optionalKey(GroupSchema),
  group: Schema.optionalKey(GroupSchema),
}).annotate({ description: 'Models the Group Update Event.' })

export type GroupUpdateEventSchema = Schema.Schema.Type<typeof GroupUpdateEventSchema>

export const HYPRApplicationConfigurationSchema = Schema.Struct({
  relyingPartyApplicationId: Schema.optionalKey(Schema.String),
  relyingPartyURL: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  createRegistration: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type HYPRApplicationConfigurationSchema = Schema.Schema.Type<
  typeof HYPRApplicationConfigurationSchema
>

export const HYPRIdentityProviderSchema = Schema.Struct({
  relyingPartyApplicationId: Schema.optionalKey(Schema.String),
  relyingPartyURL: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  applicationConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, HYPRApplicationConfigurationSchema),
  ),
  attributeMappings: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  debug: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lambdaConfiguration: Schema.optionalKey(ProviderLambdaConfigurationSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  linkingStrategy: Schema.optionalKey(IdentityProviderLinkingStrategySchema),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  tenantConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, IdentityProviderTenantConfigurationSchema),
  ),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(IdentityProviderTypeSchema),
}).annotate({ description: '' })

export type HYPRIdentityProviderSchema = Schema.Schema.Type<typeof HYPRIdentityProviderSchema>

export const IPAccessControlEntryActionSchema = Schema.Literals(['Allow', 'Block']).annotate({
  description: '',
})

export type IPAccessControlEntryActionSchema = Schema.Schema.Type<
  typeof IPAccessControlEntryActionSchema
>

export const IPAccessControlEntrySchema = Schema.Struct({
  action: Schema.optionalKey(IPAccessControlEntryActionSchema),
  endIPAddress: Schema.optionalKey(Schema.String),
  startIPAddress: Schema.optionalKey(Schema.String),
}).annotate({ description: '' })

export type IPAccessControlEntrySchema = Schema.Schema.Type<typeof IPAccessControlEntrySchema>

export const IPAccessControlListSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  entries: Schema.optionalKey(Schema.Array(IPAccessControlEntrySchema)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  name: Schema.optionalKey(Schema.String),
}).annotate({ description: '' })

export type IPAccessControlListSchema = Schema.Schema.Type<typeof IPAccessControlListSchema>

export const IPAccessControlListRequestSchema = Schema.Struct({
  ipAccessControlList: Schema.optionalKey(IPAccessControlListSchema),
}).annotate({ description: '' })

export type IPAccessControlListRequestSchema = Schema.Schema.Type<
  typeof IPAccessControlListRequestSchema
>

export const IPAccessControlListResponseSchema = Schema.Struct({
  ipAccessControlList: Schema.optionalKey(IPAccessControlListSchema),
  ipAccessControlLists: Schema.optionalKey(Schema.Array(IPAccessControlListSchema)),
}).annotate({ description: '' })

export type IPAccessControlListResponseSchema = Schema.Schema.Type<
  typeof IPAccessControlListResponseSchema
>

export const IPAccessControlListSearchCriteriaSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  orderBy: Schema.optionalKey(Schema.String),
  startRow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: '' })

export type IPAccessControlListSearchCriteriaSchema = Schema.Schema.Type<
  typeof IPAccessControlListSearchCriteriaSchema
>

export const IPAccessControlListSearchRequestSchema = Schema.Struct({
  search: Schema.optionalKey(IPAccessControlListSearchCriteriaSchema),
}).annotate({ description: 'Search request for IP ACLs .' })

export type IPAccessControlListSearchRequestSchema = Schema.Schema.Type<
  typeof IPAccessControlListSearchRequestSchema
>

export const IPAccessControlListSearchResponseSchema = Schema.Struct({
  ipAccessControlLists: Schema.optionalKey(Schema.Array(IPAccessControlListSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: '' })

export type IPAccessControlListSearchResponseSchema = Schema.Schema.Type<
  typeof IPAccessControlListSearchResponseSchema
>

export const IdentityInfoSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type IdentityInfoSchema = Schema.Schema.Type<typeof IdentityInfoSchema>

export const IdentityProviderConnectionTestRequestSchema = Schema.Struct({
  identityProviderId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({
  description: 'A request for interacting with the identity provider connection test API',
})

export type IdentityProviderConnectionTestRequestSchema = Schema.Schema.Type<
  typeof IdentityProviderConnectionTestRequestSchema
>

export const IdentityProviderLoginStepSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.String),
  success: Schema.optionalKey(Schema.Boolean),
  title: Schema.optionalKey(Schema.String),
})

export type IdentityProviderLoginStepSchema = Schema.Schema.Type<
  typeof IdentityProviderLoginStepSchema
>

export const IdentityProviderConnectionTestResultSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  identityProviderId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  identityProviderUserId: Schema.optionalKey(Schema.String),
  startInstant: Schema.optionalKey(ZonedDateTimeSchema),
  steps: Schema.optionalKey(Schema.Array(IdentityProviderLoginStepSchema)),
  success: Schema.optionalKey(Schema.Boolean),
  username: Schema.optionalKey(Schema.String),
}).annotate({ description: 'The results of an identity provider connection test.' })

export type IdentityProviderConnectionTestResultSchema = Schema.Schema.Type<
  typeof IdentityProviderConnectionTestResultSchema
>

export const IdentityProviderConnectionTestResponseSchema = Schema.Struct({
  connectionTestId: Schema.optionalKey(Schema.String),
  result: Schema.optionalKey(IdentityProviderConnectionTestResultSchema),
}).annotate({ description: 'A response for the identity provider connection test API' })

export type IdentityProviderConnectionTestResponseSchema = Schema.Schema.Type<
  typeof IdentityProviderConnectionTestResponseSchema
>

export const IdentityProviderDetailsSchema = Schema.Struct({
  applicationIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  idpEndpoint: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  name: Schema.optionalKey(Schema.String),
  oauth2: Schema.optionalKey(IdentityProviderOauth2ConfigurationSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(IdentityProviderTypeSchema),
})

export type IdentityProviderDetailsSchema = Schema.Schema.Type<typeof IdentityProviderDetailsSchema>

export const LinkedInApplicationConfigurationSchema = Schema.Struct({
  buttonText: Schema.optionalKey(Schema.String),
  client_id: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  createRegistration: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type LinkedInApplicationConfigurationSchema = Schema.Schema.Type<
  typeof LinkedInApplicationConfigurationSchema
>

export const LinkedInIdentityProviderSchema = Schema.Struct({
  buttonText: Schema.optionalKey(Schema.String),
  client_id: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  applicationConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, LinkedInApplicationConfigurationSchema),
  ),
  attributeMappings: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  debug: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lambdaConfiguration: Schema.optionalKey(ProviderLambdaConfigurationSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  linkingStrategy: Schema.optionalKey(IdentityProviderLinkingStrategySchema),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  tenantConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, IdentityProviderTenantConfigurationSchema),
  ),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(IdentityProviderTypeSchema),
}).annotate({ description: '' })

export type LinkedInIdentityProviderSchema = Schema.Schema.Type<
  typeof LinkedInIdentityProviderSchema
>

export const NintendoApplicationConfigurationSchema = Schema.Struct({
  buttonText: Schema.optionalKey(Schema.String),
  client_id: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  emailClaim: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
  uniqueIdClaim: Schema.optionalKey(Schema.String),
  usernameClaim: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  createRegistration: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type NintendoApplicationConfigurationSchema = Schema.Schema.Type<
  typeof NintendoApplicationConfigurationSchema
>

export const NintendoIdentityProviderSchema = Schema.Struct({
  buttonText: Schema.optionalKey(Schema.String),
  client_id: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  emailClaim: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
  uniqueIdClaim: Schema.optionalKey(Schema.String),
  usernameClaim: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  applicationConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, NintendoApplicationConfigurationSchema),
  ),
  attributeMappings: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  debug: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lambdaConfiguration: Schema.optionalKey(ProviderLambdaConfigurationSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  linkingStrategy: Schema.optionalKey(IdentityProviderLinkingStrategySchema),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  tenantConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, IdentityProviderTenantConfigurationSchema),
  ),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(IdentityProviderTypeSchema),
}).annotate({ description: 'Nintendo gaming login provider.' })

export type NintendoIdentityProviderSchema = Schema.Schema.Type<
  typeof NintendoIdentityProviderSchema
>

export const OpenIdConnectApplicationConfigurationSchema = Schema.Struct({
  buttonImageURL: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  buttonText: Schema.optionalKey(Schema.String),
  oauth2: Schema.optionalKey(IdentityProviderOauth2ConfigurationSchema),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  createRegistration: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type OpenIdConnectApplicationConfigurationSchema = Schema.Schema.Type<
  typeof OpenIdConnectApplicationConfigurationSchema
>

export const OpenIdConnectIdentityProviderSchema = Schema.Struct({
  domains: Schema.optionalKey(Schema.Array(Schema.Unknown).check(Schema.isUnique())),
  buttonImageURL: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  buttonText: Schema.optionalKey(Schema.String),
  oauth2: Schema.optionalKey(IdentityProviderOauth2ConfigurationSchema),
  postRequest: Schema.optionalKey(Schema.Boolean),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  applicationConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, OpenIdConnectApplicationConfigurationSchema),
  ),
  attributeMappings: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  debug: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lambdaConfiguration: Schema.optionalKey(ProviderLambdaConfigurationSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  linkingStrategy: Schema.optionalKey(IdentityProviderLinkingStrategySchema),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  tenantConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, IdentityProviderTenantConfigurationSchema),
  ),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(IdentityProviderTypeSchema),
}).annotate({ description: '' })

export type OpenIdConnectIdentityProviderSchema = Schema.Schema.Type<
  typeof OpenIdConnectIdentityProviderSchema
>

export const SAMLv2AssertionDecryptionConfigurationSchema = Schema.Struct({
  keyTransportDecryptionKeyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description: 'Configuration for encrypted assertions when acting as SAML Service Provider',
})

export type SAMLv2AssertionDecryptionConfigurationSchema = Schema.Schema.Type<
  typeof SAMLv2AssertionDecryptionConfigurationSchema
>

export const SAMLv2IdPInitiatedIdentityProviderSchema = Schema.Struct({
  issuer: Schema.optionalKey(Schema.String),
  assertionDecryptionConfiguration: Schema.optionalKey(
    SAMLv2AssertionDecryptionConfigurationSchema,
  ),
  emailClaim: Schema.optionalKey(Schema.String),
  keyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  verificationKeyIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  uniqueIdClaim: Schema.optionalKey(Schema.String),
  useNameIdForEmail: Schema.optionalKey(Schema.Boolean),
  usernameClaim: Schema.optionalKey(Schema.String),
}).annotate({ description: 'SAML v2 IdP Initiated identity provider configuration.' })

export type SAMLv2IdPInitiatedIdentityProviderSchema = Schema.Schema.Type<
  typeof SAMLv2IdPInitiatedIdentityProviderSchema
>

export const SAMLv2DestinationAssertionPolicySchema = Schema.Literals([
  'Enabled',
  'Disabled',
  'AllowAlternates',
]).annotate({ description: '' })

export type SAMLv2DestinationAssertionPolicySchema = Schema.Schema.Type<
  typeof SAMLv2DestinationAssertionPolicySchema
>

export const SAMLv2DestinationAssertionConfigurationSchema = Schema.Struct({
  alternates: Schema.optionalKey(Schema.Array(Schema.String)),
  policy: Schema.optionalKey(SAMLv2DestinationAssertionPolicySchema),
}).annotate({ description: '' })

export type SAMLv2DestinationAssertionConfigurationSchema = Schema.Schema.Type<
  typeof SAMLv2DestinationAssertionConfigurationSchema
>

export const SAMLv2AssertionConfigurationSchema = Schema.Struct({
  destination: Schema.optionalKey(SAMLv2DestinationAssertionConfigurationSchema),
}).annotate({ description: '' })

export type SAMLv2AssertionConfigurationSchema = Schema.Schema.Type<
  typeof SAMLv2AssertionConfigurationSchema
>

export const SAMLv2IdpInitiatedConfigurationSchema = Schema.Struct({
  issuer: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description: 'Config for regular SAML IDP configurations that support IdP initiated requests',
})

export type SAMLv2IdpInitiatedConfigurationSchema = Schema.Schema.Type<
  typeof SAMLv2IdpInitiatedConfigurationSchema
>

export const SAMLv2IdentityProviderSchema = Schema.Struct({
  domains: Schema.optionalKey(Schema.Array(Schema.Unknown).check(Schema.isUnique())),
  assertionConfiguration: Schema.optionalKey(SAMLv2AssertionConfigurationSchema),
  buttonImageURL: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  buttonText: Schema.optionalKey(Schema.String),
  idpEndpoint: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  idpInitiatedConfiguration: Schema.optionalKey(SAMLv2IdpInitiatedConfigurationSchema),
  issuer: Schema.optionalKey(Schema.String),
  loginHintConfiguration: Schema.optionalKey(LoginHintConfigurationSchema),
  nameIdFormat: Schema.optionalKey(Schema.String),
  postRequest: Schema.optionalKey(Schema.Boolean),
  requestSigningKeyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  signRequest: Schema.optionalKey(Schema.Boolean),
  xmlSignatureC14nMethod: Schema.optionalKey(CanonicalizationMethodSchema),
  assertionDecryptionConfiguration: Schema.optionalKey(
    SAMLv2AssertionDecryptionConfigurationSchema,
  ),
  emailClaim: Schema.optionalKey(Schema.String),
  keyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  verificationKeyIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  uniqueIdClaim: Schema.optionalKey(Schema.String),
  useNameIdForEmail: Schema.optionalKey(Schema.Boolean),
  usernameClaim: Schema.optionalKey(Schema.String),
}).annotate({ description: 'SAML v2 identity provider configuration.' })

export type SAMLv2IdentityProviderSchema = Schema.Schema.Type<typeof SAMLv2IdentityProviderSchema>

export const SonyPSNApplicationConfigurationSchema = Schema.Struct({
  buttonText: Schema.optionalKey(Schema.String),
  client_id: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  createRegistration: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type SonyPSNApplicationConfigurationSchema = Schema.Schema.Type<
  typeof SonyPSNApplicationConfigurationSchema
>

export const SonyPSNIdentityProviderSchema = Schema.Struct({
  buttonText: Schema.optionalKey(Schema.String),
  client_id: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  applicationConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, SonyPSNApplicationConfigurationSchema),
  ),
  attributeMappings: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  debug: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lambdaConfiguration: Schema.optionalKey(ProviderLambdaConfigurationSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  linkingStrategy: Schema.optionalKey(IdentityProviderLinkingStrategySchema),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  tenantConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, IdentityProviderTenantConfigurationSchema),
  ),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(IdentityProviderTypeSchema),
}).annotate({ description: 'SonyPSN gaming login provider.' })

export type SonyPSNIdentityProviderSchema = Schema.Schema.Type<typeof SonyPSNIdentityProviderSchema>

export const SteamAPIModeSchema = Schema.Literals(['Public', 'Partner']).annotate({
  description: 'Steam API modes.',
})

export type SteamAPIModeSchema = Schema.Schema.Type<typeof SteamAPIModeSchema>

export const SteamApplicationConfigurationSchema = Schema.Struct({
  apiMode: Schema.optionalKey(SteamAPIModeSchema),
  buttonText: Schema.optionalKey(Schema.String),
  client_id: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
  webAPIKey: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  createRegistration: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type SteamApplicationConfigurationSchema = Schema.Schema.Type<
  typeof SteamApplicationConfigurationSchema
>

export const SteamIdentityProviderSchema = Schema.Struct({
  apiMode: Schema.optionalKey(SteamAPIModeSchema),
  buttonText: Schema.optionalKey(Schema.String),
  client_id: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
  webAPIKey: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  applicationConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, SteamApplicationConfigurationSchema),
  ),
  attributeMappings: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  debug: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lambdaConfiguration: Schema.optionalKey(ProviderLambdaConfigurationSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  linkingStrategy: Schema.optionalKey(IdentityProviderLinkingStrategySchema),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  tenantConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, IdentityProviderTenantConfigurationSchema),
  ),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(IdentityProviderTypeSchema),
}).annotate({ description: 'Steam gaming login provider.' })

export type SteamIdentityProviderSchema = Schema.Schema.Type<typeof SteamIdentityProviderSchema>

export const TwitchApplicationConfigurationSchema = Schema.Struct({
  buttonText: Schema.optionalKey(Schema.String),
  client_id: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  createRegistration: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type TwitchApplicationConfigurationSchema = Schema.Schema.Type<
  typeof TwitchApplicationConfigurationSchema
>

export const TwitchIdentityProviderSchema = Schema.Struct({
  buttonText: Schema.optionalKey(Schema.String),
  client_id: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  applicationConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, TwitchApplicationConfigurationSchema),
  ),
  attributeMappings: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  debug: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lambdaConfiguration: Schema.optionalKey(ProviderLambdaConfigurationSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  linkingStrategy: Schema.optionalKey(IdentityProviderLinkingStrategySchema),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  tenantConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, IdentityProviderTenantConfigurationSchema),
  ),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(IdentityProviderTypeSchema),
}).annotate({ description: 'Twitch gaming login provider.' })

export type TwitchIdentityProviderSchema = Schema.Schema.Type<typeof TwitchIdentityProviderSchema>

export const TwitterApplicationConfigurationSchema = Schema.Struct({
  buttonText: Schema.optionalKey(Schema.String),
  consumerKey: Schema.optionalKey(Schema.String),
  consumerSecret: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  createRegistration: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type TwitterApplicationConfigurationSchema = Schema.Schema.Type<
  typeof TwitterApplicationConfigurationSchema
>

export const TwitterIdentityProviderSchema = Schema.Struct({
  buttonText: Schema.optionalKey(Schema.String),
  consumerKey: Schema.optionalKey(Schema.String),
  consumerSecret: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  applicationConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, TwitterApplicationConfigurationSchema),
  ),
  attributeMappings: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  debug: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lambdaConfiguration: Schema.optionalKey(ProviderLambdaConfigurationSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  linkingStrategy: Schema.optionalKey(IdentityProviderLinkingStrategySchema),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  tenantConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, IdentityProviderTenantConfigurationSchema),
  ),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(IdentityProviderTypeSchema),
}).annotate({ description: 'Twitter social login provider.' })

export type TwitterIdentityProviderSchema = Schema.Schema.Type<typeof TwitterIdentityProviderSchema>

export const XboxApplicationConfigurationSchema = Schema.Struct({
  buttonText: Schema.optionalKey(Schema.String),
  client_id: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  createRegistration: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type XboxApplicationConfigurationSchema = Schema.Schema.Type<
  typeof XboxApplicationConfigurationSchema
>

export const XboxIdentityProviderSchema = Schema.Struct({
  buttonText: Schema.optionalKey(Schema.String),
  client_id: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  applicationConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, XboxApplicationConfigurationSchema),
  ),
  attributeMappings: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  debug: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lambdaConfiguration: Schema.optionalKey(ProviderLambdaConfigurationSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  linkingStrategy: Schema.optionalKey(IdentityProviderLinkingStrategySchema),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  tenantConfiguration: Schema.optionalKey(
    Schema.Record(Schema.String, IdentityProviderTenantConfigurationSchema),
  ),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(IdentityProviderTypeSchema),
}).annotate({ description: 'Xbox gaming login provider.' })

export type XboxIdentityProviderSchema = Schema.Schema.Type<typeof XboxIdentityProviderSchema>

export const IdentityProviderFieldSchema = Schema.Union([
  (() => {
    const M0 = AppleIdentityProviderSchema
    const M1 = Schema.Struct({ type: Schema.Literal('Apple') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = EpicGamesIdentityProviderSchema
    const M1 = Schema.Struct({ type: Schema.Literal('EpicGames') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ExternalJWTIdentityProviderSchema
    const M1 = Schema.Struct({ type: Schema.Literal('ExternalJWT') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = FacebookIdentityProviderSchema
    const M1 = Schema.Struct({ type: Schema.Literal('Facebook') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = GoogleIdentityProviderSchema
    const M1 = Schema.Struct({ type: Schema.Literal('Google') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = HYPRIdentityProviderSchema
    const M1 = Schema.Struct({ type: Schema.Literal('HYPR') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = LinkedInIdentityProviderSchema
    const M1 = Schema.Struct({ type: Schema.Literal('LinkedIn') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = NintendoIdentityProviderSchema
    const M1 = Schema.Struct({ type: Schema.Literal('Nintendo') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = OpenIdConnectIdentityProviderSchema
    const M1 = Schema.Struct({ type: Schema.Literal('OpenIdConnect') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SAMLv2IdPInitiatedIdentityProviderSchema
    const M1 = Schema.Struct({ type: Schema.Literal('SAMLv2IdPInitiated') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SAMLv2IdentityProviderSchema
    const M1 = Schema.Struct({ type: Schema.Literal('SAMLv2') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SonyPSNIdentityProviderSchema
    const M1 = Schema.Struct({ type: Schema.Literal('SonyPSN') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SteamIdentityProviderSchema
    const M1 = Schema.Struct({ type: Schema.Literal('Steam') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = TwitchIdentityProviderSchema
    const M1 = Schema.Struct({ type: Schema.Literal('Twitch') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = TwitterIdentityProviderSchema
    const M1 = Schema.Struct({ type: Schema.Literal('Twitter') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = XboxIdentityProviderSchema
    const M1 = Schema.Struct({ type: Schema.Literal('Xbox') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type IdentityProviderFieldSchema = Schema.Schema.Type<typeof IdentityProviderFieldSchema>

export const IdentityProviderLinkRequestSchema = Schema.Struct({
  identityProviderLink: Schema.optionalKey(IdentityProviderLinkSchema),
  pendingIdPLinkId: Schema.optionalKey(Schema.String),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({ description: '' })

export type IdentityProviderLinkRequestSchema = Schema.Schema.Type<
  typeof IdentityProviderLinkRequestSchema
>

export const IdentityProviderLinkResponseSchema = Schema.Struct({
  identityProviderLink: Schema.optionalKey(IdentityProviderLinkSchema),
  identityProviderLinks: Schema.optionalKey(Schema.Array(IdentityProviderLinkSchema)),
}).annotate({ description: '' })

export type IdentityProviderLinkResponseSchema = Schema.Schema.Type<
  typeof IdentityProviderLinkResponseSchema
>

export const IdentityProviderLoginRequestSchema = Schema.Struct({
  connectionTestId: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  identityProviderId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  noLink: Schema.optionalKey(Schema.Boolean),
  encodedJWT: Schema.optionalKey(Schema.String),
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  botDetectionScore: Schema.optionalKey(Schema.Number),
  ipAddress: Schema.optionalKey(Schema.String),
  metaData: Schema.optionalKey(MetaDataSchema),
  newDevice: Schema.optionalKey(Schema.Boolean),
  noJWT: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description:
    'Login API request object used for login to third-party systems (i.e. Login with Facebook).',
})

export type IdentityProviderLoginRequestSchema = Schema.Schema.Type<
  typeof IdentityProviderLoginRequestSchema
>

export const IdentityProviderPendingLinkResponseSchema = Schema.Struct({
  identityProviderTenantConfiguration: Schema.optionalKey(
    IdentityProviderTenantConfigurationSchema,
  ),
  linkCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pendingIdPLink: Schema.optionalKey(PendingIdPLinkSchema),
}).annotate({ description: '' })

export type IdentityProviderPendingLinkResponseSchema = Schema.Schema.Type<
  typeof IdentityProviderPendingLinkResponseSchema
>

export const IdentityProviderRequestSchema = Schema.Struct({
  identityProvider: Schema.optionalKey(IdentityProviderFieldSchema),
}).annotate({ description: '' })

export type IdentityProviderRequestSchema = Schema.Schema.Type<typeof IdentityProviderRequestSchema>

export const IdentityProviderResponseSchema = Schema.Struct({
  identityProvider: Schema.optionalKey(IdentityProviderFieldSchema),
  identityProviders: Schema.optionalKey(Schema.Array(IdentityProviderFieldSchema)),
}).annotate({ description: '' })

export type IdentityProviderResponseSchema = Schema.Schema.Type<
  typeof IdentityProviderResponseSchema
>

export const IdentityProviderSearchCriteriaSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(IdentityProviderTypeSchema),
  numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  orderBy: Schema.optionalKey(Schema.String),
  startRow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: 'Search criteria for Identity Providers.' })

export type IdentityProviderSearchCriteriaSchema = Schema.Schema.Type<
  typeof IdentityProviderSearchCriteriaSchema
>

export const IdentityProviderSearchRequestSchema = Schema.Struct({
  search: Schema.optionalKey(IdentityProviderSearchCriteriaSchema),
}).annotate({ description: 'Search request for Identity Providers' })

export type IdentityProviderSearchRequestSchema = Schema.Schema.Type<
  typeof IdentityProviderSearchRequestSchema
>

export const IdentityProviderSearchResponseSchema = Schema.Struct({
  identityProviders: Schema.optionalKey(Schema.Array(IdentityProviderFieldSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'Identity Provider response.' })

export type IdentityProviderSearchResponseSchema = Schema.Schema.Type<
  typeof IdentityProviderSearchResponseSchema
>

export const IdentityProviderStartLoginRequestSchema = Schema.Struct({
  connectionTestId: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  identityProviderId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  loginId: Schema.optionalKey(Schema.String),
  loginIdTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  state: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  botDetectionScore: Schema.optionalKey(Schema.Number),
  ipAddress: Schema.optionalKey(Schema.String),
  metaData: Schema.optionalKey(MetaDataSchema),
  newDevice: Schema.optionalKey(Schema.Boolean),
  noJWT: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type IdentityProviderStartLoginRequestSchema = Schema.Schema.Type<
  typeof IdentityProviderStartLoginRequestSchema
>

export const IdentityProviderStartLoginResponseSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
}).annotate({ description: '' })

export type IdentityProviderStartLoginResponseSchema = Schema.Schema.Type<
  typeof IdentityProviderStartLoginResponseSchema
>

export const ImportRequestSchema = Schema.Struct({
  encryptionScheme: Schema.optionalKey(Schema.String),
  factor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  users: Schema.optionalKey(Schema.Array(UserSchema)),
  validateDbConstraints: Schema.optionalKey(Schema.Boolean),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({ description: 'Import request.' })

export type ImportRequestSchema = Schema.Schema.Type<typeof ImportRequestSchema>

export const InstanceEventSchema = Schema.Struct({}).annotate({
  description:
    'A marker interface indicating this event is not scoped to a tenant and will be sent to all webhooks.',
})

export type InstanceEventSchema = Schema.Schema.Type<typeof InstanceEventSchema>

export const KafkaConfigurationSchema = Schema.Struct({
  defaultTopic: Schema.optionalKey(Schema.String),
  producer: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type KafkaConfigurationSchema = Schema.Schema.Type<typeof KafkaConfigurationSchema>

export const IntegrationsSchema = Schema.Struct({
  cleanspeak: Schema.optionalKey(CleanSpeakConfigurationSchema),
  kafka: Schema.optionalKey(KafkaConfigurationSchema),
}).annotate({ description: 'Available Integrations' })

export type IntegrationsSchema = Schema.Schema.Type<typeof IntegrationsSchema>

export const IntegrationRequestSchema = Schema.Struct({
  integrations: Schema.optionalKey(IntegrationsSchema),
}).annotate({ description: 'The Integration Request' })

export type IntegrationRequestSchema = Schema.Schema.Type<typeof IntegrationRequestSchema>

export const IntegrationResponseSchema = Schema.Struct({
  integrations: Schema.optionalKey(IntegrationsSchema),
}).annotate({ description: 'The Integration Response' })

export type IntegrationResponseSchema = Schema.Schema.Type<typeof IntegrationResponseSchema>

export const IntrospectResponseSchema = Schema.Struct({}).annotate({ description: '' })

export type IntrospectResponseSchema = Schema.Schema.Type<typeof IntrospectResponseSchema>

export const IssueResponseSchema = Schema.Struct({
  refreshToken: Schema.optionalKey(Schema.String),
  token: Schema.optionalKey(Schema.String),
}).annotate({ description: '' })

export type IssueResponseSchema = Schema.Schema.Type<typeof IssueResponseSchema>

export const TokenExchangeDelegationSemanticsSchema = Schema.Literals([
  'DELEGATION',
  'IMPERSONATION',
]).annotate({
  description:
    'The delegation semantics applied to the issued token. These are RFC 8693 terms.  FusionAuth does not support token exchange impersonation.',
})

export type TokenExchangeDelegationSemanticsSchema = Schema.Schema.Type<
  typeof TokenExchangeDelegationSemanticsSchema
>

export const IssuedTokenInfoSchema = Schema.Struct({
  delegationSemantics: Schema.optionalKey(TokenExchangeDelegationSemanticsSchema),
  grantedAudience: Schema.optionalKey(Schema.Array(Schema.String)),
  grantedScope: Schema.optionalKey(Schema.String),
  jti: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'Nested structure for issued token information in the webhook payload.',
})

export type IssuedTokenInfoSchema = Schema.Schema.Type<typeof IssuedTokenInfoSchema>

export const KeyTypeSchema = Schema.Literals(['EC', 'RSA', 'HMAC', 'OKP', 'Secret'])

export type KeyTypeSchema = Schema.Schema.Type<typeof KeyTypeSchema>

export const JSONWebKeySchema = Schema.Struct({
  alg: Schema.optionalKey(AlgorithmSchema),
  crv: Schema.optionalKey(Schema.String),
  d: Schema.optionalKey(Schema.String),
  dp: Schema.optionalKey(Schema.String),
  dq: Schema.optionalKey(Schema.String),
  e: Schema.optionalKey(Schema.String),
  kid: Schema.optionalKey(Schema.String),
  kty: Schema.optionalKey(KeyTypeSchema),
  n: Schema.optionalKey(Schema.String),
  other: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  p: Schema.optionalKey(Schema.String),
  q: Schema.optionalKey(Schema.String),
  qi: Schema.optionalKey(Schema.String),
  use: Schema.optionalKey(Schema.String),
  x: Schema.optionalKey(Schema.String),
  x5c: Schema.optionalKey(Schema.Array(Schema.String)),
  x5t: Schema.optionalKey(Schema.String),
  'x5t#S256': Schema.optionalKey(Schema.String),
  y: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'A JSON Web Key as defined by <a href="https:tools.ietf.orghtmlrfc7517#section-4">RFC 7517 JSON Web Key (JWK)  Section 4<a> and <a href="https:tools.ietf.orghtmlrfc7518">RFC 7518 JSON Web Algorithms (JWA)<a>.',
})

export type JSONWebKeySchema = Schema.Schema.Type<typeof JSONWebKeySchema>

export const JSONWebKeyInfoProviderSchema = Schema.Struct({}).annotate({
  description: 'Interface for any object that can provide JSON Web key Information.',
})

export type JSONWebKeyInfoProviderSchema = Schema.Schema.Type<typeof JSONWebKeyInfoProviderSchema>

export const JWKSResponseSchema = Schema.Struct({
  keys: Schema.optionalKey(Schema.Array(JSONWebKeySchema)),
}).annotate({ description: '' })

export type JWKSResponseSchema = Schema.Schema.Type<typeof JWKSResponseSchema>

export const JWTSchema = Schema.Struct({
  aud: Schema.optionalKey(Schema.Struct({})),
  exp: Schema.optionalKey(ZonedDateTimeSchema),
  iat: Schema.optionalKey(ZonedDateTimeSchema),
  iss: Schema.optionalKey(Schema.String),
  nbf: Schema.optionalKey(ZonedDateTimeSchema),
  otherClaims: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  sub: Schema.optionalKey(Schema.String),
  jti: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'JSON Web Token (JWT) as defined by RFC 7519.  <pre>  From RFC 7519 Section 1. Introduction:     The suggested pronunciation of JWT is the same as the English word "jot".  <pre>  The JWT is not Thread-Safe and should not be re-used.',
})

export type JWTSchema = Schema.Schema.Type<typeof JWTSchema>

export const JWTPublicKeyUpdateEventSchema = Schema.Struct({
  applicationIds: Schema.optionalKey(Schema.Array(Schema.Unknown).check(Schema.isUnique())),
  createInstant: Schema.optionalKey(ZonedDateTimeSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  info: Schema.optionalKey(EventInfoSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(EventTypeSchema),
}).annotate({
  description:
    'Models the JWT public key Refresh Token Revoke Event. This event might be for a single  token, a user or an entire application.',
})

export type JWTPublicKeyUpdateEventSchema = Schema.Schema.Type<typeof JWTPublicKeyUpdateEventSchema>

export const JWTRefreshEventSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  cimdDomainId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  original: Schema.optionalKey(Schema.String),
  refreshToken: Schema.optionalKey(Schema.String),
  resources: Schema.optionalKey(Schema.Array(Schema.String)),
  token: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  createInstant: Schema.optionalKey(ZonedDateTimeSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  info: Schema.optionalKey(EventInfoSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(EventTypeSchema),
}).annotate({
  description:
    'Models the JWT Refresh Event. This event will be fired when a JWT is "refreshed" (generated) using a Refresh Token.',
})

export type JWTRefreshEventSchema = Schema.Schema.Type<typeof JWTRefreshEventSchema>

export const JWTRefreshResponseSchema = Schema.Struct({
  refreshToken: Schema.optionalKey(Schema.String),
  refreshTokenId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  token: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'API response for refreshing a JWT with a Refresh Token.  <p>  Using a different response object from RefreshTokenResponse because the retrieve response will return an object for refreshToken, and this is a  string.',
})

export type JWTRefreshResponseSchema = Schema.Schema.Type<typeof JWTRefreshResponseSchema>

export const RefreshTokenSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  cimdClientRegistrationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  metaData: Schema.optionalKey(MetaDataSchema),
  startInstant: Schema.optionalKey(ZonedDateTimeSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  token: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: 'Models a JWT Refresh Token.' })

export type RefreshTokenSchema = Schema.Schema.Type<typeof RefreshTokenSchema>

export const JWTRefreshTokenRevokeEventSchema = Schema.Struct({
  user: Schema.optionalKey(UserSchema),
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  applicationTimeToLiveInSeconds: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
  ),
  cimdDomainId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  refreshToken: Schema.optionalKey(RefreshTokenSchema),
  resources: Schema.optionalKey(Schema.Array(Schema.String)),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  createInstant: Schema.optionalKey(ZonedDateTimeSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  info: Schema.optionalKey(EventInfoSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(EventTypeSchema),
}).annotate({
  description:
    'Models the Refresh Token Revoke Event. This event might be for a single token, a user  or an entire application.',
})

export type JWTRefreshTokenRevokeEventSchema = Schema.Schema.Type<
  typeof JWTRefreshTokenRevokeEventSchema
>

export const JWTVendRequestSchema = Schema.Struct({
  claims: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  keyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  timeToLiveInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: '' })

export type JWTVendRequestSchema = Schema.Schema.Type<typeof JWTVendRequestSchema>

export const JWTVendResponseSchema = Schema.Struct({
  token: Schema.optionalKey(Schema.String),
}).annotate({ description: '' })

export type JWTVendResponseSchema = Schema.Schema.Type<typeof JWTVendResponseSchema>

export const KafkaMessengerConfigurationSchema = Schema.Struct({
  defaultTopic: Schema.optionalKey(Schema.String),
  producer: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  debug: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  messageTypes: Schema.optionalKey(Schema.Array(Schema.Unknown).check(Schema.isUnique())),
  name: Schema.optionalKey(Schema.String),
  transport: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(MessengerTypeSchema),
}).annotate({ description: '' })

export type KafkaMessengerConfigurationSchema = Schema.Schema.Type<
  typeof KafkaMessengerConfigurationSchema
>

export const KeyAlgorithmSchema = Schema.Literals([
  'ES256',
  'ES384',
  'ES512',
  'HS256',
  'HS384',
  'HS512',
  'RS256',
  'RS384',
  'RS512',
  'Ed25519',
  'None',
])

export type KeyAlgorithmSchema = Schema.Schema.Type<typeof KeyAlgorithmSchema>

export const KeySchema = Schema.Struct({
  algorithm: Schema.optionalKey(KeyAlgorithmSchema),
  certificate: Schema.optionalKey(Schema.String),
  certificateInformation: Schema.optionalKey(CertificateInformationSchema),
  expirationInstant: Schema.optionalKey(ZonedDateTimeSchema),
  hasPrivateKey: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  issuer: Schema.optionalKey(Schema.String),
  kid: Schema.optionalKey(Schema.String),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  privateKey: Schema.optionalKey(Schema.String),
  publicKey: Schema.optionalKey(Schema.String),
  secret: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(KeyTypeSchema),
}).annotate({
  description:
    'Domain for a public key, key pair or an HMAC secret. This is used by KeyMaster to manage keys for JWTs, SAML, etc.',
})

export type KeySchema = Schema.Schema.Type<typeof KeySchema>

export const KeyRequestSchema = Schema.Struct({ key: Schema.optionalKey(KeySchema) }).annotate({
  description: 'Key API request object.',
})

export type KeyRequestSchema = Schema.Schema.Type<typeof KeyRequestSchema>

export const KeyResponseSchema = Schema.Struct({
  key: Schema.optionalKey(KeySchema),
  keys: Schema.optionalKey(Schema.Array(KeySchema)),
}).annotate({ description: 'Key API response object.' })

export type KeyResponseSchema = Schema.Schema.Type<typeof KeyResponseSchema>

export const KeySearchCriteriaSchema = Schema.Struct({
  algorithm: Schema.optionalKey(KeyAlgorithmSchema),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(KeyTypeSchema),
  numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  orderBy: Schema.optionalKey(Schema.String),
  startRow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: 'Search criteria for Keys' })

export type KeySearchCriteriaSchema = Schema.Schema.Type<typeof KeySearchCriteriaSchema>

export const KeySearchRequestSchema = Schema.Struct({
  search: Schema.optionalKey(KeySearchCriteriaSchema),
}).annotate({ description: 'Search request for Keys' })

export type KeySearchRequestSchema = Schema.Schema.Type<typeof KeySearchRequestSchema>

export const KeySearchResponseSchema = Schema.Struct({
  keys: Schema.optionalKey(Schema.Array(KeySchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'Key search response' })

export type KeySearchResponseSchema = Schema.Schema.Type<typeof KeySearchResponseSchema>

export const KeyUseSchema = Schema.Literals([
  'SignOnly',
  'SignAndVerify',
  'VerifyOnly',
  'None',
]).annotate({ description: 'The use type of a key.' })

export type KeyUseSchema = Schema.Schema.Type<typeof KeyUseSchema>

export const KickstartSuccessEventSchema = Schema.Struct({
  instanceId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  createInstant: Schema.optionalKey(ZonedDateTimeSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  info: Schema.optionalKey(EventInfoSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(EventTypeSchema),
}).annotate({ description: 'Event to indicate kickstart has been successfully completed.' })

export type KickstartSuccessEventSchema = Schema.Schema.Type<typeof KickstartSuccessEventSchema>

export const LDAPSecurityMethodSchema = Schema.Literals(['None', 'LDAPS', 'StartTLS'])

export type LDAPSecurityMethodSchema = Schema.Schema.Type<typeof LDAPSecurityMethodSchema>

export const LDAPConnectorConfigurationSchema = Schema.Struct({
  authenticationURL: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  baseStructure: Schema.optionalKey(Schema.String),
  connectTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  identifyingAttribute: Schema.optionalKey(Schema.String),
  lambdaConfiguration: Schema.optionalKey(ConnectorLambdaConfigurationSchema),
  loginIdAttribute: Schema.optionalKey(Schema.String),
  readTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  requestedAttributes: Schema.optionalKey(Schema.Array(Schema.String)),
  securityMethod: Schema.optionalKey(LDAPSecurityMethodSchema),
  systemAccountDN: Schema.optionalKey(Schema.String),
  systemAccountPassword: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  debug: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(ConnectorTypeSchema),
}).annotate({ description: 'Models an LDAP connector.' })

export type LDAPConnectorConfigurationSchema = Schema.Schema.Type<
  typeof LDAPConnectorConfigurationSchema
>

export const LambdaEngineTypeSchema = Schema.Literals(['GraalJS', 'Nashorn']).annotate({
  description: '',
})

export type LambdaEngineTypeSchema = Schema.Schema.Type<typeof LambdaEngineTypeSchema>

export const LambdaTypeSchema = Schema.Literals([
  'JWTPopulate',
  'OpenIDReconcile',
  'SAMLv2Reconcile',
  'SAMLv2Populate',
  'AppleReconcile',
  'ExternalJWTReconcile',
  'FacebookReconcile',
  'GoogleReconcile',
  'HYPRReconcile',
  'TwitterReconcile',
  'LDAPConnectorReconcile',
  'LinkedInReconcile',
  'EpicGamesReconcile',
  'NintendoReconcile',
  'SonyPSNReconcile',
  'SteamReconcile',
  'TwitchReconcile',
  'XboxReconcile',
  'ClientCredentialsJWTPopulate',
  'SCIMServerGroupRequestConverter',
  'SCIMServerGroupResponseConverter',
  'SCIMServerUserRequestConverter',
  'SCIMServerUserResponseConverter',
  'SelfServiceRegistrationValidation',
  'UserInfoPopulate',
  'LoginValidation',
  'MFARequirement',
  'TokenExchangePolicy',
  'TokenExchangePopulate',
  'CimdClientRegistration',
]).annotate({
  description: 'The types of lambdas that indicate how they are invoked by FusionAuth.',
})

export type LambdaTypeSchema = Schema.Schema.Type<typeof LambdaTypeSchema>

export const LambdaSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
  debug: Schema.optionalKey(Schema.Boolean),
  engineType: Schema.optionalKey(LambdaEngineTypeSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(LambdaTypeSchema),
}).annotate({
  description:
    'A JavaScript lambda function that is executed during certain events inside FusionAuth.',
})

export type LambdaSchema = Schema.Schema.Type<typeof LambdaSchema>

export const LambdaRequestSchema = Schema.Struct({
  lambda: Schema.optionalKey(LambdaSchema),
}).annotate({ description: 'Lambda API request object.' })

export type LambdaRequestSchema = Schema.Schema.Type<typeof LambdaRequestSchema>

export const LambdaResponseSchema = Schema.Struct({
  lambda: Schema.optionalKey(LambdaSchema),
  lambdas: Schema.optionalKey(Schema.Array(LambdaSchema)),
}).annotate({ description: 'Lambda API response object.' })

export type LambdaResponseSchema = Schema.Schema.Type<typeof LambdaResponseSchema>

export const LambdaSearchCriteriaSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(LambdaTypeSchema),
  numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  orderBy: Schema.optionalKey(Schema.String),
  startRow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: 'Search criteria for Lambdas' })

export type LambdaSearchCriteriaSchema = Schema.Schema.Type<typeof LambdaSearchCriteriaSchema>

export const LambdaSearchRequestSchema = Schema.Struct({
  search: Schema.optionalKey(LambdaSearchCriteriaSchema),
}).annotate({ description: 'Search request for Lambdas' })

export type LambdaSearchRequestSchema = Schema.Schema.Type<typeof LambdaSearchRequestSchema>

export const LambdaSearchResponseSchema = Schema.Struct({
  lambdas: Schema.optionalKey(Schema.Array(LambdaSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'Lambda search response' })

export type LambdaSearchResponseSchema = Schema.Schema.Type<typeof LambdaSearchResponseSchema>

export const LoginPingRequestSchema = Schema.Struct({
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  botDetectionScore: Schema.optionalKey(Schema.Number),
  ipAddress: Schema.optionalKey(Schema.String),
  metaData: Schema.optionalKey(MetaDataSchema),
  newDevice: Schema.optionalKey(Schema.Boolean),
  noJWT: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'Login Ping API request object.' })

export type LoginPingRequestSchema = Schema.Schema.Type<typeof LoginPingRequestSchema>

export const LoginPreventedResponseSchema = Schema.Struct({
  actionId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  actionerUserId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  expiry: Schema.optionalKey(ZonedDateTimeSchema),
  localizedName: Schema.optionalKey(Schema.String),
  localizedOption: Schema.optionalKey(Schema.String),
  localizedReason: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  option: Schema.optionalKey(Schema.String),
  reason: Schema.optionalKey(Schema.String),
  reasonCode: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'The summary of the action that is preventing login to be returned on the login response.',
})

export type LoginPreventedResponseSchema = Schema.Schema.Type<typeof LoginPreventedResponseSchema>

export const LoginRecordConfigurationSchema = Schema.Struct({
  delete: Schema.optionalKey(DeleteConfigurationSchema),
})

export type LoginRecordConfigurationSchema = Schema.Schema.Type<
  typeof LoginRecordConfigurationSchema
>

export const LoginRecordSearchCriteriaSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  end: Schema.optionalKey(ZonedDateTimeSchema),
  start: Schema.optionalKey(ZonedDateTimeSchema),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  orderBy: Schema.optionalKey(Schema.String),
  startRow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: '' })

export type LoginRecordSearchCriteriaSchema = Schema.Schema.Type<
  typeof LoginRecordSearchCriteriaSchema
>

export const LoginRecordExportRequestSchema = Schema.Struct({
  criteria: Schema.optionalKey(LoginRecordSearchCriteriaSchema),
  dateTimeSecondsFormat: Schema.optionalKey(Schema.String),
  zoneId: Schema.optionalKey(ZoneIdSchema),
}).annotate({ description: '' })

export type LoginRecordExportRequestSchema = Schema.Schema.Type<
  typeof LoginRecordExportRequestSchema
>

export const LoginRecordSearchRequestSchema = Schema.Struct({
  retrieveTotal: Schema.optionalKey(Schema.Boolean),
  search: Schema.optionalKey(LoginRecordSearchCriteriaSchema),
}).annotate({ description: '' })

export type LoginRecordSearchRequestSchema = Schema.Schema.Type<
  typeof LoginRecordSearchRequestSchema
>

export const LoginRecordSearchResponseSchema = Schema.Struct({
  logins: Schema.optionalKey(Schema.Array(DisplayableRawLoginSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'A raw login record response' })

export type LoginRecordSearchResponseSchema = Schema.Schema.Type<
  typeof LoginRecordSearchResponseSchema
>

export const LoginReportResponseSchema = Schema.Struct({
  hourlyCounts: Schema.optionalKey(Schema.Array(CountSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'Response for the login report.' })

export type LoginReportResponseSchema = Schema.Schema.Type<typeof LoginReportResponseSchema>

export const LoginRequestSchema = Schema.Struct({
  loginId: Schema.optionalKey(Schema.String),
  loginIdTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  oneTimePassword: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
  twoFactorTrustId: Schema.optionalKey(Schema.String),
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  botDetectionScore: Schema.optionalKey(Schema.Number),
  ipAddress: Schema.optionalKey(Schema.String),
  metaData: Schema.optionalKey(MetaDataSchema),
  newDevice: Schema.optionalKey(Schema.Boolean),
  noJWT: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'Login API request object.' })

export type LoginRequestSchema = Schema.Schema.Type<typeof LoginRequestSchema>

export const LoginResponseSchema = Schema.Struct({
  actions: Schema.optionalKey(Schema.Array(LoginPreventedResponseSchema)),
  changePasswordId: Schema.optionalKey(Schema.String),
  changePasswordReason: Schema.optionalKey(ChangePasswordReasonSchema),
  configurableMethods: Schema.optionalKey(Schema.Array(Schema.String)),
  emailVerificationId: Schema.optionalKey(Schema.String),
  identityVerificationId: Schema.optionalKey(Schema.String),
  methods: Schema.optionalKey(Schema.Array(TwoFactorMethodSchema)),
  pendingIdPLinkId: Schema.optionalKey(Schema.String),
  refreshToken: Schema.optionalKey(Schema.String),
  refreshTokenId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  registrationVerificationId: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  threatsDetected: Schema.optionalKey(Schema.Array(Schema.Unknown).check(Schema.isUnique())),
  token: Schema.optionalKey(Schema.String),
  tokenExpirationInstant: Schema.optionalKey(ZonedDateTimeSchema),
  trustToken: Schema.optionalKey(Schema.String),
  twoFactorId: Schema.optionalKey(Schema.String),
  twoFactorTrustId: Schema.optionalKey(Schema.String),
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: '' })

export type LoginResponseSchema = Schema.Schema.Type<typeof LoginResponseSchema>

export const LogoutRequestSchema = Schema.Struct({
  global: Schema.optionalKey(Schema.Boolean),
  refreshToken: Schema.optionalKey(Schema.String),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({
  description: 'Request for the Logout API that can be used as an alternative to URL parameters.',
})

export type LogoutRequestSchema = Schema.Schema.Type<typeof LogoutRequestSchema>

export const LookupResponseSchema = Schema.Struct({
  identityProvider: Schema.optionalKey(IdentityProviderDetailsSchema),
}).annotate({ description: '' })

export type LookupResponseSchema = Schema.Schema.Type<typeof LookupResponseSchema>

export const MFATenantMetricSchema = Schema.Struct({
  challengeCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  failedAttemptCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  successCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({
  description:
    'Reactor metric with counts of MFA challenges, successes, and failures for a tenant.',
})

export type MFATenantMetricSchema = Schema.Schema.Type<typeof MFATenantMetricSchema>

export const ManagedFieldsSchema = Schema.Struct({}).annotate({
  description:
    'Contains the "managed"{@link FormField} keys. For these keys, FusionAuth controls the  field\'s control and data type.  <p>  The data type is always enforced, on both create and update.  The control is only defaulted  when omitted on create, and is otherwise left as submitted - it is not validated against  the managed definition. Once created, a mismatched control can only be fixed by deleting  and recreating the field, since updates always keep the field\'s existing control.  <p>  Internal Note: These fields are also declared in SQL in order to bootstrap the system. These need to stay in sync.  Any changes to these fields needs to also be reflected in mysql.sql and postgresql.sql',
})

export type ManagedFieldsSchema = Schema.Schema.Type<typeof ManagedFieldsSchema>

export const MaximumPasswordAgeSchema = Schema.Struct({
  days: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type MaximumPasswordAgeSchema = Schema.Schema.Type<typeof MaximumPasswordAgeSchema>

export const MemberDeleteRequestSchema = Schema.Struct({
  memberIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  members: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String.check(Schema.isUUID()))),
  ),
}).annotate({ description: 'Group Member Delete Request' })

export type MemberDeleteRequestSchema = Schema.Schema.Type<typeof MemberDeleteRequestSchema>

export const MemberRequestSchema = Schema.Struct({
  members: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(GroupMemberSchema))),
}).annotate({ description: 'Group Member Request' })

export type MemberRequestSchema = Schema.Schema.Type<typeof MemberRequestSchema>

export const MemberResponseSchema = Schema.Struct({
  members: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(GroupMemberSchema))),
}).annotate({ description: 'Group Member Response' })

export type MemberResponseSchema = Schema.Schema.Type<typeof MemberResponseSchema>

export const MessageSchema = Schema.Struct({}).annotate({ description: '' })

export type MessageSchema = Schema.Schema.Type<typeof MessageSchema>

export const MessageTypeSchema = Schema.Literals(['SMS', 'Voice']).annotate({ description: '' })

export type MessageTypeSchema = Schema.Schema.Type<typeof MessageTypeSchema>

export const MessageTemplateSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(MessageTypeSchema),
}).annotate({ description: 'Stores an message template used to distribute messages;' })

export type MessageTemplateSchema = Schema.Schema.Type<typeof MessageTemplateSchema>

export const MessageTemplateRequestSchema = Schema.Struct({
  messageTemplate: Schema.optionalKey(MessageTemplateSchema),
}).annotate({ description: 'A Message Template Request to the API' })

export type MessageTemplateRequestSchema = Schema.Schema.Type<typeof MessageTemplateRequestSchema>

export const MessageTemplateResponseSchema = Schema.Struct({
  messageTemplate: Schema.optionalKey(MessageTemplateSchema),
  messageTemplates: Schema.optionalKey(Schema.Array(MessageTemplateSchema)),
}).annotate({ description: '' })

export type MessageTemplateResponseSchema = Schema.Schema.Type<typeof MessageTemplateResponseSchema>

export const MessengerRequestSchema = Schema.Struct({
  messenger: Schema.optionalKey(BaseMessengerConfigurationSchema),
}).annotate({ description: '' })

export type MessengerRequestSchema = Schema.Schema.Type<typeof MessengerRequestSchema>

export const MessengerResponseSchema = Schema.Struct({
  messenger: Schema.optionalKey(BaseMessengerConfigurationSchema),
  messengers: Schema.optionalKey(Schema.Array(BaseMessengerConfigurationSchema)),
}).annotate({ description: '' })

export type MessengerResponseSchema = Schema.Schema.Type<typeof MessengerResponseSchema>

export const MessengerTransportSchema = Schema.Struct({}).annotate({
  description: '@deprecated since 1.65.0,  use {@code MessageType} instead',
})

export type MessengerTransportSchema = Schema.Schema.Type<typeof MessengerTransportSchema>

export const MinimumPasswordAgeSchema = Schema.Struct({
  seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type MinimumPasswordAgeSchema = Schema.Schema.Type<typeof MinimumPasswordAgeSchema>

export const MonthlyActiveUserReportResponseSchema = Schema.Struct({
  monthlyActiveUsers: Schema.optionalKey(Schema.Array(CountSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'Response for the daily active user report.' })

export type MonthlyActiveUserReportResponseSchema = Schema.Schema.Type<
  typeof MonthlyActiveUserReportResponseSchema
>

export const MultiFactorAuthenticatorMethodSchema = Schema.Struct({
  algorithm: Schema.optionalKey(TOTPAlgorithmSchema),
  codeLength: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  timeStep: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type MultiFactorAuthenticatorMethodSchema = Schema.Schema.Type<
  typeof MultiFactorAuthenticatorMethodSchema
>

export const MultiFactorEmailMethodSchema = Schema.Struct({
  templateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type MultiFactorEmailMethodSchema = Schema.Schema.Type<typeof MultiFactorEmailMethodSchema>

export const MultiFactorSMSMethodSchema = Schema.Struct({
  messengerId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  templateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type MultiFactorSMSMethodSchema = Schema.Schema.Type<typeof MultiFactorSMSMethodSchema>

export const MultiFactorVoiceMethodSchema = Schema.Struct({
  messengerId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  templateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type MultiFactorVoiceMethodSchema = Schema.Schema.Type<typeof MultiFactorVoiceMethodSchema>

export const NonTransactionalEventSchema = Schema.Struct({}).annotate({
  description: 'A marker interface indicating this event cannot be made transactional.',
})

export type NonTransactionalEventSchema = Schema.Schema.Type<typeof NonTransactionalEventSchema>

export const OAuthCodeAccessTokenRequestSchema = Schema.Struct({
  client_id: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(Schema.String),
  grant_type: Schema.optionalKey(Schema.String),
  redirect_uri: Schema.optionalKey(Schema.String),
  tenantId: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'The request object for exchanging an OAuth authorization code for an access token.',
})

export type OAuthCodeAccessTokenRequestSchema = Schema.Schema.Type<
  typeof OAuthCodeAccessTokenRequestSchema
>

export const OAuthCodePKCEAccessTokenRequestSchema = Schema.Struct({
  client_id: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(Schema.String),
  code_verifier: Schema.optionalKey(Schema.String),
  grant_type: Schema.optionalKey(Schema.String),
  redirect_uri: Schema.optionalKey(Schema.String),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({
  description:
    'The request object to make a request to the Token endpoint to exchange the authorization code returned from the Authorize endpoint and a  code_verifier for an access token.',
})

export type OAuthCodePKCEAccessTokenRequestSchema = Schema.Schema.Type<
  typeof OAuthCodePKCEAccessTokenRequestSchema
>

export const OAuthConfigurationResponseSchema = Schema.Struct({
  httpSessionMaxInactiveInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  logoutURL: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  oauthConfiguration: Schema.optionalKey(OAuth2ConfigurationSchema),
}).annotate({ description: '' })

export type OAuthConfigurationResponseSchema = Schema.Schema.Type<
  typeof OAuthConfigurationResponseSchema
>

export const OAuthErrorTypeSchema = Schema.Literals([
  'invalid_request',
  'invalid_client',
  'invalid_grant',
  'invalid_token',
  'consent_required',
  'interaction_required',
  'login_required',
  'unauthorized_client',
  'invalid_scope',
  'server_error',
  'unsupported_grant_type',
  'unsupported_response_type',
  'access_denied',
  'change_password_required',
  'not_licensed',
  'two_factor_required',
  'authorization_pending',
  'expired_token',
  'unsupported_token_type',
  'invalid_dpop_proof',
  'invalid_target',
])

export type OAuthErrorTypeSchema = Schema.Schema.Type<typeof OAuthErrorTypeSchema>

export const OAuthErrorReasonSchema = Schema.Literals([
  'auth_code_not_found',
  'access_token_malformed',
  'access_token_expired',
  'access_token_unavailable_for_processing',
  'access_token_failed_processing',
  'access_token_invalid',
  'access_token_required',
  'refresh_token_not_found',
  'refresh_token_type_not_supported',
  'id_token_invalid',
  'unsupported_token_type',
  'token_type_hint_mismatch',
  'invalid_client_id',
  'invalid_expires_in',
  'invalid_user_credentials',
  'invalid_grant_type',
  'invalid_origin',
  'invalid_origin_opaque',
  'invalid_pkce_code_verifier',
  'invalid_pkce_code_challenge',
  'invalid_pkce_code_challenge_method',
  'invalid_prompt',
  'invalid_redirect_uri',
  'invalid_resource_cardinality',
  'invalid_response_mode',
  'invalid_response_type',
  'invalid_id_token_hint',
  'invalid_post_logout_redirect_uri',
  'invalid_device_code',
  'invalid_user_code',
  'invalid_additional_client_id',
  'invalid_target_entity_scope',
  'invalid_entity_permission_scope',
  'invalid_user_id',
  'invalid_tenant_id',
  'resource_parameter_not_supported',
  'grant_type_disabled',
  'missing_client_id',
  'missing_client_secret',
  'missing_code',
  'missing_code_challenge',
  'missing_code_verifier',
  'missing_device_code',
  'missing_grant_type',
  'missing_redirect_uri',
  'missing_refresh_token',
  'missing_response_type',
  'missing_token',
  'missing_user_code',
  'missing_user_id',
  'missing_verification_uri',
  'missing_tenant_id',
  'login_prevented',
  'not_licensed',
  'user_code_expired',
  'user_expired',
  'user_locked',
  'user_not_found',
  'client_authentication_missing',
  'invalid_client_authentication_scheme',
  'invalid_client_authentication',
  'client_id_mismatch',
  'change_password_administrative',
  'change_password_breached',
  'change_password_expired',
  'change_password_validation',
  'unknown',
  'missing_required_scope',
  'unknown_scope',
  'consent_canceled',
  'authentication_required',
  'email_verification_required',
  'multi_factor_challenge_required',
  'phone_verification_required',
  'registration_missing_requirement',
  'registration_required',
  'registration_verification_required',
  'consent_required',
  'audience_required',
  'invalid_audience',
  'invalid_intent',
  'invalid_jwt',
  'invalid_scope',
  'invalid_state',
  'invalid_resource',
  'lambda_denied',
])

export type OAuthErrorReasonSchema = Schema.Schema.Type<typeof OAuthErrorReasonSchema>

export const OAuthErrorSchema = Schema.Struct({
  change_password_id: Schema.optionalKey(Schema.String),
  error_description: Schema.optionalKey(Schema.String),
  error: Schema.optionalKey(OAuthErrorTypeSchema),
  error_uri: Schema.optionalKey(Schema.String),
  two_factor_methods: Schema.optionalKey(Schema.Array(TwoFactorMethodSchema)),
  error_reason: Schema.optionalKey(OAuthErrorReasonSchema),
  two_factor_id: Schema.optionalKey(Schema.String),
}).annotate({ description: '' })

export type OAuthErrorSchema = Schema.Schema.Type<typeof OAuthErrorSchema>

export const OAuthResponseSchema = Schema.Struct({}).annotate({ description: '' })

export type OAuthResponseSchema = Schema.Schema.Type<typeof OAuthResponseSchema>

export const ObjectIdentifiableSchema = Schema.Struct({}).annotate({
  description:
    'A marker interface indicating this event is an event that can supply a linked object Id.',
})

export type ObjectIdentifiableSchema = Schema.Schema.Type<typeof ObjectIdentifiableSchema>

export const OpenIdConfigurationSchema = Schema.Struct({
  authorization_endpoint: Schema.optionalKey(Schema.String),
  authorization_response_iss_parameter_supported: Schema.optionalKey(Schema.Boolean),
  backchannel_logout_supported: Schema.optionalKey(Schema.Boolean),
  claims_supported: Schema.optionalKey(Schema.Array(Schema.String)),
  client_id_metadata_document_supported: Schema.optionalKey(Schema.Boolean),
  code_challenge_methods_supported: Schema.optionalKey(Schema.Array(Schema.String)),
  device_authorization_endpoint: Schema.optionalKey(Schema.String),
  dpop_signing_alg_values_supported: Schema.optionalKey(Schema.Array(Schema.String)),
  end_session_endpoint: Schema.optionalKey(Schema.String),
  frontchannel_logout_supported: Schema.optionalKey(Schema.Boolean),
  grant_types_supported: Schema.optionalKey(Schema.Array(Schema.String)),
  id_token_signing_alg_values_supported: Schema.optionalKey(Schema.Array(Schema.String)),
  issuer: Schema.optionalKey(Schema.String),
  jwks_uri: Schema.optionalKey(Schema.String),
  response_modes_supported: Schema.optionalKey(Schema.Array(Schema.String)),
  response_types_supported: Schema.optionalKey(Schema.Array(Schema.String)),
  scopes_supported: Schema.optionalKey(Schema.Array(Schema.String)),
  subject_types_supported: Schema.optionalKey(Schema.Array(Schema.String)),
  token_endpoint: Schema.optionalKey(Schema.String),
  token_endpoint_auth_methods_supported: Schema.optionalKey(Schema.Array(Schema.String)),
  userinfo_endpoint: Schema.optionalKey(Schema.String),
  userinfo_signing_alg_values_supported: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  description:
    'OpenID Connect Configuration as described by the <a href="https:openid.netspecsopenid-connect-discovery-1_0.html#ProviderMetadata">OpenID  Provider Metadata<a>.',
})

export type OpenIdConfigurationSchema = Schema.Schema.Type<typeof OpenIdConfigurationSchema>

export const PasswordBreachDetectionSchema = Schema.Struct({
  matchMode: Schema.optionalKey(BreachMatchModeSchema),
  notifyUserEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  onLogin: Schema.optionalKey(BreachActionSchema),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type PasswordBreachDetectionSchema = Schema.Schema.Type<typeof PasswordBreachDetectionSchema>

export const PasswordEncryptionConfigurationSchema = Schema.Struct({
  encryptionScheme: Schema.optionalKey(Schema.String),
  encryptionSchemeFactor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  modifyEncryptionSchemeOnLogin: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'Password Encryption Scheme Configuration' })

export type PasswordEncryptionConfigurationSchema = Schema.Schema.Type<
  typeof PasswordEncryptionConfigurationSchema
>

export const PasswordTypeSchema = Schema.Literals(['PLAINTEXT', 'HASHED']).annotate({
  description: 'Indicates whether a password is plaintext or hashed',
})

export type PasswordTypeSchema = Schema.Schema.Type<typeof PasswordTypeSchema>

export const RememberPreviousPasswordsSchema = Schema.Struct({
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type RememberPreviousPasswordsSchema = Schema.Schema.Type<
  typeof RememberPreviousPasswordsSchema
>

export const PasswordValidationRulesSchema = Schema.Struct({
  breachDetection: Schema.optionalKey(PasswordBreachDetectionSchema),
  disallowUserLoginId: Schema.optionalKey(Schema.Boolean),
  maxLength: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  minLength: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rememberPreviousPasswords: Schema.optionalKey(RememberPreviousPasswordsSchema),
  requireMixedCase: Schema.optionalKey(Schema.Boolean),
  requireNonAlpha: Schema.optionalKey(Schema.Boolean),
  requireNumber: Schema.optionalKey(Schema.Boolean),
  validateOnLogin: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type PasswordValidationRulesSchema = Schema.Schema.Type<typeof PasswordValidationRulesSchema>

export const PasswordValidationRulesResponseSchema = Schema.Struct({
  passwordValidationRules: Schema.optionalKey(PasswordValidationRulesSchema),
}).annotate({ description: '' })

export type PasswordValidationRulesResponseSchema = Schema.Schema.Type<
  typeof PasswordValidationRulesResponseSchema
>

export const PasswordlessIdentityProviderSchema = Schema.Struct({}).annotate({
  description:
    'Interface for all identity providers that are passwordless and do not accept a password.',
})

export type PasswordlessIdentityProviderSchema = Schema.Schema.Type<
  typeof PasswordlessIdentityProviderSchema
>

export const PasswordlessLoginRequestSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  oneTimeCode: Schema.optionalKey(Schema.String),
  twoFactorTrustId: Schema.optionalKey(Schema.String),
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  botDetectionScore: Schema.optionalKey(Schema.Number),
  ipAddress: Schema.optionalKey(Schema.String),
  metaData: Schema.optionalKey(MetaDataSchema),
  newDevice: Schema.optionalKey(Schema.Boolean),
  noJWT: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type PasswordlessLoginRequestSchema = Schema.Schema.Type<
  typeof PasswordlessLoginRequestSchema
>

export const PasswordlessSendRequestSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  code: Schema.optionalKey(Schema.String),
  loginId: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
}).annotate({ description: '' })

export type PasswordlessSendRequestSchema = Schema.Schema.Type<typeof PasswordlessSendRequestSchema>

export const PasswordlessStartRequestSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  loginId: Schema.optionalKey(Schema.String),
  loginIdTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  loginStrategy: Schema.optionalKey(PasswordlessStrategySchema),
  state: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
}).annotate({ description: '' })

export type PasswordlessStartRequestSchema = Schema.Schema.Type<
  typeof PasswordlessStartRequestSchema
>

export const PasswordlessStartResponseSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  oneTimeCode: Schema.optionalKey(Schema.String),
}).annotate({ description: '' })

export type PasswordlessStartResponseSchema = Schema.Schema.Type<
  typeof PasswordlessStartResponseSchema
>

export const PendingResponseSchema = Schema.Struct({
  users: Schema.optionalKey(Schema.Array(UserSchema)),
}).annotate({ description: '' })

export type PendingResponseSchema = Schema.Schema.Type<typeof PendingResponseSchema>

export const PhoneUnverifiedOptionsSchema = Schema.Struct({
  allowPhoneNumberChangeWhenGated: Schema.optionalKey(Schema.Boolean),
  behavior: Schema.optionalKey(UnverifiedBehaviorSchema),
}).annotate({ description: 'Configuration for unverified phone number identities.' })

export type PhoneUnverifiedOptionsSchema = Schema.Schema.Type<typeof PhoneUnverifiedOptionsSchema>

export const TokenExchangePolicyDecisionSchema = Schema.Literals([
  'ALLOW',
  'DENY',
  'ERROR',
]).annotate({ description: 'The decision returned by the policy engine.' })

export type TokenExchangePolicyDecisionSchema = Schema.Schema.Type<
  typeof TokenExchangePolicyDecisionSchema
>

export const TokenExchangePolicyEngineSchema = Schema.Literals(['ENTITY', 'LAMBDA']).annotate({
  description: 'The policy engine used to authorize an RFC 8693 token exchange request.',
})

export type TokenExchangePolicyEngineSchema = Schema.Schema.Type<
  typeof TokenExchangePolicyEngineSchema
>

export const PolicyInfoSchema = Schema.Struct({
  decision: Schema.optionalKey(TokenExchangePolicyDecisionSchema),
  decisionDurationMs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  engine: Schema.optionalKey(TokenExchangePolicyEngineSchema),
}).annotate({
  description: 'Nested structure for policy evaluation information in the webhook payload.',
})

export type PolicyInfoSchema = Schema.Schema.Type<typeof PolicyInfoSchema>

export const PolicyLambdaContextSchema = Schema.Struct({
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: 'Immutable context provided to a Token Exchange Policy Lambda.' })

export type PolicyLambdaContextSchema = Schema.Schema.Type<typeof PolicyLambdaContextSchema>

export const SubjectTokenValidationStatusSchema = Schema.Literals([
  'AUTHORITATIVE',
  'BEST_EFFORT',
  'FAILED',
]).annotate({
  description:
    'How much confidence we have in the validation of the subject token that was presented. These values are specified by the ARC and are  stored by name, so they may not be renamed without a migration.',
})

export type SubjectTokenValidationStatusSchema = Schema.Schema.Type<
  typeof SubjectTokenValidationStatusSchema
>

export const PolicyLambdaExchangeSchema = Schema.Struct({
  clientId: Schema.optionalKey(Schema.String),
  requestedAudiencesAndResources: Schema.optionalKey(Schema.Array(Schema.String)),
  requestedScopes: Schema.optionalKey(Schema.Array(Schema.String)),
  subjectTokenClaims: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  subjectTokenValidationStatus: Schema.optionalKey(SubjectTokenValidationStatusSchema),
}).annotate({ description: 'Immutable request data provided to a Token Exchange Policy Lambda.' })

export type PolicyLambdaExchangeSchema = Schema.Schema.Type<typeof PolicyLambdaExchangeSchema>

export const PolicyLambdaResultSchema = Schema.Struct({
  decision: Schema.optionalKey(TokenExchangePolicyDecisionSchema),
  denial: Schema.optionalKey(DenialSchema),
  granted: Schema.optionalKey(GrantedSchema),
}).annotate({ description: 'Mutable decision written by a Token Exchange Policy Lambda.' })

export type PolicyLambdaResultSchema = Schema.Schema.Type<typeof PolicyLambdaResultSchema>

export const PreviewMessageTemplateRequestSchema = Schema.Struct({
  locale: Schema.optionalKey(LocaleSchema),
  messageTemplate: Schema.optionalKey(MessageTemplateSchema),
}).annotate({ description: '' })

export type PreviewMessageTemplateRequestSchema = Schema.Schema.Type<
  typeof PreviewMessageTemplateRequestSchema
>

export const SMSMessageSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  phoneNumber: Schema.optionalKey(Schema.String),
  textMessage: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: '' })

export type SMSMessageSchema = Schema.Schema.Type<typeof SMSMessageSchema>

export const PreviewMessageTemplateResponseSchema = Schema.Struct({
  errors: Schema.optionalKey(ErrorsSchema),
  message: Schema.optionalKey(SMSMessageSchema),
  previewMessage: Schema.optionalKey(Schema.String),
}).annotate({ description: '' })

export type PreviewMessageTemplateResponseSchema = Schema.Schema.Type<
  typeof PreviewMessageTemplateResponseSchema
>

export const PreviewRequestSchema = Schema.Struct({
  emailTemplate: Schema.optionalKey(EmailTemplateSchema),
  locale: Schema.optionalKey(LocaleSchema),
}).annotate({ description: '' })

export type PreviewRequestSchema = Schema.Schema.Type<typeof PreviewRequestSchema>

export const PreviewResponseSchema = Schema.Struct({
  email: Schema.optionalKey(EmailSchema),
  errors: Schema.optionalKey(ErrorsSchema),
}).annotate({ description: '' })

export type PreviewResponseSchema = Schema.Schema.Type<typeof PreviewResponseSchema>

export const PublicKeyCredentialTypeSchema = Schema.Literal('publicKey').annotate({
  description:
    'Defines valid credential types. This is an extension point in the WebAuthn spec. The only defined value at this time is "public-key"',
})

export type PublicKeyCredentialTypeSchema = Schema.Schema.Type<typeof PublicKeyCredentialTypeSchema>

export const PublicKeyCredentialDescriptorSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  transports: Schema.optionalKey(Schema.Array(Schema.String)),
  type: Schema.optionalKey(PublicKeyCredentialTypeSchema),
}).annotate({
  description:
    'Contains attributes for the Relying Party to refer to an existing public key credential as an input parameter.',
})

export type PublicKeyCredentialDescriptorSchema = Schema.Schema.Type<
  typeof PublicKeyCredentialDescriptorSchema
>

export const WebAuthnRegistrationExtensionOptionsSchema = Schema.Struct({
  credProps: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'Options to request extensions during credential registration' })

export type WebAuthnRegistrationExtensionOptionsSchema = Schema.Schema.Type<
  typeof WebAuthnRegistrationExtensionOptionsSchema
>

export const PublicKeyCredentialParametersSchema = Schema.Struct({
  alg: Schema.optionalKey(CoseAlgorithmIdentifierSchema),
  type: Schema.optionalKey(PublicKeyCredentialTypeSchema),
}).annotate({
  description: 'Supply information on credential type and algorithm to the <i>authenticator<i>.',
})

export type PublicKeyCredentialParametersSchema = Schema.Schema.Type<
  typeof PublicKeyCredentialParametersSchema
>

export const PublicKeyCredentialRelyingPartyEntitySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Supply additional information about the Relying Party when creating a new credential',
})

export type PublicKeyCredentialRelyingPartyEntitySchema = Schema.Schema.Type<
  typeof PublicKeyCredentialRelyingPartyEntitySchema
>

export const PublicKeyCredentialUserEntitySchema = Schema.Struct({
  displayName: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Supply additional information about the user account when creating a new credential',
})

export type PublicKeyCredentialUserEntitySchema = Schema.Schema.Type<
  typeof PublicKeyCredentialUserEntitySchema
>

export const PublicKeyCredentialCreationOptionsSchema = Schema.Struct({
  attestation: Schema.optionalKey(AttestationConveyancePreferenceSchema),
  authenticatorSelection: Schema.optionalKey(AuthenticatorSelectionCriteriaSchema),
  challenge: Schema.optionalKey(Schema.String),
  excludeCredentials: Schema.optionalKey(Schema.Array(PublicKeyCredentialDescriptorSchema)),
  extensions: Schema.optionalKey(WebAuthnRegistrationExtensionOptionsSchema),
  pubKeyCredParams: Schema.optionalKey(Schema.Array(PublicKeyCredentialParametersSchema)),
  rp: Schema.optionalKey(PublicKeyCredentialRelyingPartyEntitySchema),
  timeout: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  user: Schema.optionalKey(PublicKeyCredentialUserEntitySchema),
}).annotate({
  description: 'Allows the Relying Party to specify desired attributes of a new credential.',
})

export type PublicKeyCredentialCreationOptionsSchema = Schema.Schema.Type<
  typeof PublicKeyCredentialCreationOptionsSchema
>

export const PublicKeyCredentialEntitySchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Describes a user account or WebAuthn Relying Party associated with a public key credential',
})

export type PublicKeyCredentialEntitySchema = Schema.Schema.Type<
  typeof PublicKeyCredentialEntitySchema
>

export const PublicKeyCredentialRequestOptionsSchema = Schema.Struct({
  allowCredentials: Schema.optionalKey(Schema.Array(PublicKeyCredentialDescriptorSchema)),
  challenge: Schema.optionalKey(Schema.String),
  rpId: Schema.optionalKey(Schema.String),
  timeout: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  userVerification: Schema.optionalKey(UserVerificationRequirementSchema),
}).annotate({
  description: 'Provides the <i>authenticator<i> with the data it needs to generate an assertion.',
})

export type PublicKeyCredentialRequestOptionsSchema = Schema.Schema.Type<
  typeof PublicKeyCredentialRequestOptionsSchema
>

export const PublicKeyResponseSchema = Schema.Struct({
  publicKey: Schema.optionalKey(Schema.String),
  publicKeys: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
}).annotate({ description: 'JWT Public Key Response Object' })

export type PublicKeyResponseSchema = Schema.Schema.Type<typeof PublicKeyResponseSchema>

export const RateLimitedRequestConfigurationSchema = Schema.Struct({
  limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  timePeriodInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type RateLimitedRequestConfigurationSchema = Schema.Schema.Type<
  typeof RateLimitedRequestConfigurationSchema
>

export const RawLoginSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  instant: Schema.optionalKey(ZonedDateTimeSchema),
  ipAddress: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: 'Raw login information for each time a user logs into an application.' })

export type RawLoginSchema = Schema.Schema.Type<typeof RawLoginSchema>

export const ReactorFeatureStatusSchema = Schema.Literals([
  'ACTIVE',
  'DISCONNECTED',
  'PENDING',
  'DISABLED',
  'UNKNOWN',
]).annotate({ description: '' })

export type ReactorFeatureStatusSchema = Schema.Schema.Type<typeof ReactorFeatureStatusSchema>

export const ReactorMetricsSchema = Schema.Struct({
  breachedPasswordMetrics: Schema.optionalKey(
    Schema.Record(Schema.String, BreachedPasswordTenantMetricSchema),
  ),
  mfaMetrics: Schema.optionalKey(Schema.Record(Schema.String, MFATenantMetricSchema)),
}).annotate({ description: '' })

export type ReactorMetricsSchema = Schema.Schema.Type<typeof ReactorMetricsSchema>

export const ReactorMetricsResponseSchema = Schema.Struct({
  metrics: Schema.optionalKey(ReactorMetricsSchema),
}).annotate({ description: '' })

export type ReactorMetricsResponseSchema = Schema.Schema.Type<typeof ReactorMetricsResponseSchema>

export const ReactorRequestSchema = Schema.Struct({
  license: Schema.optionalKey(Schema.String),
  licenseId: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Request for managing FusionAuth Reactor and licenses.' })

export type ReactorRequestSchema = Schema.Schema.Type<typeof ReactorRequestSchema>

export const ReactorStatusSchema = Schema.Struct({
  advancedIdentityProviders: Schema.optionalKey(ReactorFeatureStatusSchema),
  advancedLambdas: Schema.optionalKey(ReactorFeatureStatusSchema),
  advancedMultiFactorAuthentication: Schema.optionalKey(ReactorFeatureStatusSchema),
  advancedOAuthScopes: Schema.optionalKey(ReactorFeatureStatusSchema),
  advancedOAuthScopesCustomScopes: Schema.optionalKey(ReactorFeatureStatusSchema),
  advancedOAuthScopesThirdPartyApplications: Schema.optionalKey(ReactorFeatureStatusSchema),
  advancedRegistration: Schema.optionalKey(ReactorFeatureStatusSchema),
  applicationMultiFactorAuthentication: Schema.optionalKey(ReactorFeatureStatusSchema),
  applicationThemes: Schema.optionalKey(ReactorFeatureStatusSchema),
  breachedPasswordDetection: Schema.optionalKey(ReactorFeatureStatusSchema),
  cimd: Schema.optionalKey(ReactorFeatureStatusSchema),
  clientRiskConfiguration: Schema.optionalKey(ReactorFeatureStatusSchema),
  connectors: Schema.optionalKey(ReactorFeatureStatusSchema),
  dPoP: Schema.optionalKey(ReactorFeatureStatusSchema),
  entityManagement: Schema.optionalKey(ReactorFeatureStatusSchema),
  expiration: Schema.optionalKey(LocalDateSchema),
  imfaWebhooks: Schema.optionalKey(ReactorFeatureStatusSchema),
  intelligentMFA: Schema.optionalKey(ReactorFeatureStatusSchema),
  ipGeoLocation: Schema.optionalKey(ReactorFeatureStatusSchema),
  ipReputation: Schema.optionalKey(ReactorFeatureStatusSchema),
  legacyAdapter: Schema.optionalKey(ReactorFeatureStatusSchema),
  licenseAttributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  licensed: Schema.optionalKey(Schema.Boolean),
  multiFactorLambdas: Schema.optionalKey(ReactorFeatureStatusSchema),
  scimServer: Schema.optionalKey(ReactorFeatureStatusSchema),
  tenantManagerApplication: Schema.optionalKey(ReactorFeatureStatusSchema),
  threatDetection: Schema.optionalKey(ReactorFeatureStatusSchema),
  tokenExchange: Schema.optionalKey(ReactorFeatureStatusSchema),
  universalApplication: Schema.optionalKey(ReactorFeatureStatusSchema),
  userAgentReputation: Schema.optionalKey(ReactorFeatureStatusSchema),
  webAuthn: Schema.optionalKey(ReactorFeatureStatusSchema),
  webAuthnPlatformAuthenticators: Schema.optionalKey(ReactorFeatureStatusSchema),
  webAuthnRoamingAuthenticators: Schema.optionalKey(ReactorFeatureStatusSchema),
}).annotate({ description: '' })

export type ReactorStatusSchema = Schema.Schema.Type<typeof ReactorStatusSchema>

export const ReactorResponseSchema = Schema.Struct({
  status: Schema.optionalKey(ReactorStatusSchema),
}).annotate({ description: '' })

export type ReactorResponseSchema = Schema.Schema.Type<typeof ReactorResponseSchema>

export const RecentLoginResponseSchema = Schema.Struct({
  logins: Schema.optionalKey(Schema.Array(DisplayableRawLoginSchema)),
}).annotate({ description: 'Response for the user login report.' })

export type RecentLoginResponseSchema = Schema.Schema.Type<typeof RecentLoginResponseSchema>

export const RefreshRequestSchema = Schema.Struct({
  refreshToken: Schema.optionalKey(Schema.String),
  timeToLiveInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  token: Schema.optionalKey(Schema.String),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({ description: '' })

export type RefreshRequestSchema = Schema.Schema.Type<typeof RefreshRequestSchema>

export const RefreshResponseSchema = Schema.Struct({}).annotate({ description: '' })

export type RefreshResponseSchema = Schema.Schema.Type<typeof RefreshResponseSchema>

export const RefreshTokenAccessTokenRequestSchema = Schema.Struct({
  client_id: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  grant_type: Schema.optionalKey(Schema.String),
  refresh_token: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  user_code: Schema.optionalKey(Schema.String),
}).annotate({ description: 'The request object to exchange a Refresh Token for an Access Token.' })

export type RefreshTokenAccessTokenRequestSchema = Schema.Schema.Type<
  typeof RefreshTokenAccessTokenRequestSchema
>

export const RefreshTokenImportRequestSchema = Schema.Struct({
  refreshTokens: Schema.optionalKey(Schema.Array(RefreshTokenSchema)),
  validateDbConstraints: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'Refresh Token Import request.' })

export type RefreshTokenImportRequestSchema = Schema.Schema.Type<
  typeof RefreshTokenImportRequestSchema
>

export const RefreshTokenResponseSchema = Schema.Struct({
  refreshToken: Schema.optionalKey(RefreshTokenSchema),
  refreshTokens: Schema.optionalKey(Schema.Array(RefreshTokenSchema)),
}).annotate({ description: 'API response for retrieving Refresh Tokens' })

export type RefreshTokenResponseSchema = Schema.Schema.Type<typeof RefreshTokenResponseSchema>

export const RefreshTokenRevokeRequestSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  token: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({
  description:
    'Request for the Refresh Token API to revoke a refresh token rather than using the URL parameters.',
})

export type RefreshTokenRevokeRequestSchema = Schema.Schema.Type<
  typeof RefreshTokenRevokeRequestSchema
>

export const RegistrationDeleteRequestSchema = Schema.Struct({
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({ description: 'Registration delete API request object.' })

export type RegistrationDeleteRequestSchema = Schema.Schema.Type<
  typeof RegistrationDeleteRequestSchema
>

export const RegistrationReportResponseSchema = Schema.Struct({
  hourlyCounts: Schema.optionalKey(Schema.Array(CountSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'Response for the registration report.' })

export type RegistrationReportResponseSchema = Schema.Schema.Type<
  typeof RegistrationReportResponseSchema
>

export const SendSetPasswordIdentityTypeSchema = Schema.Literals([
  'email',
  'phone',
  'doNotSend',
]).annotate({
  description:
    'Used to indicate which identity type a password "request" might go to. It could be  used for send set passwords or send password resets.',
})

export type SendSetPasswordIdentityTypeSchema = Schema.Schema.Type<
  typeof SendSetPasswordIdentityTypeSchema
>

export const RegistrationRequestSchema = Schema.Struct({
  disableDomainBlock: Schema.optionalKey(Schema.Boolean),
  generateAuthenticationToken: Schema.optionalKey(Schema.Boolean),
  registration: Schema.optionalKey(UserRegistrationSchema),
  sendSetPasswordEmail: Schema.optionalKey(Schema.Boolean),
  sendSetPasswordIdentityType: Schema.optionalKey(SendSetPasswordIdentityTypeSchema),
  skipRegistrationVerification: Schema.optionalKey(Schema.Boolean),
  skipVerification: Schema.optionalKey(Schema.Boolean),
  user: Schema.optionalKey(UserSchema),
  verificationIds: Schema.optionalKey(Schema.Array(Schema.String)),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({ description: 'Registration API request object.' })

export type RegistrationRequestSchema = Schema.Schema.Type<typeof RegistrationRequestSchema>

export const VerificationIdSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  oneTimeCode: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(IdentityTypeSchema),
  value: Schema.optionalKey(Schema.String),
})

export type VerificationIdSchema = Schema.Schema.Type<typeof VerificationIdSchema>

export const RegistrationResponseSchema = Schema.Struct({
  refreshToken: Schema.optionalKey(Schema.String),
  refreshTokenId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  registration: Schema.optionalKey(UserRegistrationSchema),
  registrationVerificationId: Schema.optionalKey(Schema.String),
  registrationVerificationOneTimeCode: Schema.optionalKey(Schema.String),
  token: Schema.optionalKey(Schema.String),
  tokenExpirationInstant: Schema.optionalKey(ZonedDateTimeSchema),
  user: Schema.optionalKey(UserSchema),
  verificationIds: Schema.optionalKey(Schema.Array(VerificationIdSchema)),
}).annotate({ description: 'Registration API request object.' })

export type RegistrationResponseSchema = Schema.Schema.Type<typeof RegistrationResponseSchema>

export const ReindexRequestSchema = Schema.Struct({
  index: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Reindex API request' })

export type ReindexRequestSchema = Schema.Schema.Type<typeof ReindexRequestSchema>

export const ReloadRequestSchema = Schema.Struct({
  names: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ description: '' })

export type ReloadRequestSchema = Schema.Schema.Type<typeof ReloadRequestSchema>

export const RequiredLambdaResultSchema = Schema.Struct({
  required: Schema.optionalKey(Schema.Boolean),
  sendSuspiciousLoginEvent: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description: "Represents the inbound lambda parameter 'result' for MFA Required lambdas.",
})

export type RequiredLambdaResultSchema = Schema.Schema.Type<typeof RequiredLambdaResultSchema>

export const RequiresCORSConfigurationSchema = Schema.Struct({}).annotate({
  description: 'Interface describing the need for CORS configuration.',
})

export type RequiresCORSConfigurationSchema = Schema.Schema.Type<
  typeof RequiresCORSConfigurationSchema
>

export const RetrieveUserCodeRequestSchema = Schema.Struct({
  client_id: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  user_code: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'The request object for retrieving a user code that is part of an in-progress Device Authorization Grant.',
})

export type RetrieveUserCodeRequestSchema = Schema.Schema.Type<typeof RetrieveUserCodeRequestSchema>

export const RetrieveUserCodeUsingAPIKeyRequestSchema = Schema.Struct({
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  user_code: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'The request object for retrieving a user code that is part of an in-progress Device Authorization Grant using an API key',
})

export type RetrieveUserCodeUsingAPIKeyRequestSchema = Schema.Schema.Type<
  typeof RetrieveUserCodeUsingAPIKeyRequestSchema
>

export const SAMLv2ApplicationConfigurationSchema = Schema.Struct({
  buttonImageURL: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  buttonText: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  createRegistration: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type SAMLv2ApplicationConfigurationSchema = Schema.Schema.Type<
  typeof SAMLv2ApplicationConfigurationSchema
>

export const SAMLv2IdPInitiatedApplicationConfigurationSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  createRegistration: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type SAMLv2IdPInitiatedApplicationConfigurationSchema = Schema.Schema.Type<
  typeof SAMLv2IdPInitiatedApplicationConfigurationSchema
>

export const SMSMessageTemplateSchema = Schema.Struct({
  defaultTemplate: Schema.optionalKey(Schema.String),
  localizedTemplates: Schema.optionalKey(LocalizedStringsSchema),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(MessageTypeSchema),
}).annotate({ description: '' })

export type SMSMessageTemplateSchema = Schema.Schema.Type<typeof SMSMessageTemplateSchema>

export const UserSearchCriteriaSchema = Schema.Struct({
  accurateTotal: Schema.optionalKey(Schema.Boolean),
  ids: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  nextResults: Schema.optionalKey(Schema.String),
  query: Schema.optionalKey(Schema.String),
  queryString: Schema.optionalKey(Schema.String),
  sortFields: Schema.optionalKey(Schema.Array(SortFieldSchema)),
}).annotate({
  description:
    'This class is the user query. It provides a build pattern as well as public fields for use on forms and in actions.',
})

export type UserSearchCriteriaSchema = Schema.Schema.Type<typeof UserSearchCriteriaSchema>

export const SearchRequestSchema = Schema.Struct({
  search: Schema.optionalKey(UserSearchCriteriaSchema),
  expand: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ description: 'Search API request.' })

export type SearchRequestSchema = Schema.Schema.Type<typeof SearchRequestSchema>

export const SearchResponseSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  nextResults: Schema.optionalKey(Schema.String),
  users: Schema.optionalKey(Schema.Array(UserSchema)),
  expandable: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ description: 'Search API response.' })

export type SearchResponseSchema = Schema.Schema.Type<typeof SearchResponseSchema>

export const SearchResultsSchema = Schema.Struct({
  nextResults: Schema.optionalKey(Schema.String),
  results: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  totalEqualToActual: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'Search results.' })

export type SearchResultsSchema = Schema.Schema.Type<typeof SearchResultsSchema>

export const SecretResponseSchema = Schema.Struct({
  secret: Schema.optionalKey(Schema.String),
  secretBase32Encoded: Schema.optionalKey(Schema.String),
}).annotate({ description: '' })

export type SecretResponseSchema = Schema.Schema.Type<typeof SecretResponseSchema>

export const SecureIdentitySchema = Schema.Struct({
  identities: Schema.optionalKey(Schema.Array(UserIdentitySchema)),
  breachedPasswordLastCheckedInstant: Schema.optionalKey(ZonedDateTimeSchema),
  breachedPasswordStatus: Schema.optionalKey(BreachedPasswordStatusSchema),
  connectorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  encryptionScheme: Schema.optionalKey(Schema.String),
  factor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  lastLoginInstant: Schema.optionalKey(ZonedDateTimeSchema),
  password: Schema.optionalKey(Schema.String),
  passwordChangeReason: Schema.optionalKey(ChangePasswordReasonSchema),
  passwordChangeRequired: Schema.optionalKey(Schema.Boolean),
  passwordLastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  salt: Schema.optionalKey(Schema.String),
  uniqueUsername: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
  usernameStatus: Schema.optionalKey(ContentStatusSchema),
  verified: Schema.optionalKey(Schema.Boolean),
  verifiedInstant: Schema.optionalKey(ZonedDateTimeSchema),
}).annotate({ description: '' })

export type SecureIdentitySchema = Schema.Schema.Type<typeof SecureIdentitySchema>

export const SendRequestSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  bccAddresses: Schema.optionalKey(Schema.Array(Schema.String)),
  ccAddresses: Schema.optionalKey(Schema.Array(Schema.String)),
  preferredLanguages: Schema.optionalKey(Schema.Array(LocaleSchema)),
  requestData: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  toAddresses: Schema.optionalKey(Schema.Array(EmailAddressSchema)),
  userIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
}).annotate({ description: '' })

export type SendRequestSchema = Schema.Schema.Type<typeof SendRequestSchema>

export const SendResponseSchema = Schema.Struct({
  anonymousResults: Schema.optionalKey(Schema.Record(Schema.String, EmailTemplateErrorsSchema)),
  results: Schema.optionalKey(Schema.Record(Schema.String, EmailTemplateErrorsSchema)),
}).annotate({ description: '' })

export type SendResponseSchema = Schema.Schema.Type<typeof SendResponseSchema>

export const SimpleThemeVariablesSchema = Schema.Struct({
  alertBackgroundColor: Schema.optionalKey(Schema.String),
  alertFontColor: Schema.optionalKey(Schema.String),
  backgroundImageURL: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  backgroundSize: Schema.optionalKey(Schema.String),
  borderRadius: Schema.optionalKey(Schema.String),
  deleteButtonColor: Schema.optionalKey(Schema.String),
  deleteButtonFocusColor: Schema.optionalKey(Schema.String),
  deleteButtonTextColor: Schema.optionalKey(Schema.String),
  deleteButtonTextFocusColor: Schema.optionalKey(Schema.String),
  errorFontColor: Schema.optionalKey(Schema.String),
  errorIconColor: Schema.optionalKey(Schema.String),
  favicons: Schema.optionalKey(Schema.Array(FaviconSchema)),
  fontColor: Schema.optionalKey(Schema.String),
  fontFamily: Schema.optionalKey(Schema.String),
  footerDisplay: Schema.optionalKey(Schema.Boolean),
  iconBackgroundColor: Schema.optionalKey(Schema.String),
  iconColor: Schema.optionalKey(Schema.String),
  infoIconColor: Schema.optionalKey(Schema.String),
  inputBackgroundColor: Schema.optionalKey(Schema.String),
  inputIconColor: Schema.optionalKey(Schema.String),
  inputTextColor: Schema.optionalKey(Schema.String),
  linkTextColor: Schema.optionalKey(Schema.String),
  linkTextFocusColor: Schema.optionalKey(Schema.String),
  logoImageSize: Schema.optionalKey(Schema.String),
  logoImageURL: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  monoFontColor: Schema.optionalKey(Schema.String),
  monoFontFamily: Schema.optionalKey(Schema.String),
  pageBackgroundColor: Schema.optionalKey(Schema.String),
  panelBackgroundColor: Schema.optionalKey(Schema.String),
  primaryButtonColor: Schema.optionalKey(Schema.String),
  primaryButtonFocusColor: Schema.optionalKey(Schema.String),
  primaryButtonTextColor: Schema.optionalKey(Schema.String),
  primaryButtonTextFocusColor: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Theme object for values used in the css variables for simple themes.' })

export type SimpleThemeVariablesSchema = Schema.Schema.Type<typeof SimpleThemeVariablesSchema>

export const StatusResponseSchema = Schema.Struct({}).annotate({
  description: 'The public Status API response',
})

export type StatusResponseSchema = Schema.Schema.Type<typeof StatusResponseSchema>

export const SubjectTokenInfoSchema = Schema.Struct({
  iss: Schema.optionalKey(Schema.String),
  jti: Schema.optionalKey(Schema.String),
  sub: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  validationStatus: Schema.optionalKey(SubjectTokenValidationStatusSchema),
}).annotate({
  description: 'Nested structure for subject token information in the webhook payload.',
})

export type SubjectTokenInfoSchema = Schema.Schema.Type<typeof SubjectTokenInfoSchema>

export const SupportsPostBindingsSchema = Schema.Struct({}).annotate({
  description:
    'Helper interface that indicates an identity provider can be federated to using the HTTP POST method.',
})

export type SupportsPostBindingsSchema = Schema.Schema.Type<typeof SupportsPostBindingsSchema>

export const TokenExchangeAuditLogConfigurationSchema = Schema.Struct({
  numberOfDaysToRetain: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({
  description:
    'The system configuration for token exchange audit log data.  <p>  Deleting these entries is mandatory, so this configuration intentionally has no enabled flag. Token exchange volume can be high enough  that retaining entries indefinitely would grow the database without bound. Longer retention is served by ingesting the token exchange  webhooks into external storage.',
})

export type TokenExchangeAuditLogConfigurationSchema = Schema.Schema.Type<
  typeof TokenExchangeAuditLogConfigurationSchema
>

export const SystemTrustedProxyConfigurationPolicySchema = Schema.Literals([
  'All',
  'OnlyConfigured',
]).annotate({ description: '' })

export type SystemTrustedProxyConfigurationPolicySchema = Schema.Schema.Type<
  typeof SystemTrustedProxyConfigurationPolicySchema
>

export const SystemTrustedProxyConfigurationSchema = Schema.Struct({
  trustPolicy: Schema.optionalKey(SystemTrustedProxyConfigurationPolicySchema),
  trusted: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ description: '' })

export type SystemTrustedProxyConfigurationSchema = Schema.Schema.Type<
  typeof SystemTrustedProxyConfigurationSchema
>

export const UIConfigurationSchema = Schema.Struct({
  headerColor: Schema.optionalKey(Schema.String),
  logoURL: Schema.optionalKey(Schema.String),
  menuFontColor: Schema.optionalKey(Schema.String),
})

export type UIConfigurationSchema = Schema.Schema.Type<typeof UIConfigurationSchema>

export const UsageDataConfigurationSchema = Schema.Struct({
  numberOfDaysToRetain: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'Config for Usage Data  Stats' })

export type UsageDataConfigurationSchema = Schema.Schema.Type<typeof UsageDataConfigurationSchema>

export const WebhookEventLogConfigurationSchema = Schema.Struct({
  delete: Schema.optionalKey(DeleteConfigurationSchema),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'The system configuration for Webhook Event Log data.' })

export type WebhookEventLogConfigurationSchema = Schema.Schema.Type<
  typeof WebhookEventLogConfigurationSchema
>

export const SystemConfigurationSchema = Schema.Struct({
  auditLogConfiguration: Schema.optionalKey(AuditLogConfigurationSchema),
  corsConfiguration: Schema.optionalKey(CORSConfigurationSchema),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  eventLogConfiguration: Schema.optionalKey(EventLogConfigurationSchema),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  loginRecordConfiguration: Schema.optionalKey(LoginRecordConfigurationSchema),
  reportTimezone: Schema.optionalKey(ZoneIdSchema),
  tokenExchangeAuditLogConfiguration: Schema.optionalKey(TokenExchangeAuditLogConfigurationSchema),
  trustedProxyConfiguration: Schema.optionalKey(SystemTrustedProxyConfigurationSchema),
  uiConfiguration: Schema.optionalKey(UIConfigurationSchema),
  usageDataConfiguration: Schema.optionalKey(UsageDataConfigurationSchema),
  webhookEventLogConfiguration: Schema.optionalKey(WebhookEventLogConfigurationSchema),
}).annotate({ description: '' })

export type SystemConfigurationSchema = Schema.Schema.Type<typeof SystemConfigurationSchema>

export const SystemConfigurationRequestSchema = Schema.Struct({
  systemConfiguration: Schema.optionalKey(SystemConfigurationSchema),
}).annotate({ description: 'Request for the system configuration API.' })

export type SystemConfigurationRequestSchema = Schema.Schema.Type<
  typeof SystemConfigurationRequestSchema
>

export const SystemConfigurationResponseSchema = Schema.Struct({
  systemConfiguration: Schema.optionalKey(SystemConfigurationSchema),
}).annotate({ description: 'Response for the system configuration API.' })

export type SystemConfigurationResponseSchema = Schema.Schema.Type<
  typeof SystemConfigurationResponseSchema
>

export const SystemLogsExportRequestSchema = Schema.Struct({
  includeArchived: Schema.optionalKey(Schema.Boolean),
  lastNBytes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  dateTimeSecondsFormat: Schema.optionalKey(Schema.String),
  zoneId: Schema.optionalKey(ZoneIdSchema),
}).annotate({ description: '' })

export type SystemLogsExportRequestSchema = Schema.Schema.Type<typeof SystemLogsExportRequestSchema>

export const TemplatesSchema = Schema.Struct({
  accountEdit: Schema.optionalKey(Schema.String),
  accountIndex: Schema.optionalKey(Schema.String),
  accountTwoFactorDisable: Schema.optionalKey(Schema.String),
  accountTwoFactorEdit: Schema.optionalKey(Schema.String),
  accountTwoFactorEnable: Schema.optionalKey(Schema.String),
  accountTwoFactorIndex: Schema.optionalKey(Schema.String),
  accountWebAuthnAdd: Schema.optionalKey(Schema.String),
  accountWebAuthnDelete: Schema.optionalKey(Schema.String),
  accountWebAuthnIndex: Schema.optionalKey(Schema.String),
  confirmationRequired: Schema.optionalKey(Schema.String),
  emailComplete: Schema.optionalKey(Schema.String),
  emailSent: Schema.optionalKey(Schema.String),
  emailVerificationRequired: Schema.optionalKey(Schema.String),
  emailVerify: Schema.optionalKey(Schema.String),
  helpers: Schema.optionalKey(Schema.String),
  index: Schema.optionalKey(Schema.String),
  oauth2Authorize: Schema.optionalKey(Schema.String),
  oauth2AuthorizedNotRegistered: Schema.optionalKey(Schema.String),
  oauth2ChildRegistrationNotAllowed: Schema.optionalKey(Schema.String),
  oauth2ChildRegistrationNotAllowedComplete: Schema.optionalKey(Schema.String),
  oauth2CompleteRegistration: Schema.optionalKey(Schema.String),
  oauth2Consent: Schema.optionalKey(Schema.String),
  oauth2Device: Schema.optionalKey(Schema.String),
  oauth2DeviceComplete: Schema.optionalKey(Schema.String),
  oauth2Error: Schema.optionalKey(Schema.String),
  oauth2Logout: Schema.optionalKey(Schema.String),
  oauth2Passwordless: Schema.optionalKey(Schema.String),
  oauth2Register: Schema.optionalKey(Schema.String),
  oauth2StartIdPLink: Schema.optionalKey(Schema.String),
  oauth2TwoFactor: Schema.optionalKey(Schema.String),
  oauth2TwoFactorEnable: Schema.optionalKey(Schema.String),
  oauth2TwoFactorEnableComplete: Schema.optionalKey(Schema.String),
  oauth2TwoFactorMethods: Schema.optionalKey(Schema.String),
  oauth2Wait: Schema.optionalKey(Schema.String),
  oauth2WebAuthn: Schema.optionalKey(Schema.String),
  oauth2WebAuthnReauth: Schema.optionalKey(Schema.String),
  oauth2WebAuthnReauthEnable: Schema.optionalKey(Schema.String),
  passwordChange: Schema.optionalKey(Schema.String),
  passwordComplete: Schema.optionalKey(Schema.String),
  passwordForgot: Schema.optionalKey(Schema.String),
  passwordSent: Schema.optionalKey(Schema.String),
  phoneComplete: Schema.optionalKey(Schema.String),
  phoneSent: Schema.optionalKey(Schema.String),
  phoneVerificationRequired: Schema.optionalKey(Schema.String),
  phoneVerify: Schema.optionalKey(Schema.String),
  registrationComplete: Schema.optionalKey(Schema.String),
  registrationSent: Schema.optionalKey(Schema.String),
  registrationVerificationRequired: Schema.optionalKey(Schema.String),
  registrationVerify: Schema.optionalKey(Schema.String),
  samlv2Logout: Schema.optionalKey(Schema.String),
  unauthorized: Schema.optionalKey(Schema.String),
  emailSend: Schema.optionalKey(Schema.String),
  registrationSend: Schema.optionalKey(Schema.String),
})

export type TemplatesSchema = Schema.Schema.Type<typeof TemplatesSchema>

export const TenantAccessControlConfigurationSchema = Schema.Struct({
  uiIPAccessControlListId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: '' })

export type TenantAccessControlConfigurationSchema = Schema.Schema.Type<
  typeof TenantAccessControlConfigurationSchema
>

export const TenantCaptchaConfigurationSchema = Schema.Struct({
  captchaMethod: Schema.optionalKey(CaptchaMethodSchema),
  secretKey: Schema.optionalKey(Schema.String),
  siteKey: Schema.optionalKey(Schema.String),
  threshold: Schema.optionalKey(Schema.Number),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type TenantCaptchaConfigurationSchema = Schema.Schema.Type<
  typeof TenantCaptchaConfigurationSchema
>

export const TenantFormConfigurationSchema = Schema.Struct({
  adminUserFormId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: '' })

export type TenantFormConfigurationSchema = Schema.Schema.Type<typeof TenantFormConfigurationSchema>

export const TenantLambdaConfigurationSchema = Schema.Struct({
  loginValidationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  multiFactorRequirementId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  scimEnterpriseUserRequestConverterId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  scimEnterpriseUserResponseConverterId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  scimGroupRequestConverterId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  scimGroupResponseConverterId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  scimUserRequestConverterId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  scimUserResponseConverterId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: '' })

export type TenantLambdaConfigurationSchema = Schema.Schema.Type<
  typeof TenantLambdaConfigurationSchema
>

export const TenantLoginConfigurationSchema = Schema.Struct({
  requireAuthentication: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type TenantLoginConfigurationSchema = Schema.Schema.Type<
  typeof TenantLoginConfigurationSchema
>

export const TenantMultiFactorConfigurationSchema = Schema.Struct({
  authenticator: Schema.optionalKey(MultiFactorAuthenticatorMethodSchema),
  debug: Schema.optionalKey(Schema.Boolean),
  email: Schema.optionalKey(MultiFactorEmailMethodSchema),
  loginPolicy: Schema.optionalKey(MultiFactorLoginPolicySchema),
  sms: Schema.optionalKey(MultiFactorSMSMethodSchema),
  voice: Schema.optionalKey(MultiFactorVoiceMethodSchema),
}).annotate({ description: '' })

export type TenantMultiFactorConfigurationSchema = Schema.Schema.Type<
  typeof TenantMultiFactorConfigurationSchema
>

export const TenantOAuth2ConfigurationSchema = Schema.Struct({
  clientCredentialsAccessTokenPopulateLambdaId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()),
  ),
})

export type TenantOAuth2ConfigurationSchema = Schema.Schema.Type<
  typeof TenantOAuth2ConfigurationSchema
>

export const TenantPhoneConfigurationSchema = Schema.Struct({
  adminTwoFactorMethodRemoveTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  forgotPasswordTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  identityUpdateTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  implicitPhoneVerificationAllowed: Schema.optionalKey(Schema.Boolean),
  loginIdInUseOnCreateTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  loginIdInUseOnUpdateTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  loginNewDeviceTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  loginSuspiciousTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  messengerId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  passwordResetSuccessTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  passwordUpdateTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  passwordlessTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  setPasswordTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  twoFactorMethodAddTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  twoFactorMethodRemoveTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  unverified: Schema.optionalKey(PhoneUnverifiedOptionsSchema),
  verificationCompleteTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  verificationStrategy: Schema.optionalKey(VerificationStrategySchema),
  verificationTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  verifyPhoneNumber: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description: 'Hold tenant phone configuration for passwordless and verification cases.',
})

export type TenantPhoneConfigurationSchema = Schema.Schema.Type<
  typeof TenantPhoneConfigurationSchema
>

export const TenantRateLimitConfigurationSchema = Schema.Struct({
  cimdClientRegistration: Schema.optionalKey(RateLimitedRequestConfigurationSchema),
  failedLogin: Schema.optionalKey(RateLimitedRequestConfigurationSchema),
  forgotPassword: Schema.optionalKey(RateLimitedRequestConfigurationSchema),
  sendEmailVerification: Schema.optionalKey(RateLimitedRequestConfigurationSchema),
  sendPasswordless: Schema.optionalKey(RateLimitedRequestConfigurationSchema),
  sendPasswordlessPhone: Schema.optionalKey(RateLimitedRequestConfigurationSchema),
  sendPhoneVerification: Schema.optionalKey(RateLimitedRequestConfigurationSchema),
  sendRegistrationVerification: Schema.optionalKey(RateLimitedRequestConfigurationSchema),
  sendTwoFactor: Schema.optionalKey(RateLimitedRequestConfigurationSchema),
}).annotate({ description: '' })

export type TenantRateLimitConfigurationSchema = Schema.Schema.Type<
  typeof TenantRateLimitConfigurationSchema
>

export const TenantRegistrationConfigurationSchema = Schema.Struct({
  blockedDomains: Schema.optionalKey(Schema.Array(Schema.Unknown).check(Schema.isUnique())),
}).annotate({ description: '' })

export type TenantRegistrationConfigurationSchema = Schema.Schema.Type<
  typeof TenantRegistrationConfigurationSchema
>

export const TenantSCIMServerConfigurationSchema = Schema.Struct({
  clientEntityTypeId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  schemas: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  serverEntityTypeId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type TenantSCIMServerConfigurationSchema = Schema.Schema.Type<
  typeof TenantSCIMServerConfigurationSchema
>

export const TenantSSOConfigurationSchema = Schema.Struct({
  allowAccessTokenBootstrap: Schema.optionalKey(Schema.Boolean),
  deviceTrustTimeToLiveInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: '' })

export type TenantSSOConfigurationSchema = Schema.Schema.Type<typeof TenantSSOConfigurationSchema>

export const TenantTokenExchangeConfigurationSchema = Schema.Struct({
  allowedIssuers: Schema.optionalKey(Schema.Array(Schema.String)),
  debug: Schema.optionalKey(Schema.Boolean),
  maxClaimDepth: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  policyEngine: Schema.optionalKey(TokenExchangePolicyEngineSchema),
  policyEngineLambdaId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  populateLambdaId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'Tenant level configuration for RFC 8693 token exchange.' })

export type TenantTokenExchangeConfigurationSchema = Schema.Schema.Type<
  typeof TenantTokenExchangeConfigurationSchema
>

export const TenantUserDeletePolicySchema = Schema.Struct({
  unverified: Schema.optionalKey(TimeBasedDeletePolicySchema),
}).annotate({ description: 'A Tenant-level policy for deleting Users.' })

export type TenantUserDeletePolicySchema = Schema.Schema.Type<typeof TenantUserDeletePolicySchema>

export const UniqueUsernameStrategySchema = Schema.Literals(['Always', 'OnCollision'])

export type UniqueUsernameStrategySchema = Schema.Schema.Type<typeof UniqueUsernameStrategySchema>

export const UniqueUsernameConfigurationSchema = Schema.Struct({
  numberOfDigits: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  separator: Schema.optionalKey(Schema.String),
  strategy: Schema.optionalKey(UniqueUsernameStrategySchema),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type UniqueUsernameConfigurationSchema = Schema.Schema.Type<
  typeof UniqueUsernameConfigurationSchema
>

export const TenantUsernameConfigurationSchema = Schema.Struct({
  unique: Schema.optionalKey(UniqueUsernameConfigurationSchema),
}).annotate({ description: '' })

export type TenantUsernameConfigurationSchema = Schema.Schema.Type<
  typeof TenantUsernameConfigurationSchema
>

export const TenantWebAuthnWorkflowConfigurationSchema = Schema.Struct({
  authenticatorAttachmentPreference: Schema.optionalKey(AuthenticatorAttachmentPreferenceSchema),
  userVerificationRequirement: Schema.optionalKey(UserVerificationRequirementSchema),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type TenantWebAuthnWorkflowConfigurationSchema = Schema.Schema.Type<
  typeof TenantWebAuthnWorkflowConfigurationSchema
>

export const TenantWebAuthnConfigurationSchema = Schema.Struct({
  bootstrapWorkflow: Schema.optionalKey(TenantWebAuthnWorkflowConfigurationSchema),
  debug: Schema.optionalKey(Schema.Boolean),
  reauthenticationWorkflow: Schema.optionalKey(TenantWebAuthnWorkflowConfigurationSchema),
  relyingPartyId: Schema.optionalKey(Schema.String),
  relyingPartyName: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'Tenant-level configuration for WebAuthn' })

export type TenantWebAuthnConfigurationSchema = Schema.Schema.Type<
  typeof TenantWebAuthnConfigurationSchema
>

export const TenantSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  accessControlConfiguration: Schema.optionalKey(TenantAccessControlConfigurationSchema),
  baseURL: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  captchaConfiguration: Schema.optionalKey(TenantCaptchaConfigurationSchema),
  clientRiskConfiguration: Schema.optionalKey(ClientRiskConfigurationSchema),
  configured: Schema.optionalKey(Schema.Boolean),
  connectorPolicies: Schema.optionalKey(Schema.Array(ConnectorPolicySchema)),
  emailConfiguration: Schema.optionalKey(EmailConfigurationSchema),
  eventConfiguration: Schema.optionalKey(EventConfigurationSchema),
  externalIdentifierConfiguration: Schema.optionalKey(ExternalIdentifierConfigurationSchema),
  failedAuthenticationConfiguration: Schema.optionalKey(FailedAuthenticationConfigurationSchema),
  familyConfiguration: Schema.optionalKey(FamilyConfigurationSchema),
  formConfiguration: Schema.optionalKey(TenantFormConfigurationSchema),
  httpSessionMaxInactiveInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  issuer: Schema.optionalKey(Schema.String),
  jwtConfiguration: Schema.optionalKey(JWTConfigurationSchema),
  lambdaConfiguration: Schema.optionalKey(TenantLambdaConfigurationSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  loginConfiguration: Schema.optionalKey(TenantLoginConfigurationSchema),
  logoutURL: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  maximumPasswordAge: Schema.optionalKey(MaximumPasswordAgeSchema),
  minimumPasswordAge: Schema.optionalKey(MinimumPasswordAgeSchema),
  multiFactorConfiguration: Schema.optionalKey(TenantMultiFactorConfigurationSchema),
  name: Schema.optionalKey(Schema.String),
  oauthConfiguration: Schema.optionalKey(TenantOAuth2ConfigurationSchema),
  passwordEncryptionConfiguration: Schema.optionalKey(PasswordEncryptionConfigurationSchema),
  passwordValidationRules: Schema.optionalKey(PasswordValidationRulesSchema),
  phoneConfiguration: Schema.optionalKey(TenantPhoneConfigurationSchema),
  rateLimitConfiguration: Schema.optionalKey(TenantRateLimitConfigurationSchema),
  registrationConfiguration: Schema.optionalKey(TenantRegistrationConfigurationSchema),
  scimServerConfiguration: Schema.optionalKey(TenantSCIMServerConfigurationSchema),
  ssoConfiguration: Schema.optionalKey(TenantSSOConfigurationSchema),
  state: Schema.optionalKey(ObjectStateSchema),
  themeId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  tokenExchangeConfiguration: Schema.optionalKey(TenantTokenExchangeConfigurationSchema),
  userDeletePolicy: Schema.optionalKey(TenantUserDeletePolicySchema),
  usernameConfiguration: Schema.optionalKey(TenantUsernameConfigurationSchema),
  webAuthnConfiguration: Schema.optionalKey(TenantWebAuthnConfigurationSchema),
}).annotate({ description: '' })

export type TenantSchema = Schema.Schema.Type<typeof TenantSchema>

export const TenantDeleteRequestSchema = Schema.Struct({
  async: Schema.optionalKey(Schema.Boolean),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({
  description:
    'Request for the Tenant API to delete a tenant rather than using the URL parameters.',
})

export type TenantDeleteRequestSchema = Schema.Schema.Type<typeof TenantDeleteRequestSchema>

export const TenantManagerApplicationConfigurationSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: 'Tenant Manager application configuration.' })

export type TenantManagerApplicationConfigurationSchema = Schema.Schema.Type<
  typeof TenantManagerApplicationConfigurationSchema
>

export const TenantManagerIdentityProviderTypeConfigurationSchema = Schema.Struct({
  defaultAttributeMappings: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  linkingStrategy: Schema.optionalKey(IdentityProviderLinkingStrategySchema),
  type: Schema.optionalKey(IdentityProviderTypeSchema),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description: 'Configuration object for identity provider types allowed in Tenant Manager',
})

export type TenantManagerIdentityProviderTypeConfigurationSchema = Schema.Schema.Type<
  typeof TenantManagerIdentityProviderTypeConfigurationSchema
>

export const TenantManagerConfigurationSchema = Schema.Struct({
  applicationConfigurations: Schema.optionalKey(
    Schema.Array(TenantManagerApplicationConfigurationSchema),
  ),
  attributeFormId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  brandName: Schema.optionalKey(Schema.String),
  identityProviderTypeConfigurations: Schema.optionalKey(
    Schema.Record(Schema.String, TenantManagerIdentityProviderTypeConfigurationSchema),
  ),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
}).annotate({ description: 'Configuration object for the Tenant Manager.' })

export type TenantManagerConfigurationSchema = Schema.Schema.Type<
  typeof TenantManagerConfigurationSchema
>

export const TenantManagerConfigurationRequestSchema = Schema.Struct({
  tenantManagerConfiguration: Schema.optionalKey(TenantManagerConfigurationSchema),
}).annotate({ description: 'The Tenant Manager configuration request object' })

export type TenantManagerConfigurationRequestSchema = Schema.Schema.Type<
  typeof TenantManagerConfigurationRequestSchema
>

export const TenantManagerConfigurationResponseSchema = Schema.Struct({
  tenantManagerConfiguration: Schema.optionalKey(TenantManagerConfigurationSchema),
}).annotate({ description: 'The Tenant Manager configuration response object' })

export type TenantManagerConfigurationResponseSchema = Schema.Schema.Type<
  typeof TenantManagerConfigurationResponseSchema
>

export const TenantManagerIdentityProviderTypeConfigurationRequestSchema = Schema.Struct({
  typeConfiguration: Schema.optionalKey(TenantManagerIdentityProviderTypeConfigurationSchema),
}).annotate({ description: 'The Tenant Manager IdP type configuration request object' })

export type TenantManagerIdentityProviderTypeConfigurationRequestSchema = Schema.Schema.Type<
  typeof TenantManagerIdentityProviderTypeConfigurationRequestSchema
>

export const TenantManagerIdentityProviderTypeConfigurationResponseSchema = Schema.Struct({
  typeConfiguration: Schema.optionalKey(TenantManagerIdentityProviderTypeConfigurationSchema),
}).annotate({ description: 'The Tenant Manager IdP type configuration response object' })

export type TenantManagerIdentityProviderTypeConfigurationResponseSchema = Schema.Schema.Type<
  typeof TenantManagerIdentityProviderTypeConfigurationResponseSchema
>

export const TenantRequestSchema = Schema.Struct({
  sourceTenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  tenant: Schema.optionalKey(TenantSchema),
  webhookIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({ description: '' })

export type TenantRequestSchema = Schema.Schema.Type<typeof TenantRequestSchema>

export const TenantResponseSchema = Schema.Struct({
  tenant: Schema.optionalKey(TenantSchema),
  tenants: Schema.optionalKey(Schema.Array(TenantSchema)),
}).annotate({ description: '' })

export type TenantResponseSchema = Schema.Schema.Type<typeof TenantResponseSchema>

export const TenantSearchCriteriaSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  orderBy: Schema.optionalKey(Schema.String),
  startRow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: 'Search criteria for Tenants' })

export type TenantSearchCriteriaSchema = Schema.Schema.Type<typeof TenantSearchCriteriaSchema>

export const TenantSearchRequestSchema = Schema.Struct({
  search: Schema.optionalKey(TenantSearchCriteriaSchema),
}).annotate({ description: 'Search request for Tenants' })

export type TenantSearchRequestSchema = Schema.Schema.Type<typeof TenantSearchRequestSchema>

export const TenantSearchResponseSchema = Schema.Struct({
  tenants: Schema.optionalKey(Schema.Array(TenantSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'Tenant search response' })

export type TenantSearchResponseSchema = Schema.Schema.Type<typeof TenantSearchResponseSchema>

export const TenantUnverifiedConfigurationSchema = Schema.Struct({
  email: Schema.optionalKey(UnverifiedBehaviorSchema),
  whenGated: Schema.optionalKey(RegistrationUnverifiedOptionsSchema),
}).annotate({ description: '' })

export type TenantUnverifiedConfigurationSchema = Schema.Schema.Type<
  typeof TenantUnverifiedConfigurationSchema
>

export const TenantableSchema = Schema.Struct({}).annotate({ description: '' })

export type TenantableSchema = Schema.Schema.Type<typeof TenantableSchema>

export const TestEventSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  createInstant: Schema.optionalKey(ZonedDateTimeSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  info: Schema.optionalKey(EventInfoSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(EventTypeSchema),
}).annotate({ description: '' })

export type TestEventSchema = Schema.Schema.Type<typeof TestEventSchema>

export const ThemeTypeSchema = Schema.Literals(['advanced', 'simple'])

export type ThemeTypeSchema = Schema.Schema.Type<typeof ThemeTypeSchema>

export const ThemeSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  defaultMessages: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  localizedMessages: Schema.optionalKey(LocalizedStringsSchema),
  name: Schema.optionalKey(Schema.String),
  stylesheet: Schema.optionalKey(Schema.String),
  templates: Schema.optionalKey(TemplatesSchema),
  type: Schema.optionalKey(ThemeTypeSchema),
  variables: Schema.optionalKey(SimpleThemeVariablesSchema),
}).annotate({ description: '' })

export type ThemeSchema = Schema.Schema.Type<typeof ThemeSchema>

export const ThemeRequestSchema = Schema.Struct({
  sourceThemeId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  theme: Schema.optionalKey(ThemeSchema),
}).annotate({ description: 'Theme API request object.' })

export type ThemeRequestSchema = Schema.Schema.Type<typeof ThemeRequestSchema>

export const ThemeResponseSchema = Schema.Struct({
  theme: Schema.optionalKey(ThemeSchema),
  themes: Schema.optionalKey(Schema.Array(ThemeSchema)),
}).annotate({ description: 'Theme API response object.' })

export type ThemeResponseSchema = Schema.Schema.Type<typeof ThemeResponseSchema>

export const ThemeSearchCriteriaSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(ThemeTypeSchema),
  numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  orderBy: Schema.optionalKey(Schema.String),
  startRow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: 'Search criteria for themes' })

export type ThemeSearchCriteriaSchema = Schema.Schema.Type<typeof ThemeSearchCriteriaSchema>

export const ThemeSearchRequestSchema = Schema.Struct({
  search: Schema.optionalKey(ThemeSearchCriteriaSchema),
}).annotate({ description: 'Search request for Themes.' })

export type ThemeSearchRequestSchema = Schema.Schema.Type<typeof ThemeSearchRequestSchema>

export const ThemeSearchResponseSchema = Schema.Struct({
  themes: Schema.optionalKey(Schema.Array(ThemeSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'Search response for Themes' })

export type ThemeSearchResponseSchema = Schema.Schema.Type<typeof ThemeSearchResponseSchema>

export const TokenExchangeOutcomeSchema = Schema.Literals([
  'CLIENT_AUTHENTICATION_FAILED',
  'CLIENT_DISALLOWED',
  'CLIENT_REQUEST_FAILURE',
  'DEPTH_EXCEEDED',
  'POLICY_DENIED',
  'POLICY_LAMBDA_ERROR',
  'POPULATE_LAMBDA_ERROR',
  'SUBJECT_TOKEN_INVALID',
  'SUCCESS',
  'TENANT_DISALLOWED',
  'WEBHOOK_FAILURE',
]).annotate({
  description:
    'The terminal outcome of a token exchange attempt. Every failure stage gets a distinct value so a denial can be attributed to the stage  that rejected it.',
})

export type TokenExchangeOutcomeSchema = Schema.Schema.Type<typeof TokenExchangeOutcomeSchema>

export const TokenExchangeAuditLogSchema = Schema.Struct({
  actChain: Schema.optionalKey(Schema.String),
  delegationSemantics: Schema.optionalKey(TokenExchangeDelegationSemanticsSchema),
  eventId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  exchangerClientId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  grantedAudience: Schema.optionalKey(Schema.String),
  grantedScope: Schema.optionalKey(Schema.String),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  intent: Schema.optionalKey(Schema.String),
  issuedTokenJti: Schema.optionalKey(Schema.String),
  outcome: Schema.optionalKey(TokenExchangeOutcomeSchema),
  policyDecision: Schema.optionalKey(TokenExchangePolicyDecisionSchema),
  policyDecisionDurationMs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  policyEngine: Schema.optionalKey(TokenExchangePolicyEngineSchema),
  requestedAudience: Schema.optionalKey(Schema.String),
  subjectTokenIss: Schema.optionalKey(Schema.String),
  subjectTokenJti: Schema.optionalKey(Schema.String),
  subjectTokenSub: Schema.optionalKey(Schema.String),
  subjectTokenType: Schema.optionalKey(Schema.String),
  subjectTokenValidationStatus: Schema.optionalKey(SubjectTokenValidationStatusSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({
  description:
    'An audit record for a single token exchange attempt. Exactly one of these is written for every attempt, whether it succeeded or failed,  so this is the authoritative record of who exchanged what for what.',
})

export type TokenExchangeAuditLogSchema = Schema.Schema.Type<typeof TokenExchangeAuditLogSchema>

export const TokenExchangeAuditLogChainResponseSchema = Schema.Struct({
  tokenExchangeAuditLogs: Schema.optionalKey(Schema.Array(TokenExchangeAuditLogSchema)),
}).annotate({ description: 'Token exchange audit log chain response.' })

export type TokenExchangeAuditLogChainResponseSchema = Schema.Schema.Type<
  typeof TokenExchangeAuditLogChainResponseSchema
>

export const TokenExchangeAuditLogSearchCriteriaSchema = Schema.Struct({
  end: Schema.optionalKey(ZonedDateTimeSchema),
  exchangerClientId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  outcome: Schema.optionalKey(TokenExchangeOutcomeSchema),
  start: Schema.optionalKey(ZonedDateTimeSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  orderBy: Schema.optionalKey(Schema.String),
  startRow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({
  description:
    'Search criteria for the token exchange audit log. Filterable on exactly {@code tenantId}, {@code exchangerClientId}, {@code outcome},  and an exchange instant range — no other fields, per the ARC decision to limit the index count on this table.',
})

export type TokenExchangeAuditLogSearchCriteriaSchema = Schema.Schema.Type<
  typeof TokenExchangeAuditLogSearchCriteriaSchema
>

export const TokenExchangeAuditLogSearchRequestSchema = Schema.Struct({
  search: Schema.optionalKey(TokenExchangeAuditLogSearchCriteriaSchema),
}).annotate({ description: 'Token exchange audit log search request.' })

export type TokenExchangeAuditLogSearchRequestSchema = Schema.Schema.Type<
  typeof TokenExchangeAuditLogSearchRequestSchema
>

export const TokenExchangeAuditLogSearchResponseSchema = Schema.Struct({
  tokenExchangeAuditLogs: Schema.optionalKey(Schema.Array(TokenExchangeAuditLogSchema)),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'Token exchange audit log search response.' })

export type TokenExchangeAuditLogSearchResponseSchema = Schema.Schema.Type<
  typeof TokenExchangeAuditLogSearchResponseSchema
>

export const TokenExchangeCompleteEventSchema = Schema.Struct({
  actChain: Schema.optionalKey(Schema.Struct({})),
  exchangerClientId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  intent: Schema.optionalKey(Schema.String),
  issuedToken: Schema.optionalKey(IssuedTokenInfoSchema),
  outcome: Schema.optionalKey(TokenExchangeOutcomeSchema),
  policy: Schema.optionalKey(PolicyInfoSchema),
  requestedAudience: Schema.optionalKey(Schema.Array(Schema.String)),
  subjectToken: Schema.optionalKey(SubjectTokenInfoSchema),
}).annotate({
  description:
    'Models the Token Exchange Complete event. This is a non-transactional variant of the token.exchange event.  Delivery failure does not block or fail the token exchange request.',
})

export type TokenExchangeCompleteEventSchema = Schema.Schema.Type<
  typeof TokenExchangeCompleteEventSchema
>

export const TokenExchangeEventSchema = Schema.Struct({
  actChain: Schema.optionalKey(Schema.Struct({})),
  exchangerClientId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  intent: Schema.optionalKey(Schema.String),
  issuedToken: Schema.optionalKey(IssuedTokenInfoSchema),
  outcome: Schema.optionalKey(TokenExchangeOutcomeSchema),
  policy: Schema.optionalKey(PolicyInfoSchema),
  requestedAudience: Schema.optionalKey(Schema.Array(Schema.String)),
  subjectToken: Schema.optionalKey(SubjectTokenInfoSchema),
  createInstant: Schema.optionalKey(ZonedDateTimeSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  info: Schema.optionalKey(EventInfoSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(EventTypeSchema),
}).annotate({
  description:
    'Models the Token Exchange event. This event fires for every token exchange attempt (success and failure).',
})

export type TokenExchangeEventSchema = Schema.Schema.Type<typeof TokenExchangeEventSchema>

export const TotalsSchema = Schema.Struct({
  logins: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  registrations: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  totalRegistrations: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type TotalsSchema = Schema.Schema.Type<typeof TotalsSchema>

export const TotalsReportResponseSchema = Schema.Struct({
  applicationTotals: Schema.optionalKey(Schema.Record(Schema.String, TotalsSchema)),
  globalRegistrations: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  totalGlobalRegistrations: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({
  description:
    'The response from the total report. This report stores the total numbers for each application.',
})

export type TotalsReportResponseSchema = Schema.Schema.Type<typeof TotalsReportResponseSchema>

export const TwilioMessengerConfigurationSchema = Schema.Struct({
  accountSID: Schema.optionalKey(Schema.String),
  authToken: Schema.optionalKey(Schema.String),
  fromPhoneNumber: Schema.optionalKey(Schema.String),
  messagingServiceSid: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  debug: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  messageTypes: Schema.optionalKey(Schema.Array(Schema.Unknown).check(Schema.isUnique())),
  name: Schema.optionalKey(Schema.String),
  transport: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(MessengerTypeSchema),
}).annotate({ description: '' })

export type TwilioMessengerConfigurationSchema = Schema.Schema.Type<
  typeof TwilioMessengerConfigurationSchema
>

export const TwoFactorDisableRequestSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  code: Schema.optionalKey(Schema.String),
  methodId: Schema.optionalKey(Schema.String),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({ description: '' })

export type TwoFactorDisableRequestSchema = Schema.Schema.Type<typeof TwoFactorDisableRequestSchema>

export const TwoFactorEnableDisableSendRequestSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  method: Schema.optionalKey(Schema.String),
  methodId: Schema.optionalKey(Schema.String),
  mobilePhone: Schema.optionalKey(Schema.String),
}).annotate({ description: '' })

export type TwoFactorEnableDisableSendRequestSchema = Schema.Schema.Type<
  typeof TwoFactorEnableDisableSendRequestSchema
>

export const TwoFactorLoginRequestSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  trustComputer: Schema.optionalKey(Schema.Boolean),
  twoFactorId: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  botDetectionScore: Schema.optionalKey(Schema.Number),
  ipAddress: Schema.optionalKey(Schema.String),
  metaData: Schema.optionalKey(MetaDataSchema),
  newDevice: Schema.optionalKey(Schema.Boolean),
  noJWT: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: '' })

export type TwoFactorLoginRequestSchema = Schema.Schema.Type<typeof TwoFactorLoginRequestSchema>

export const TwoFactorRecoveryCodeResponseSchema = Schema.Struct({
  recoveryCodes: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ description: '' })

export type TwoFactorRecoveryCodeResponseSchema = Schema.Schema.Type<
  typeof TwoFactorRecoveryCodeResponseSchema
>

export const TwoFactorRequestSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  authenticatorId: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  method: Schema.optionalKey(Schema.String),
  mobilePhone: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  secret: Schema.optionalKey(Schema.String),
  secretBase32Encoded: Schema.optionalKey(Schema.String),
  twoFactorId: Schema.optionalKey(Schema.String),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({ description: '' })

export type TwoFactorRequestSchema = Schema.Schema.Type<typeof TwoFactorRequestSchema>

export const TwoFactorResponseSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  recoveryCodes: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ description: '' })

export type TwoFactorResponseSchema = Schema.Schema.Type<typeof TwoFactorResponseSchema>

export const TwoFactorSendRequestSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  email: Schema.optionalKey(Schema.String),
  messageType: Schema.optionalKey(MessageTypeSchema),
  method: Schema.optionalKey(Schema.String),
  methodId: Schema.optionalKey(Schema.String),
  mobilePhone: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: '' })

export type TwoFactorSendRequestSchema = Schema.Schema.Type<typeof TwoFactorSendRequestSchema>

export const TwoFactorStartRequestSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  code: Schema.optionalKey(Schema.String),
  loginId: Schema.optionalKey(Schema.String),
  loginIdTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  state: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  trustChallenge: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: '' })

export type TwoFactorStartRequestSchema = Schema.Schema.Type<typeof TwoFactorStartRequestSchema>

export const TwoFactorStartResponseSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  methods: Schema.optionalKey(Schema.Array(TwoFactorMethodSchema)),
  twoFactorId: Schema.optionalKey(Schema.String),
}).annotate({ description: '' })

export type TwoFactorStartResponseSchema = Schema.Schema.Type<typeof TwoFactorStartResponseSchema>

export const TwoFactorStatusRequestSchema = Schema.Struct({
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  accessToken: Schema.optionalKey(Schema.String),
  action: Schema.optionalKey(MultiFactorActionSchema),
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  twoFactorTrustId: Schema.optionalKey(Schema.String),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({
  description:
    'Check the status of two-factor authentication for a user, with more options than on a GET request.',
})

export type TwoFactorStatusRequestSchema = Schema.Schema.Type<typeof TwoFactorStatusRequestSchema>

export const TwoFactorTrustSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  expiration: Schema.optionalKey(ZonedDateTimeSchema),
  startInstant: Schema.optionalKey(ZonedDateTimeSchema),
})

export type TwoFactorTrustSchema = Schema.Schema.Type<typeof TwoFactorTrustSchema>

export const TwoFactorStatusResponseSchema = Schema.Struct({
  trusts: Schema.optionalKey(Schema.Array(TwoFactorTrustSchema)),
  twoFactorTrustId: Schema.optionalKey(Schema.String),
}).annotate({ description: '' })

export type TwoFactorStatusResponseSchema = Schema.Schema.Type<typeof TwoFactorStatusResponseSchema>

export const TwoFactorUpdateRequestSchema = Schema.Struct({
  methodId: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({ description: 'Request to update an existing two-factor method for a user.' })

export type TwoFactorUpdateRequestSchema = Schema.Schema.Type<typeof TwoFactorUpdateRequestSchema>

export const UserActionOptionSchema = Schema.Struct({
  localizedNames: Schema.optionalKey(LocalizedStringsSchema),
  name: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Models content user action options.' })

export type UserActionOptionSchema = Schema.Schema.Type<typeof UserActionOptionSchema>

export const UserActionSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  cancelEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  endEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  includeEmailInEventJSON: Schema.optionalKey(Schema.Boolean),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  localizedNames: Schema.optionalKey(LocalizedStringsSchema),
  modifyEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
  options: Schema.optionalKey(Schema.Array(UserActionOptionSchema)),
  preventLogin: Schema.optionalKey(Schema.Boolean),
  sendEndEvent: Schema.optionalKey(Schema.Boolean),
  startEmailTemplateId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  temporal: Schema.optionalKey(Schema.Boolean),
  transactionType: Schema.optionalKey(TransactionTypeSchema),
  userEmailingEnabled: Schema.optionalKey(Schema.Boolean),
  userNotificationsEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description: 'An action that can be executed on a user (discipline or reward potentially).',
})

export type UserActionSchema = Schema.Schema.Type<typeof UserActionSchema>

export const UserActionPhaseSchema = Schema.Literals(['start', 'modify', 'cancel', 'end']).annotate(
  { description: 'The phases of a time-based user action.' },
)

export type UserActionPhaseSchema = Schema.Schema.Type<typeof UserActionPhaseSchema>

export const UserActionEventSchema = Schema.Struct({
  applicationIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  action: Schema.optionalKey(Schema.String),
  actionId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  actioneeUserId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  actionerUserId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  comment: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(EmailSchema),
  emailedUser: Schema.optionalKey(Schema.Boolean),
  expiry: Schema.optionalKey(ZonedDateTimeSchema),
  localizedAction: Schema.optionalKey(Schema.String),
  localizedDuration: Schema.optionalKey(Schema.String),
  localizedOption: Schema.optionalKey(Schema.String),
  localizedReason: Schema.optionalKey(Schema.String),
  notifyUser: Schema.optionalKey(Schema.Boolean),
  option: Schema.optionalKey(Schema.String),
  phase: Schema.optionalKey(UserActionPhaseSchema),
  reason: Schema.optionalKey(Schema.String),
  reasonCode: Schema.optionalKey(Schema.String),
  createInstant: Schema.optionalKey(ZonedDateTimeSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  info: Schema.optionalKey(EventInfoSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(EventTypeSchema),
}).annotate({ description: 'Models the user action Event.' })

export type UserActionEventSchema = Schema.Schema.Type<typeof UserActionEventSchema>

export const UserActionReasonSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  localizedTexts: Schema.optionalKey(LocalizedStringsSchema),
  text: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Models action reasons.' })

export type UserActionReasonSchema = Schema.Schema.Type<typeof UserActionReasonSchema>

export const UserActionReasonRequestSchema = Schema.Struct({
  userActionReason: Schema.optionalKey(UserActionReasonSchema),
}).annotate({ description: 'User Action Reason API request object.' })

export type UserActionReasonRequestSchema = Schema.Schema.Type<typeof UserActionReasonRequestSchema>

export const UserActionReasonResponseSchema = Schema.Struct({
  userActionReason: Schema.optionalKey(UserActionReasonSchema),
  userActionReasons: Schema.optionalKey(Schema.Array(UserActionReasonSchema)),
}).annotate({ description: 'User Action Reason API response object.' })

export type UserActionReasonResponseSchema = Schema.Schema.Type<
  typeof UserActionReasonResponseSchema
>

export const UserActionRequestSchema = Schema.Struct({
  userAction: Schema.optionalKey(UserActionSchema),
}).annotate({ description: 'User Action API request object.' })

export type UserActionRequestSchema = Schema.Schema.Type<typeof UserActionRequestSchema>

export const UserActionResponseSchema = Schema.Struct({
  userAction: Schema.optionalKey(UserActionSchema),
  userActions: Schema.optionalKey(Schema.Array(UserActionSchema)),
}).annotate({ description: 'User Action API response object.' })

export type UserActionResponseSchema = Schema.Schema.Type<typeof UserActionResponseSchema>

export const UserBulkCreateEventSchema = Schema.Struct({
  users: Schema.optionalKey(Schema.Array(UserSchema)),
  createInstant: Schema.optionalKey(ZonedDateTimeSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  info: Schema.optionalKey(EventInfoSchema),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  type: Schema.optionalKey(EventTypeSchema),
}).annotate({ description: 'Models the User Bulk Create Event.' })

export type UserBulkCreateEventSchema = Schema.Schema.Type<typeof UserBulkCreateEventSchema>

export const UserCommentSchema = Schema.Struct({
  comment: Schema.optionalKey(Schema.String),
  commenterId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: 'A log for an event that happened to a User.' })

export type UserCommentSchema = Schema.Schema.Type<typeof UserCommentSchema>

export const UserCommentRequestSchema = Schema.Struct({
  userComment: Schema.optionalKey(UserCommentSchema),
}).annotate({ description: '' })

export type UserCommentRequestSchema = Schema.Schema.Type<typeof UserCommentRequestSchema>

export const UserCommentResponseSchema = Schema.Struct({
  userComment: Schema.optionalKey(UserCommentSchema),
  userComments: Schema.optionalKey(Schema.Array(UserCommentSchema)),
}).annotate({ description: 'User Comment Response' })

export type UserCommentResponseSchema = Schema.Schema.Type<typeof UserCommentResponseSchema>

export const UserCommentSearchCriteriaSchema = Schema.Struct({
  comment: Schema.optionalKey(Schema.String),
  commenterId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  orderBy: Schema.optionalKey(Schema.String),
  startRow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: 'Search criteria for user comments.' })

export type UserCommentSearchCriteriaSchema = Schema.Schema.Type<
  typeof UserCommentSearchCriteriaSchema
>

export const UserCommentSearchRequestSchema = Schema.Struct({
  search: Schema.optionalKey(UserCommentSearchCriteriaSchema),
}).annotate({ description: 'Search request for user comments' })

export type UserCommentSearchRequestSchema = Schema.Schema.Type<
  typeof UserCommentSearchRequestSchema
>

export const UserCommentSearchResponseSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  userComments: Schema.optionalKey(Schema.Array(UserCommentSchema)),
}).annotate({ description: 'User comment search response' })

export type UserCommentSearchResponseSchema = Schema.Schema.Type<
  typeof UserCommentSearchResponseSchema
>

export const UserConsentSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  consent: Schema.optionalKey(ConsentSchema),
  consentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  giverUserId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  status: Schema.optionalKey(ConsentStatusSchema),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  values: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ description: 'Models a User consent.' })

export type UserConsentSchema = Schema.Schema.Type<typeof UserConsentSchema>

export const UserConsentRequestSchema = Schema.Struct({
  userConsent: Schema.optionalKey(UserConsentSchema),
}).annotate({ description: 'API response for User consent.' })

export type UserConsentRequestSchema = Schema.Schema.Type<typeof UserConsentRequestSchema>

export const UserConsentResponseSchema = Schema.Struct({
  userConsent: Schema.optionalKey(UserConsentSchema),
  userConsents: Schema.optionalKey(Schema.Array(UserConsentSchema)),
}).annotate({ description: 'API response for User consent.' })

export type UserConsentResponseSchema = Schema.Schema.Type<typeof UserConsentResponseSchema>

export const UserCreateCompleteEventSchema = Schema.Struct({
  user: Schema.optionalKey(UserSchema),
}).annotate({
  description:
    'Models the User Created Event.  <p>  This is different than the user.create event in that it will be sent after the user has been created. This event cannot be made transactional.',
})

export type UserCreateCompleteEventSchema = Schema.Schema.Type<typeof UserCreateCompleteEventSchema>

export const UserCreateEventSchema = Schema.Struct({
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Models the User Create Event.' })

export type UserCreateEventSchema = Schema.Schema.Type<typeof UserCreateEventSchema>

export const UserCredentialsAccessTokenRequestSchema = Schema.Struct({
  client_id: Schema.optionalKey(Schema.String),
  client_secret: Schema.optionalKey(Schema.String),
  grant_type: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
  tenantId: Schema.optionalKey(Schema.String),
  user_code: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'The request object for exchanging user credentials (username and password) for an access token.',
})

export type UserCredentialsAccessTokenRequestSchema = Schema.Schema.Type<
  typeof UserCredentialsAccessTokenRequestSchema
>

export const UserDeactivateEventSchema = Schema.Struct({
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Models the User Deactivate Event.' })

export type UserDeactivateEventSchema = Schema.Schema.Type<typeof UserDeactivateEventSchema>

export const UserDeleteCompleteEventSchema = Schema.Struct({
  user: Schema.optionalKey(UserSchema),
}).annotate({
  description:
    'Models the User Event (and can be converted to JSON) that is used for all user modifications (create, update,  delete).  <p>  This is different than user.delete because it is sent after the tx is committed, this cannot be transactional.',
})

export type UserDeleteCompleteEventSchema = Schema.Schema.Type<typeof UserDeleteCompleteEventSchema>

export const UserDeleteEventSchema = Schema.Struct({
  user: Schema.optionalKey(UserSchema),
}).annotate({
  description:
    'Models the User Event (and can be converted to JSON) that is used for all user modifications (create, update,  delete).',
})

export type UserDeleteEventSchema = Schema.Schema.Type<typeof UserDeleteEventSchema>

export const UserDeleteRequestSchema = Schema.Struct({
  dryRun: Schema.optionalKey(Schema.Boolean),
  hardDelete: Schema.optionalKey(Schema.Boolean),
  limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  query: Schema.optionalKey(Schema.String),
  queryString: Schema.optionalKey(Schema.String),
  userIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({ description: 'User API delete request object.' })

export type UserDeleteRequestSchema = Schema.Schema.Type<typeof UserDeleteRequestSchema>

export const UserDeleteResponseSchema = Schema.Struct({
  dryRun: Schema.optionalKey(Schema.Boolean),
  hardDelete: Schema.optionalKey(Schema.Boolean),
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  userIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
}).annotate({ description: 'User API bulk response object.' })

export type UserDeleteResponseSchema = Schema.Schema.Type<typeof UserDeleteResponseSchema>

export const UserDeleteSingleRequestSchema = Schema.Struct({
  hardDelete: Schema.optionalKey(Schema.Boolean),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({ description: 'User API delete request object for a single user.' })

export type UserDeleteSingleRequestSchema = Schema.Schema.Type<typeof UserDeleteSingleRequestSchema>

export const UserEmailUpdateEventSchema = Schema.Struct({
  previousEmail: Schema.optionalKey(Schema.String),
  user: Schema.optionalKey(UserSchema),
}).annotate({
  description:
    "Models an event where a user's email is updated outside of a forgot  change password workflow.",
})

export type UserEmailUpdateEventSchema = Schema.Schema.Type<typeof UserEmailUpdateEventSchema>

export const UserEmailVerifiedEventSchema = Schema.Struct({
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Models the User Email Verify Event.' })

export type UserEmailVerifiedEventSchema = Schema.Schema.Type<typeof UserEmailVerifiedEventSchema>

export const UserIdentityProviderLinkEventSchema = Schema.Struct({
  identityProviderLink: Schema.optionalKey(IdentityProviderLinkSchema),
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Models the User Identity Provider Link Event.' })

export type UserIdentityProviderLinkEventSchema = Schema.Schema.Type<
  typeof UserIdentityProviderLinkEventSchema
>

export const UserIdentityProviderUnlinkEventSchema = Schema.Struct({
  identityProviderLink: Schema.optionalKey(IdentityProviderLinkSchema),
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Models the User Identity Provider Unlink Event.' })

export type UserIdentityProviderUnlinkEventSchema = Schema.Schema.Type<
  typeof UserIdentityProviderUnlinkEventSchema
>

export const UserIdentityUpdateEventSchema = Schema.Struct({
  loginIdType: Schema.optionalKey(Schema.String),
  newLoginId: Schema.optionalKey(Schema.String),
  previousLoginId: Schema.optionalKey(Schema.String),
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Models the user identity update event' })

export type UserIdentityUpdateEventSchema = Schema.Schema.Type<typeof UserIdentityUpdateEventSchema>

export const UserIdentityVerifiedEventSchema = Schema.Struct({
  loginId: Schema.optionalKey(Schema.String),
  loginIdType: Schema.optionalKey(Schema.String),
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Models the user identity verified event' })

export type UserIdentityVerifiedEventSchema = Schema.Schema.Type<
  typeof UserIdentityVerifiedEventSchema
>

export const UserLoginFailedReasonSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  lambdaId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  lambdaResult: Schema.optionalKey(ErrorsSchema),
}).annotate({ description: 'The reason for the login failure.' })

export type UserLoginFailedReasonSchema = Schema.Schema.Type<typeof UserLoginFailedReasonSchema>

export const UserLoginFailedEventSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  authenticationType: Schema.optionalKey(Schema.String),
  cimdDomainId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  ipAddress: Schema.optionalKey(Schema.String),
  reason: Schema.optionalKey(UserLoginFailedReasonSchema),
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Models the User Login Failed Event.' })

export type UserLoginFailedEventSchema = Schema.Schema.Type<typeof UserLoginFailedEventSchema>

export const UserLoginFailedReasonCodeSchema = Schema.Struct({}).annotate({
  description: 'User login failed reason codes.',
})

export type UserLoginFailedReasonCodeSchema = Schema.Schema.Type<
  typeof UserLoginFailedReasonCodeSchema
>

export const UserLoginIdDuplicateOnCreateEventSchema = Schema.Struct({
  existing: Schema.optionalKey(UserSchema),
  duplicateEmail: Schema.optionalKey(Schema.String),
  duplicateIdentities: Schema.optionalKey(Schema.Array(IdentityInfoSchema)),
  duplicatePhoneNumber: Schema.optionalKey(Schema.String),
  duplicateUsername: Schema.optionalKey(Schema.String),
  user: Schema.optionalKey(UserSchema),
}).annotate({
  description:
    'Models an event where a user is being created with an "in-use" login Id (email, username, or other identities).',
})

export type UserLoginIdDuplicateOnCreateEventSchema = Schema.Schema.Type<
  typeof UserLoginIdDuplicateOnCreateEventSchema
>

export const UserLoginIdDuplicateOnUpdateEventSchema = Schema.Struct({
  existing: Schema.optionalKey(UserSchema),
  duplicateEmail: Schema.optionalKey(Schema.String),
  duplicateIdentities: Schema.optionalKey(Schema.Array(IdentityInfoSchema)),
  duplicatePhoneNumber: Schema.optionalKey(Schema.String),
  duplicateUsername: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Models an event where a user is being updated and tries to use an "in-use" login Id (email or username).',
})

export type UserLoginIdDuplicateOnUpdateEventSchema = Schema.Schema.Type<
  typeof UserLoginIdDuplicateOnUpdateEventSchema
>

export const UserLoginNewDeviceEventSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  authenticationType: Schema.optionalKey(Schema.String),
  cimdDomainId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  connectorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  identityProviderId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  identityProviderName: Schema.optionalKey(Schema.String),
  ipAddress: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Models the User Login event for a new device (un-recognized)' })

export type UserLoginNewDeviceEventSchema = Schema.Schema.Type<typeof UserLoginNewDeviceEventSchema>

export const UserLoginSuccessEventSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  authenticationType: Schema.optionalKey(Schema.String),
  cimdDomainId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  connectorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  identityProviderId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  identityProviderName: Schema.optionalKey(Schema.String),
  ipAddress: Schema.optionalKey(Schema.String),
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Models the User Login Success Event.' })

export type UserLoginSuccessEventSchema = Schema.Schema.Type<typeof UserLoginSuccessEventSchema>

export const UserLoginSuspiciousEventSchema = Schema.Struct({
  threatsDetected: Schema.optionalKey(Schema.Array(Schema.Unknown).check(Schema.isUnique())),
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  authenticationType: Schema.optionalKey(Schema.String),
  cimdDomainId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  connectorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  identityProviderId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  identityProviderName: Schema.optionalKey(Schema.String),
  ipAddress: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Models the User Login event that is suspicious.' })

export type UserLoginSuspiciousEventSchema = Schema.Schema.Type<
  typeof UserLoginSuspiciousEventSchema
>

export const UserPasswordBreachEventSchema = Schema.Struct({
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Models the User Password Breach Event.' })

export type UserPasswordBreachEventSchema = Schema.Schema.Type<typeof UserPasswordBreachEventSchema>

export const UserPasswordResetSendEventSchema = Schema.Struct({
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Models the User Password Reset Send Event.' })

export type UserPasswordResetSendEventSchema = Schema.Schema.Type<
  typeof UserPasswordResetSendEventSchema
>

export const UserPasswordResetStartEventSchema = Schema.Struct({
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Models the User Password Reset Start Event.' })

export type UserPasswordResetStartEventSchema = Schema.Schema.Type<
  typeof UserPasswordResetStartEventSchema
>

export const UserPasswordResetSuccessEventSchema = Schema.Struct({
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Models the User Password Reset Success Event.' })

export type UserPasswordResetSuccessEventSchema = Schema.Schema.Type<
  typeof UserPasswordResetSuccessEventSchema
>

export const UserPasswordUpdateEventSchema = Schema.Struct({
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Models the User Password Update Event.' })

export type UserPasswordUpdateEventSchema = Schema.Schema.Type<typeof UserPasswordUpdateEventSchema>

export const UserReactivateEventSchema = Schema.Struct({
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Models the User Reactivate Event.' })

export type UserReactivateEventSchema = Schema.Schema.Type<typeof UserReactivateEventSchema>

export const UserRegistrationCreateCompleteEventSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  registration: Schema.optionalKey(UserRegistrationSchema),
  user: Schema.optionalKey(UserSchema),
}).annotate({
  description:
    'Models the User Created Registration Event.  <p>  This is different than the user.registration.create event in that it will be sent after the user has been created. This event cannot be made  transactional.',
})

export type UserRegistrationCreateCompleteEventSchema = Schema.Schema.Type<
  typeof UserRegistrationCreateCompleteEventSchema
>

export const UserRegistrationCreateEventSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  registration: Schema.optionalKey(UserRegistrationSchema),
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Models the User Create Registration Event.' })

export type UserRegistrationCreateEventSchema = Schema.Schema.Type<
  typeof UserRegistrationCreateEventSchema
>

export const UserRegistrationDeleteCompleteEventSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  registration: Schema.optionalKey(UserRegistrationSchema),
  user: Schema.optionalKey(UserSchema),
}).annotate({
  description:
    'Models the User Deleted Registration Event.  <p>  This is different than user.registration.delete in that it is sent after the TX has been committed. This event cannot be transactional.',
})

export type UserRegistrationDeleteCompleteEventSchema = Schema.Schema.Type<
  typeof UserRegistrationDeleteCompleteEventSchema
>

export const UserRegistrationDeleteEventSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  registration: Schema.optionalKey(UserRegistrationSchema),
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Models the User Delete Registration Event.' })

export type UserRegistrationDeleteEventSchema = Schema.Schema.Type<
  typeof UserRegistrationDeleteEventSchema
>

export const UserRegistrationUpdateCompleteEventSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  original: Schema.optionalKey(UserRegistrationSchema),
  registration: Schema.optionalKey(UserRegistrationSchema),
  user: Schema.optionalKey(UserSchema),
}).annotate({
  description:
    'Models the User Update Registration Event.  <p>  This is different than user.registration.update in that it is sent after this event completes, this cannot be transactional.',
})

export type UserRegistrationUpdateCompleteEventSchema = Schema.Schema.Type<
  typeof UserRegistrationUpdateCompleteEventSchema
>

export const UserRegistrationUpdateEventSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  original: Schema.optionalKey(UserRegistrationSchema),
  registration: Schema.optionalKey(UserRegistrationSchema),
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Models the User Update Registration Event.' })

export type UserRegistrationUpdateEventSchema = Schema.Schema.Type<
  typeof UserRegistrationUpdateEventSchema
>

export const UserRegistrationVerifiedEventSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  registration: Schema.optionalKey(UserRegistrationSchema),
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Models the User Registration Verified Event.' })

export type UserRegistrationVerifiedEventSchema = Schema.Schema.Type<
  typeof UserRegistrationVerifiedEventSchema
>

export const UserRequestSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  currentPassword: Schema.optionalKey(Schema.String),
  disableDomainBlock: Schema.optionalKey(Schema.Boolean),
  passwordFieldType: Schema.optionalKey(PasswordTypeSchema),
  sendSetPasswordEmail: Schema.optionalKey(Schema.Boolean),
  sendSetPasswordIdentityType: Schema.optionalKey(SendSetPasswordIdentityTypeSchema),
  skipVerification: Schema.optionalKey(Schema.Boolean),
  user: Schema.optionalKey(UserSchema),
  verificationIds: Schema.optionalKey(Schema.Array(Schema.String)),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({ description: 'User API request object.' })

export type UserRequestSchema = Schema.Schema.Type<typeof UserRequestSchema>

export const UserResponseSchema = Schema.Struct({
  emailVerificationId: Schema.optionalKey(Schema.String),
  emailVerificationOneTimeCode: Schema.optionalKey(Schema.String),
  registrationVerificationIds: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  registrationVerificationOneTimeCodes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String),
  ),
  token: Schema.optionalKey(Schema.String),
  tokenExpirationInstant: Schema.optionalKey(ZonedDateTimeSchema),
  user: Schema.optionalKey(UserSchema),
  verificationIds: Schema.optionalKey(Schema.Array(VerificationIdSchema)),
}).annotate({ description: 'User API response object.' })

export type UserResponseSchema = Schema.Schema.Type<typeof UserResponseSchema>

export const UserStateSchema = Schema.Literals([
  'Authenticated',
  'AuthenticatedNotRegistered',
  'AuthenticatedNotVerified',
  'AuthenticatedRegistrationNotVerified',
]).annotate({ description: '' })

export type UserStateSchema = Schema.Schema.Type<typeof UserStateSchema>

export const UserTwoFactorChallengeEventSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  clientRisk: Schema.optionalKey(Schema.String),
  user: Schema.optionalKey(UserSchema),
}).annotate({
  description:
    'Models the User Two Factor Challenge Event. Fired when a two-factor challenge is started (before the user submits a code).',
})

export type UserTwoFactorChallengeEventSchema = Schema.Schema.Type<
  typeof UserTwoFactorChallengeEventSchema
>

export const UserTwoFactorFailedAttemptEventSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  clientRisk: Schema.optionalKey(Schema.String),
  messageType: Schema.optionalKey(Schema.String),
  method: Schema.optionalKey(Schema.String),
  user: Schema.optionalKey(UserSchema),
}).annotate({
  description:
    'Models the User Two Factor Failed Attempt Event. Fired when a user fails a two-factor challenge.',
})

export type UserTwoFactorFailedAttemptEventSchema = Schema.Schema.Type<
  typeof UserTwoFactorFailedAttemptEventSchema
>

export const UserTwoFactorMethodAddEventSchema = Schema.Struct({
  method: Schema.optionalKey(TwoFactorMethodSchema),
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Model a user event when a two-factor method has been removed.' })

export type UserTwoFactorMethodAddEventSchema = Schema.Schema.Type<
  typeof UserTwoFactorMethodAddEventSchema
>

export const UserTwoFactorMethodRemoveEventSchema = Schema.Struct({
  method: Schema.optionalKey(TwoFactorMethodSchema),
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Model a user event when a two-factor method has been added.' })

export type UserTwoFactorMethodRemoveEventSchema = Schema.Schema.Type<
  typeof UserTwoFactorMethodRemoveEventSchema
>

export const UserTwoFactorSuccessEventSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  clientRisk: Schema.optionalKey(Schema.String),
  messageType: Schema.optionalKey(Schema.String),
  method: Schema.optionalKey(Schema.String),
  user: Schema.optionalKey(UserSchema),
}).annotate({
  description:
    'Models the User Two Factor Success Event. Fired when a user successfully completes a two-factor challenge.',
})

export type UserTwoFactorSuccessEventSchema = Schema.Schema.Type<
  typeof UserTwoFactorSuccessEventSchema
>

export const UserUpdateCompleteEventSchema = Schema.Struct({
  original: Schema.optionalKey(UserSchema),
  user: Schema.optionalKey(UserSchema),
}).annotate({
  description: 'Models the User Update Event once it is completed. This cannot be transactional.',
})

export type UserUpdateCompleteEventSchema = Schema.Schema.Type<typeof UserUpdateCompleteEventSchema>

export const UserUpdateEventSchema = Schema.Struct({
  original: Schema.optionalKey(UserSchema),
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Models the User Update Event.' })

export type UserUpdateEventSchema = Schema.Schema.Type<typeof UserUpdateEventSchema>

export const UserinfoResponseSchema = Schema.Struct({}).annotate({ description: '' })

export type UserinfoResponseSchema = Schema.Schema.Type<typeof UserinfoResponseSchema>

export const ValidateDeviceRequestSchema = Schema.Struct({
  client_id: Schema.optionalKey(Schema.String),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  user_code: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'The request object for validating an end-user provided user_code from the user-interaction of the Device Authorization Grant',
})

export type ValidateDeviceRequestSchema = Schema.Schema.Type<typeof ValidateDeviceRequestSchema>

export const ValidateResponseSchema = Schema.Struct({
  jwt: Schema.optionalKey(JWTSchema),
}).annotate({ description: '' })

export type ValidateResponseSchema = Schema.Schema.Type<typeof ValidateResponseSchema>

export const VerifyCompleteRequestSchema = Schema.Struct({
  oneTimeCode: Schema.optionalKey(Schema.String),
  verificationId: Schema.optionalKey(Schema.String),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({ description: 'Verify Complete API request object.' })

export type VerifyCompleteRequestSchema = Schema.Schema.Type<typeof VerifyCompleteRequestSchema>

export const VerifyCompleteResponseSchema = Schema.Struct({
  state: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
}).annotate({ description: 'Verify Complete API response object.' })

export type VerifyCompleteResponseSchema = Schema.Schema.Type<typeof VerifyCompleteResponseSchema>

export const VerifyEmailRequestSchema = Schema.Struct({
  oneTimeCode: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  verificationId: Schema.optionalKey(Schema.String),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({ description: '' })

export type VerifyEmailRequestSchema = Schema.Schema.Type<typeof VerifyEmailRequestSchema>

export const VerifyEmailResponseSchema = Schema.Struct({
  oneTimeCode: Schema.optionalKey(Schema.String),
  verificationId: Schema.optionalKey(Schema.String),
}).annotate({ description: '' })

export type VerifyEmailResponseSchema = Schema.Schema.Type<typeof VerifyEmailResponseSchema>

export const VerifyRegistrationRequestSchema = Schema.Struct({
  oneTimeCode: Schema.optionalKey(Schema.String),
  verificationId: Schema.optionalKey(Schema.String),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({ description: '' })

export type VerifyRegistrationRequestSchema = Schema.Schema.Type<
  typeof VerifyRegistrationRequestSchema
>

export const VerifyRegistrationResponseSchema = Schema.Struct({
  oneTimeCode: Schema.optionalKey(Schema.String),
  verificationId: Schema.optionalKey(Schema.String),
}).annotate({ description: '' })

export type VerifyRegistrationResponseSchema = Schema.Schema.Type<
  typeof VerifyRegistrationResponseSchema
>

export const VerifyRequestSchema = Schema.Struct({
  loginId: Schema.optionalKey(Schema.String),
  loginIdType: Schema.optionalKey(Schema.String),
  eventInfo: Schema.optionalKey(EventInfoSchema),
}).annotate({
  description: 'Identity verify request. Used to administratively verify an identity.',
})

export type VerifyRequestSchema = Schema.Schema.Type<typeof VerifyRequestSchema>

export const VerifySendRequestSchema = Schema.Struct({
  verificationId: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Verify Send API request object.' })

export type VerifySendRequestSchema = Schema.Schema.Type<typeof VerifySendRequestSchema>

export const VerifyStartRequestSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  existingUserStrategy: Schema.optionalKey(ExistingUserStrategySchema),
  loginId: Schema.optionalKey(Schema.String),
  loginIdType: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  verificationStrategy: Schema.optionalKey(VerificationStrategySchema),
}).annotate({ description: '' })

export type VerifyStartRequestSchema = Schema.Schema.Type<typeof VerifyStartRequestSchema>

export const VerifyStartResponseSchema = Schema.Struct({
  oneTimeCode: Schema.optionalKey(Schema.String),
  verificationId: Schema.optionalKey(Schema.String),
}).annotate({ description: '' })

export type VerifyStartResponseSchema = Schema.Schema.Type<typeof VerifyStartResponseSchema>

export const VersionResponseSchema = Schema.Struct({
  version: Schema.optionalKey(Schema.String),
}).annotate({ description: '' })

export type VersionResponseSchema = Schema.Schema.Type<typeof VersionResponseSchema>

export const VoiceMessageSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  locale: Schema.optionalKey(LocaleSchema),
  message: Schema.optionalKey(Schema.String),
  phoneNumber: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({ description: '' })

export type VoiceMessageSchema = Schema.Schema.Type<typeof VoiceMessageSchema>

export const VoiceMessageTemplateSchema = Schema.Struct({
  defaultTemplate: Schema.optionalKey(Schema.String),
  localizedTemplates: Schema.optionalKey(LocalizedStringsSchema),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(MessageTypeSchema),
}).annotate({ description: '' })

export type VoiceMessageTemplateSchema = Schema.Schema.Type<typeof VoiceMessageTemplateSchema>

export const WebAuthnCredentialSchema = Schema.Struct({
  algorithm: Schema.optionalKey(CoseAlgorithmIdentifierSchema),
  attestationType: Schema.optionalKey(AttestationTypeSchema),
  authenticatorSupportsUserVerification: Schema.optionalKey(Schema.Boolean),
  credentialId: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  discoverable: Schema.optionalKey(Schema.Boolean),
  displayName: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUseInstant: Schema.optionalKey(ZonedDateTimeSchema),
  name: Schema.optionalKey(Schema.String),
  publicKey: Schema.optionalKey(Schema.String),
  relyingPartyId: Schema.optionalKey(Schema.String),
  signCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  transports: Schema.optionalKey(Schema.Array(Schema.String)),
  userAgent: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({
  description:
    "A User's WebAuthnCredential. Contains all data required to complete WebAuthn authentication ceremonies.",
})

export type WebAuthnCredentialSchema = Schema.Schema.Type<typeof WebAuthnCredentialSchema>

export const WebAuthnAssertResponseSchema = Schema.Struct({
  credential: Schema.optionalKey(WebAuthnCredentialSchema),
}).annotate({ description: 'API response for completing WebAuthn assertion' })

export type WebAuthnAssertResponseSchema = Schema.Schema.Type<typeof WebAuthnAssertResponseSchema>

export const WebAuthnAuthenticatorAuthenticationResponseSchema = Schema.Struct({
  authenticatorData: Schema.optionalKey(Schema.String),
  clientDataJSON: Schema.optionalKey(Schema.String),
  signature: Schema.optionalKey(Schema.String),
  userHandle: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    "The <i>authenticator's<i> response for the authentication ceremony in its encoded format",
})

export type WebAuthnAuthenticatorAuthenticationResponseSchema = Schema.Schema.Type<
  typeof WebAuthnAuthenticatorAuthenticationResponseSchema
>

export const WebAuthnAuthenticatorRegistrationResponseSchema = Schema.Struct({
  attestationObject: Schema.optionalKey(Schema.String),
  clientDataJSON: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    "The <i>authenticator's<i> response for the registration ceremony in its encoded format",
})

export type WebAuthnAuthenticatorRegistrationResponseSchema = Schema.Schema.Type<
  typeof WebAuthnAuthenticatorRegistrationResponseSchema
>

export const WebAuthnCredentialImportRequestSchema = Schema.Struct({
  credentials: Schema.optionalKey(Schema.Array(WebAuthnCredentialSchema)),
  validateDbConstraints: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'API request to import an existing WebAuthn credential(s)' })

export type WebAuthnCredentialImportRequestSchema = Schema.Schema.Type<
  typeof WebAuthnCredentialImportRequestSchema
>

export const WebAuthnCredentialResponseSchema = Schema.Struct({
  credential: Schema.optionalKey(WebAuthnCredentialSchema),
  credentials: Schema.optionalKey(Schema.Array(WebAuthnCredentialSchema)),
}).annotate({ description: 'WebAuthn Credential API response' })

export type WebAuthnCredentialResponseSchema = Schema.Schema.Type<
  typeof WebAuthnCredentialResponseSchema
>

export const WebAuthnExtensionsClientOutputsSchema = Schema.Struct({
  credProps: Schema.optionalKey(CredentialPropertiesOutputSchema),
}).annotate({
  description: 'Contains extension output for requested extensions during a WebAuthn ceremony',
})

export type WebAuthnExtensionsClientOutputsSchema = Schema.Schema.Type<
  typeof WebAuthnExtensionsClientOutputsSchema
>

export const WebAuthnPublicKeyAuthenticationRequestSchema = Schema.Struct({
  clientExtensionResults: Schema.optionalKey(WebAuthnExtensionsClientOutputsSchema),
  id: Schema.optionalKey(Schema.String),
  rpId: Schema.optionalKey(Schema.String),
  response: Schema.optionalKey(WebAuthnAuthenticatorAuthenticationResponseSchema),
  type: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Request to authenticate with WebAuthn' })

export type WebAuthnPublicKeyAuthenticationRequestSchema = Schema.Schema.Type<
  typeof WebAuthnPublicKeyAuthenticationRequestSchema
>

export const WebAuthnLoginRequestSchema = Schema.Struct({
  credential: Schema.optionalKey(WebAuthnPublicKeyAuthenticationRequestSchema),
  origin: Schema.optionalKey(Schema.String),
  rpId: Schema.optionalKey(Schema.String),
  twoFactorTrustId: Schema.optionalKey(Schema.String),
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  botDetectionScore: Schema.optionalKey(Schema.Number),
  ipAddress: Schema.optionalKey(Schema.String),
  metaData: Schema.optionalKey(MetaDataSchema),
  newDevice: Schema.optionalKey(Schema.Boolean),
  noJWT: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'Request to complete the WebAuthn registration ceremony' })

export type WebAuthnLoginRequestSchema = Schema.Schema.Type<typeof WebAuthnLoginRequestSchema>

export const WebAuthnPublicKeyRegistrationRequestSchema = Schema.Struct({
  clientExtensionResults: Schema.optionalKey(WebAuthnExtensionsClientOutputsSchema),
  id: Schema.optionalKey(Schema.String),
  rpId: Schema.optionalKey(Schema.String),
  response: Schema.optionalKey(WebAuthnAuthenticatorRegistrationResponseSchema),
  transports: Schema.optionalKey(Schema.Array(Schema.String)),
  type: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Request to register a new public key with WebAuthn' })

export type WebAuthnPublicKeyRegistrationRequestSchema = Schema.Schema.Type<
  typeof WebAuthnPublicKeyRegistrationRequestSchema
>

export const WebAuthnRegisterCompleteRequestSchema = Schema.Struct({
  credential: Schema.optionalKey(WebAuthnPublicKeyRegistrationRequestSchema),
  origin: Schema.optionalKey(Schema.String),
  rpId: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({
  description: 'Request to complete the WebAuthn registration ceremony for a new credential,.',
})

export type WebAuthnRegisterCompleteRequestSchema = Schema.Schema.Type<
  typeof WebAuthnRegisterCompleteRequestSchema
>

export const WebAuthnRegisterCompleteResponseSchema = Schema.Struct({
  credential: Schema.optionalKey(WebAuthnCredentialSchema),
}).annotate({
  description: 'API response for completing WebAuthn credential registration or assertion',
})

export type WebAuthnRegisterCompleteResponseSchema = Schema.Schema.Type<
  typeof WebAuthnRegisterCompleteResponseSchema
>

export const WebAuthnWorkflowSchema = Schema.Literals([
  'bootstrap',
  'general',
  'reauthentication',
]).annotate({
  description:
    'Identifies the WebAuthn workflow. This will affect the parameters used for credential creation  and request based on the Tenant configuration.',
})

export type WebAuthnWorkflowSchema = Schema.Schema.Type<typeof WebAuthnWorkflowSchema>

export const WebAuthnRegisterStartRequestSchema = Schema.Struct({
  displayName: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  userAgent: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  workflow: Schema.optionalKey(WebAuthnWorkflowSchema),
}).annotate({ description: 'API request to start a WebAuthn registration ceremony' })

export type WebAuthnRegisterStartRequestSchema = Schema.Schema.Type<
  typeof WebAuthnRegisterStartRequestSchema
>

export const WebAuthnRegisterStartResponseSchema = Schema.Struct({
  options: Schema.optionalKey(PublicKeyCredentialCreationOptionsSchema),
}).annotate({ description: 'API response for starting a WebAuthn registration ceremony' })

export type WebAuthnRegisterStartResponseSchema = Schema.Schema.Type<
  typeof WebAuthnRegisterStartResponseSchema
>

export const WebAuthnStartRequestSchema = Schema.Struct({
  applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  credentialId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  loginId: Schema.optionalKey(Schema.String),
  loginIdTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  state: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  workflow: Schema.optionalKey(WebAuthnWorkflowSchema),
}).annotate({ description: 'API request to start a WebAuthn authentication ceremony' })

export type WebAuthnStartRequestSchema = Schema.Schema.Type<typeof WebAuthnStartRequestSchema>

export const WebAuthnStartResponseSchema = Schema.Struct({
  options: Schema.optionalKey(PublicKeyCredentialRequestOptionsSchema),
}).annotate({ description: 'API response for starting a WebAuthn authentication ceremony' })

export type WebAuthnStartResponseSchema = Schema.Schema.Type<typeof WebAuthnStartResponseSchema>

export const WebhookSignatureConfigurationSchema = Schema.Struct({
  signingKeyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'Configuration for signing webhooks.' })

export type WebhookSignatureConfigurationSchema = Schema.Schema.Type<
  typeof WebhookSignatureConfigurationSchema
>

export const WebhookSchema = Schema.Struct({
  connectTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  description: Schema.optionalKey(Schema.String),
  eventsEnabled: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
  global: Schema.optionalKey(Schema.Boolean),
  headers: Schema.optionalKey(HTTPHeadersSchema),
  httpAuthenticationPassword: Schema.optionalKey(Schema.String),
  httpAuthenticationUsername: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  readTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  signatureConfiguration: Schema.optionalKey(WebhookSignatureConfigurationSchema),
  sslCertificate: Schema.optionalKey(Schema.String),
  sslCertificateKeyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  tenantIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
}).annotate({
  description:
    'A server where events are sent. This includes user action events and any other events sent by FusionAuth.',
})

export type WebhookSchema = Schema.Schema.Type<typeof WebhookSchema>

export const WebhookCallResponseSchema = Schema.Struct({
  exception: Schema.optionalKey(Schema.String),
  statusCode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
}).annotate({ description: 'A webhook call response.' })

export type WebhookCallResponseSchema = Schema.Schema.Type<typeof WebhookCallResponseSchema>

export const WebhookAttemptResultSchema = Schema.Literals([
  'Success',
  'Failure',
  'Unknown',
]).annotate({
  description: 'The possible states of an individual webhook attempt to a single endpoint.',
})

export type WebhookAttemptResultSchema = Schema.Schema.Type<typeof WebhookAttemptResultSchema>

export const WebhookAttemptLogSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  endInstant: Schema.optionalKey(ZonedDateTimeSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  startInstant: Schema.optionalKey(ZonedDateTimeSchema),
  webhookCallResponse: Schema.optionalKey(WebhookCallResponseSchema),
  webhookEventLogId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  webhookId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  attemptResult: Schema.optionalKey(WebhookAttemptResultSchema),
}).annotate({ description: 'A webhook call attempt log.' })

export type WebhookAttemptLogSchema = Schema.Schema.Type<typeof WebhookAttemptLogSchema>

export const WebhookAttemptLogResponseSchema = Schema.Struct({
  webhookAttemptLog: Schema.optionalKey(WebhookAttemptLogSchema),
}).annotate({ description: 'Webhook attempt log response.' })

export type WebhookAttemptLogResponseSchema = Schema.Schema.Type<
  typeof WebhookAttemptLogResponseSchema
>

export const WebhookEventResultSchema = Schema.Literals([
  'Failed',
  'Running',
  'Succeeded',
]).annotate({
  description:
    'The possible result states of a webhook event. This tracks the success of the overall webhook transaction according to the {@link TransactionType}  and configured webhooks.',
})

export type WebhookEventResultSchema = Schema.Schema.Type<typeof WebhookEventResultSchema>

export const WebhookEventLogSchema = Schema.Struct({
  attempts: Schema.optionalKey(Schema.Array(WebhookAttemptLogSchema)),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  event: Schema.optionalKey(EventRequestSchema),
  eventResult: Schema.optionalKey(WebhookEventResultSchema),
  eventType: Schema.optionalKey(EventTypeSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  insertInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastAttemptInstant: Schema.optionalKey(ZonedDateTimeSchema),
  lastUpdateInstant: Schema.optionalKey(ZonedDateTimeSchema),
  linkedObjectId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  sequence: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  failedAttempts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  successfulAttempts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type WebhookEventLogSchema = Schema.Schema.Type<typeof WebhookEventLogSchema>

export const WebhookEventLogResponseSchema = Schema.Struct({
  webhookEventLog: Schema.optionalKey(WebhookEventLogSchema),
}).annotate({ description: 'Webhook event log response.' })

export type WebhookEventLogResponseSchema = Schema.Schema.Type<typeof WebhookEventLogResponseSchema>

export const WebhookEventLogSearchCriteriaSchema = Schema.Struct({
  end: Schema.optionalKey(ZonedDateTimeSchema),
  event: Schema.optionalKey(Schema.String),
  eventResult: Schema.optionalKey(WebhookEventResultSchema),
  eventType: Schema.optionalKey(EventTypeSchema),
  start: Schema.optionalKey(ZonedDateTimeSchema),
  numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  orderBy: Schema.optionalKey(Schema.String),
  startRow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: 'Search criteria for the webhook event log.' })

export type WebhookEventLogSearchCriteriaSchema = Schema.Schema.Type<
  typeof WebhookEventLogSearchCriteriaSchema
>

export const WebhookEventLogSearchRequestSchema = Schema.Struct({
  search: Schema.optionalKey(WebhookEventLogSearchCriteriaSchema),
}).annotate({ description: 'Webhook event log search request.' })

export type WebhookEventLogSearchRequestSchema = Schema.Schema.Type<
  typeof WebhookEventLogSearchRequestSchema
>

export const WebhookEventLogSearchResponseSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  webhookEventLogs: Schema.optionalKey(Schema.Array(WebhookEventLogSchema)),
}).annotate({ description: 'Webhook event log search response.' })

export type WebhookEventLogSearchResponseSchema = Schema.Schema.Type<
  typeof WebhookEventLogSearchResponseSchema
>

export const WebhookRequestSchema = Schema.Struct({
  webhook: Schema.optionalKey(WebhookSchema),
}).annotate({ description: 'Webhook API request object.' })

export type WebhookRequestSchema = Schema.Schema.Type<typeof WebhookRequestSchema>

export const WebhookResponseSchema = Schema.Struct({
  webhook: Schema.optionalKey(WebhookSchema),
  webhooks: Schema.optionalKey(Schema.Array(WebhookSchema)),
}).annotate({ description: 'Webhook API response object.' })

export type WebhookResponseSchema = Schema.Schema.Type<typeof WebhookResponseSchema>

export const WebhookSearchCriteriaSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  tenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  url: Schema.optionalKey(Schema.String),
  numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  orderBy: Schema.optionalKey(Schema.String),
  startRow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ description: 'Search criteria for webhooks.' })

export type WebhookSearchCriteriaSchema = Schema.Schema.Type<typeof WebhookSearchCriteriaSchema>

export const WebhookSearchRequestSchema = Schema.Struct({
  search: Schema.optionalKey(WebhookSearchCriteriaSchema),
}).annotate({ description: 'Search request for webhooks' })

export type WebhookSearchRequestSchema = Schema.Schema.Type<typeof WebhookSearchRequestSchema>

export const WebhookSearchResponseSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  webhooks: Schema.optionalKey(Schema.Array(WebhookSchema)),
}).annotate({ description: 'Webhook search response' })

export type WebhookSearchResponseSchema = Schema.Schema.Type<typeof WebhookSearchResponseSchema>
