import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AbstractPolicyRepresentationSchema,
  AccessTokenSchema,
  AdminEventRepresentationSchema,
  ApplicationRepresentationSchema,
  AuthenticationExecutionExportRepresentationSchema,
  AuthenticationExecutionInfoRepresentationSchema,
  AuthenticationExecutionRepresentationSchema,
  AuthenticationFlowRepresentationSchema,
  AuthenticatorConfigInfoRepresentationSchema,
  AuthenticatorConfigRepresentationSchema,
  AuthorizationSchemaSchema,
  BruteForceStrategySchema,
  CertificateRepresentationSchema,
  ClientInitialAccessCreatePresentationSchema,
  ClientInitialAccessPresentationSchema,
  ClientPoliciesRepresentationSchema,
  ClientPolicyRepresentationSchema,
  ClientProfileRepresentationSchema,
  ClientProfilesRepresentationSchema,
  ClientRepresentationSchema,
  ClientScopeRepresentationSchema,
  ClientTemplateRepresentationSchema,
  ClientTypeRepresentationSchema,
  ClientTypesRepresentationSchema,
  ComponentRepresentationSchema,
  ComponentTypeRepresentationSchema,
  CompositesSchema,
  ConfigPropertyRepresentationSchema,
  CredentialRepresentationSchema,
  DecisionStrategySchema,
  EventRepresentationSchema,
  FederatedIdentityRepresentationSchema,
  GlobalRequestResultSchema,
  GroupRepresentationSchema,
  IDTokenSchema,
  IdentityProviderMapperRepresentationSchema,
  IdentityProviderRepresentationSchema,
  IssuedVerifiableCredentialRepresentationSchema,
  KeysMetadataRepresentationSchema,
  ManagementPermissionReferenceSchema,
  MappingsRepresentationSchema,
  MemberRepresentationSchema,
  MultivaluedHashMapStringComponentExportRepresentationSchema,
  MultivaluedHashMapStringStringSchema,
  OAuthClientRepresentationSchema,
  OrganizationDomainRepresentationSchema,
  OrganizationIdentityProviderLinkRepresentationSchema,
  OrganizationInvitationRepresentationSchema,
  OrganizationRepresentationSchema,
  PolicyEnforcementModeSchema,
  PolicyEvaluationResponseSchema,
  PolicyProviderRepresentationSchema,
  PolicyRepresentationSchema,
  ProtocolMapperEvaluationRepresentationSchema,
  ProtocolMapperRepresentationSchema,
  RealmEventsConfigRepresentationSchema,
  RealmRepresentationSchema,
  RequiredActionConfigInfoRepresentationSchema,
  RequiredActionConfigRepresentationSchema,
  RequiredActionProviderRepresentationSchema,
  ResourceRepresentationSchema,
  ResourceServerRepresentationSchema,
  RoleRepresentationSchema,
  RolesRepresentationSchema,
  SamlExampleResponseSchema,
  ScopeMappingRepresentationSchema,
  ScopeRepresentationSchema,
  SocialLinkRepresentationSchema,
  UPAttributeSchema,
  UPConfigSchema,
  UPGroupSchema,
  UnmanagedAttributePolicySchema,
  UserConsentRepresentationSchema,
  UserFederationMapperRepresentationSchema,
  UserFederationProviderRepresentationSchema,
  UserProfileMetadataSchema,
  UserRepresentationSchema,
  UserSessionRepresentationSchema,
  UserVerifiableCredentialRepresentationSchema,
  WorkflowConcurrencyRepresentationSchema,
  WorkflowRepresentationSchema,
  WorkflowScheduleRepresentationSchema,
  WorkflowStateRepresentationSchema,
  WorkflowStepRepresentationSchema,
} from '../components'

export const getAdminRealms = os
  .route({
    method: 'GET',
    path: '/admin/realms',
    tags: ['Realms Admin'],
    summary:
      'Get accessible realms Returns a list of accessible realms. The list is filtered based on what realms the caller is allowed to view.',
  })
  .input(
    v.object({
      briefRepresentation: v.optional(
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
  )
  .output(v.array(RealmRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealms = os
  .route({
    method: 'POST',
    path: '/admin/realms',
    tags: ['Realms Admin'],
    summary: 'Import a realm. Imports a realm from a full representation of that realm.',
    description: 'Realm name must be unique.',
    successStatus: 201,
  })
  .input(v.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealm = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}',
    tags: ['Realms Admin'],
    summary:
      'Get the top-level representation of the realm It will not include nested information like User and Client representations.',
  })
  .input(v.object({ realm: v.string() }))
  .output(RealmRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealm = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}',
    tags: ['Realms Admin'],
    summary:
      'Update the top-level information of the realm Any user, roles or client information in the representation will be ignored.',
    description: 'This will only update top-level attributes of the realm.',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.optional(v.string()),
      displayName: v.optional(v.string()),
      displayNameHtml: v.optional(v.string()),
      notBefore: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      defaultSignatureAlgorithm: v.optional(v.string()),
      revokeRefreshToken: v.optional(v.boolean()),
      refreshTokenMaxReuse: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      accessTokenLifespan: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      accessTokenLifespanForImplicitFlow: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      ssoSessionIdleTimeout: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      ssoSessionMaxLifespan: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      ssoSessionIdleTimeoutRememberMe: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      ssoSessionMaxLifespanRememberMe: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      offlineSessionIdleTimeout: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      offlineSessionMaxLifespanEnabled: v.optional(v.boolean()),
      offlineSessionMaxLifespan: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      clientSessionIdleTimeout: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      clientSessionMaxLifespan: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      clientOfflineSessionIdleTimeout: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      clientOfflineSessionMaxLifespan: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      accessCodeLifespan: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      accessCodeLifespanUserAction: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      accessCodeLifespanLogin: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      actionTokenGeneratedByAdminLifespan: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      actionTokenGeneratedByUserLifespan: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      oauth2DeviceCodeLifespan: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      oauth2DevicePollingInterval: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      enabled: v.optional(v.boolean()),
      sslRequired: v.optional(v.string()),
      passwordCredentialGrantAllowed: v.optional(
        v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      ),
      registrationAllowed: v.optional(v.boolean()),
      registrationEmailAsUsername: v.optional(v.boolean()),
      rememberMe: v.optional(v.boolean()),
      verifyEmail: v.optional(v.boolean()),
      loginWithEmailAllowed: v.optional(v.boolean()),
      duplicateEmailsAllowed: v.optional(v.boolean()),
      resetPasswordAllowed: v.optional(v.boolean()),
      editUsernameAllowed: v.optional(v.boolean()),
      userCacheEnabled: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      realmCacheEnabled: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      bruteForceProtected: v.optional(v.boolean()),
      permanentLockout: v.optional(v.boolean()),
      maxTemporaryLockouts: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      bruteForceStrategy: v.optional(BruteForceStrategySchema),
      maxFailureWaitSeconds: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      minimumQuickLoginWaitSeconds: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      waitIncrementSeconds: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      quickLoginCheckMilliSeconds: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      maxDeltaTimeSeconds: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      failureFactor: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      maxSecondaryAuthFailures: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      privateKey: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
      publicKey: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
      certificate: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
      codeSecret: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
      roles: v.optional(RolesRepresentationSchema),
      groups: v.optional(v.array(GroupRepresentationSchema)),
      defaultRoles: v.optional(v.pipe(v.array(v.string()), v.metadata({ deprecated: true }))),
      defaultRole: v.optional(RoleRepresentationSchema),
      adminPermissionsClient: v.optional(ClientRepresentationSchema),
      defaultGroups: v.optional(v.array(v.string())),
      requiredCredentials: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      passwordPolicy: v.optional(v.string()),
      otpPolicyType: v.optional(v.string()),
      otpPolicyAlgorithm: v.optional(v.string()),
      otpPolicyInitialCounter: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      otpPolicyDigits: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      otpPolicyLookAheadWindow: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      otpPolicyPeriod: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      otpPolicyCodeReusable: v.optional(v.boolean()),
      otpSupportedApplications: v.optional(v.array(v.string())),
      localizationTexts: v.optional(v.record(v.string(), v.record(v.string(), v.string()))),
      webAuthnPolicyRpEntityName: v.optional(v.string()),
      webAuthnPolicySignatureAlgorithms: v.optional(v.array(v.string())),
      webAuthnPolicyRpId: v.optional(v.string()),
      webAuthnPolicyAttestationConveyancePreference: v.optional(v.string()),
      webAuthnPolicyAuthenticatorAttachment: v.optional(v.string()),
      webAuthnPolicyRequireResidentKey: v.optional(v.string()),
      webAuthnPolicyResidentKey: v.optional(v.string()),
      webAuthnPolicyUserVerificationRequirement: v.optional(v.string()),
      webAuthnPolicyCreateTimeout: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      webAuthnPolicyAvoidSameAuthenticatorRegister: v.optional(v.boolean()),
      webAuthnPolicyAcceptableAaguids: v.optional(v.array(v.string())),
      webAuthnPolicyExtraOrigins: v.optional(v.array(v.string())),
      webAuthnPolicyPasswordlessRpEntityName: v.optional(v.string()),
      webAuthnPolicyPasswordlessSignatureAlgorithms: v.optional(v.array(v.string())),
      webAuthnPolicyPasswordlessRpId: v.optional(v.string()),
      webAuthnPolicyPasswordlessAttestationConveyancePreference: v.optional(v.string()),
      webAuthnPolicyPasswordlessAuthenticatorAttachment: v.optional(v.string()),
      webAuthnPolicyPasswordlessRequireResidentKey: v.optional(v.string()),
      webAuthnPolicyPasswordlessResidentKey: v.optional(v.string()),
      webAuthnPolicyPasswordlessUserVerificationRequirement: v.optional(v.string()),
      webAuthnPolicyPasswordlessCreateTimeout: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister: v.optional(v.boolean()),
      webAuthnPolicyPasswordlessAcceptableAaguids: v.optional(v.array(v.string())),
      webAuthnPolicyPasswordlessExtraOrigins: v.optional(v.array(v.string())),
      webAuthnPolicyPasswordlessPasskeysEnabled: v.optional(v.boolean()),
      webAuthnPolicyPasswordlessMediation: v.optional(v.string()),
      clientProfiles: v.optional(ClientProfilesRepresentationSchema),
      clientPolicies: v.optional(ClientPoliciesRepresentationSchema),
      users: v.optional(v.array(UserRepresentationSchema)),
      federatedUsers: v.optional(v.array(UserRepresentationSchema)),
      scopeMappings: v.optional(v.array(ScopeMappingRepresentationSchema)),
      clientScopeMappings: v.optional(
        v.record(v.string(), v.array(ScopeMappingRepresentationSchema)),
      ),
      clients: v.optional(v.array(ClientRepresentationSchema)),
      clientScopes: v.optional(v.array(ClientScopeRepresentationSchema)),
      defaultDefaultClientScopes: v.optional(v.array(v.string())),
      defaultOptionalClientScopes: v.optional(v.array(v.string())),
      browserSecurityHeaders: v.optional(v.record(v.string(), v.string())),
      smtpServer: v.optional(v.record(v.string(), v.string())),
      userFederationProviders: v.optional(v.array(UserFederationProviderRepresentationSchema)),
      userFederationMappers: v.optional(v.array(UserFederationMapperRepresentationSchema)),
      loginTheme: v.optional(v.string()),
      accountTheme: v.optional(v.string()),
      adminTheme: v.optional(v.string()),
      emailTheme: v.optional(v.string()),
      eventsEnabled: v.optional(v.boolean()),
      eventsExpiration: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      eventsListeners: v.optional(v.array(v.string())),
      enabledEventTypes: v.optional(v.array(v.string())),
      adminEventsEnabled: v.optional(v.boolean()),
      adminEventsDetailsEnabled: v.optional(v.boolean()),
      identityProviders: v.optional(v.array(IdentityProviderRepresentationSchema)),
      identityProviderMappers: v.optional(v.array(IdentityProviderMapperRepresentationSchema)),
      protocolMappers: v.optional(v.array(ProtocolMapperRepresentationSchema)),
      components: v.optional(MultivaluedHashMapStringComponentExportRepresentationSchema),
      internationalizationEnabled: v.optional(v.boolean()),
      supportedLocales: v.optional(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      defaultLocale: v.optional(v.string()),
      authenticationFlows: v.optional(v.array(AuthenticationFlowRepresentationSchema)),
      authenticatorConfig: v.optional(v.array(AuthenticatorConfigRepresentationSchema)),
      requiredActions: v.optional(v.array(RequiredActionProviderRepresentationSchema)),
      browserFlow: v.optional(v.string()),
      registrationFlow: v.optional(v.string()),
      directGrantFlow: v.optional(v.string()),
      resetCredentialsFlow: v.optional(v.string()),
      clientAuthenticationFlow: v.optional(v.string()),
      dockerAuthenticationFlow: v.optional(v.string()),
      firstBrokerLoginFlow: v.optional(v.string()),
      attributes: v.optional(v.record(v.string(), v.string())),
      keycloakVersion: v.optional(v.string()),
      userManagedAccessAllowed: v.optional(v.boolean()),
      organizationsEnabled: v.optional(v.boolean()),
      organizations: v.optional(v.array(OrganizationRepresentationSchema)),
      verifiableCredentialsEnabled: v.optional(v.boolean()),
      adminPermissionsEnabled: v.optional(v.boolean()),
      social: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      updateProfileOnInitialSocialLogin: v.optional(
        v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      ),
      socialProviders: v.optional(
        v.pipe(v.record(v.string(), v.string()), v.metadata({ deprecated: true })),
      ),
      applicationScopeMappings: v.optional(
        v.pipe(
          v.record(v.string(), v.array(ScopeMappingRepresentationSchema)),
          v.metadata({ deprecated: true }),
        ),
      ),
      applications: v.optional(
        v.pipe(v.array(ApplicationRepresentationSchema), v.metadata({ deprecated: true })),
      ),
      oauthClients: v.optional(
        v.pipe(v.array(OAuthClientRepresentationSchema), v.metadata({ deprecated: true })),
      ),
      clientTemplates: v.optional(
        v.pipe(v.array(ClientTemplateRepresentationSchema), v.metadata({ deprecated: true })),
      ),
      scimApiEnabled: v.optional(v.boolean()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealm = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}',
    tags: ['Realms Admin'],
    summary: 'Delete the realm',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmAdminEvents = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/admin-events',
    tags: ['Realms Admin'],
    summary:
      'Get admin events Returns all admin events, or filters events based on URL query parameters listed here',
  })
  .input(
    v.object({
      realm: v.string(),
      authClient: v.optional(v.string()),
      authIpAddress: v.optional(v.string()),
      authRealm: v.optional(v.string()),
      authUser: v.optional(v.string()),
      dateFrom: v.optional(v.string()),
      dateTo: v.optional(v.string()),
      direction: v.optional(v.string()),
      first: v.optional(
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
      ),
      max: v.optional(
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
      ),
      operationTypes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      resourcePath: v.optional(v.string()),
      resourceTypes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.array(AdminEventRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmAdminEvents = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/admin-events',
    tags: ['Realms Admin'],
    summary: 'Delete all admin events',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmAttackDetectionBruteForceUsers = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/attack-detection/brute-force/users',
    tags: ['Attack Detection'],
    summary:
      'Clear any user login failures for all users This can release temporary disabled users',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmAttackDetectionBruteForceUsersUserId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/attack-detection/brute-force/users/{userId}',
    tags: ['Attack Detection'],
    summary: 'Get status of a username in brute force detection',
  })
  .input(v.object({ realm: v.string(), userId: v.string() }))
  .output(v.record(v.string(), v.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmAttackDetectionBruteForceUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/attack-detection/brute-force/users/{userId}',
    tags: ['Attack Detection'],
    summary: 'Clear any user login failures for the user This can release temporary disabled user',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmAuthenticationAuthenticatorProviders = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/authentication/authenticator-providers',
    tags: ['Authentication Management'],
    summary: 'Get authenticator providers Returns a stream of authenticator providers.',
  })
  .input(v.object({ realm: v.string() }))
  .output(v.array(v.record(v.string(), v.any())))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmAuthenticationClientAuthenticatorProviders = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/authentication/client-authenticator-providers',
    tags: ['Authentication Management'],
    summary:
      'Get client authenticator providers Returns a stream of client authenticator providers.',
  })
  .input(v.object({ realm: v.string() }))
  .output(v.array(v.record(v.string(), v.any())))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmAuthenticationConfig = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/authentication/config',
    tags: ['Authentication Management'],
    summary: 'Create new authenticator configuration',
    deprecated: true,
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.optional(v.string()),
      alias: v.optional(v.string()),
      config: v.optional(v.record(v.string(), v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmAuthenticationConfigDescriptionProviderId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/authentication/config-description/{providerId}',
    tags: ['Authentication Management'],
    summary: "Get authenticator provider's configuration description",
  })
  .input(v.object({ realm: v.string(), providerId: v.string() }))
  .output(AuthenticatorConfigInfoRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmAuthenticationConfigId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/authentication/config/{id}',
    tags: ['Authentication Management'],
    summary: 'Get authenticator configuration',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .output(AuthenticatorConfigRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmAuthenticationConfigId = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/authentication/config/{id}',
    tags: ['Authentication Management'],
    summary: 'Update authenticator configuration',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.string(),
      alias: v.optional(v.string()),
      config: v.optional(v.record(v.string(), v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmAuthenticationConfigId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/authentication/config/{id}',
    tags: ['Authentication Management'],
    summary: 'Delete authenticator configuration',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmAuthenticationExecutions = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/authentication/executions',
    tags: ['Authentication Management'],
    summary: 'Add new authentication execution',
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      authenticatorConfig: v.optional(v.string()),
      authenticator: v.optional(v.string()),
      authenticatorFlow: v.optional(v.boolean()),
      requirement: v.optional(v.string()),
      priority: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      autheticatorFlow: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      id: v.optional(v.string()),
      flowId: v.optional(v.string()),
      parentFlow: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmAuthenticationExecutionsExecutionId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/authentication/executions/{executionId}',
    tags: ['Authentication Management'],
    summary: 'Get Single Execution',
  })
  .input(v.object({ realm: v.string(), executionId: v.string() }))
  .output(AuthenticationExecutionRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmAuthenticationExecutionsExecutionId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/authentication/executions/{executionId}',
    tags: ['Authentication Management'],
    summary: 'Delete execution',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), executionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmAuthenticationExecutionsExecutionIdConfig = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/authentication/executions/{executionId}/config',
    tags: ['Authentication Management'],
    summary: 'Update execution with new configuration',
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      executionId: v.string(),
      id: v.optional(v.string()),
      alias: v.optional(v.string()),
      config: v.optional(v.record(v.string(), v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmAuthenticationExecutionsExecutionIdConfigId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/authentication/executions/{executionId}/config/{id}',
    tags: ['Authentication Management'],
    summary: "Get execution's configuration",
    deprecated: true,
  })
  .input(v.object({ realm: v.string(), executionId: v.string(), id: v.string() }))
  .output(AuthenticatorConfigRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmAuthenticationExecutionsExecutionIdLowerPriority = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/authentication/executions/{executionId}/lower-priority',
    tags: ['Authentication Management'],
    summary: "Lower execution's priority",
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), executionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmAuthenticationExecutionsExecutionIdRaisePriority = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/authentication/executions/{executionId}/raise-priority',
    tags: ['Authentication Management'],
    summary: "Raise execution's priority",
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), executionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmAuthenticationFlows = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/authentication/flows',
    tags: ['Authentication Management'],
    summary: 'Get authentication flows Returns a stream of authentication flows.',
  })
  .input(v.object({ realm: v.string() }))
  .output(v.array(AuthenticationFlowRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmAuthenticationFlows = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/authentication/flows',
    tags: ['Authentication Management'],
    summary: 'Create a new authentication flow',
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.optional(v.string()),
      alias: v.optional(v.string()),
      description: v.optional(v.string()),
      providerId: v.optional(v.string()),
      topLevel: v.optional(v.boolean()),
      builtIn: v.optional(v.boolean()),
      authenticationExecutions: v.optional(
        v.array(AuthenticationExecutionExportRepresentationSchema),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmAuthenticationFlowsFlowAliasCopy = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/authentication/flows/{flowAlias}/copy',
    tags: ['Authentication Management'],
    summary:
      "Copy existing authentication flow under a new name The new name is given as 'newName' attribute of the passed JSON object",
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), flowAlias: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmAuthenticationFlowsFlowAliasExecutions = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/authentication/flows/{flowAlias}/executions',
    tags: ['Authentication Management'],
    summary: 'Get authentication executions for a flow',
  })
  .input(v.object({ realm: v.string(), flowAlias: v.string() }))
  .output(v.array(AuthenticationExecutionInfoRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmAuthenticationFlowsFlowAliasExecutions = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/authentication/flows/{flowAlias}/executions',
    tags: ['Authentication Management'],
    summary: 'Update authentication executions of a Flow',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      flowAlias: v.string(),
      id: v.optional(v.string()),
      requirement: v.optional(v.string()),
      displayName: v.optional(v.string()),
      alias: v.optional(v.string()),
      description: v.optional(v.string()),
      requirementChoices: v.optional(v.array(v.string())),
      configurable: v.optional(v.boolean()),
      authenticationFlow: v.optional(v.boolean()),
      providerId: v.optional(v.string()),
      authenticationConfig: v.optional(v.string()),
      flowId: v.optional(v.string()),
      level: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      index: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      priority: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsExecution = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/authentication/flows/{flowAlias}/executions/execution',
    tags: ['Authentication Management'],
    summary: 'Add new authentication execution to a flow',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), flowAlias: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsFlow = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/authentication/flows/{flowAlias}/executions/flow',
    tags: ['Authentication Management'],
    summary: 'Add new flow with new execution to existing flow',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), flowAlias: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmAuthenticationFlowsId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/authentication/flows/{id}',
    tags: ['Authentication Management'],
    summary: 'Get authentication flow for id',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .output(AuthenticationFlowRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmAuthenticationFlowsId = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/authentication/flows/{id}',
    tags: ['Authentication Management'],
    summary: 'Update an authentication flow',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.string(),
      alias: v.optional(v.string()),
      description: v.optional(v.string()),
      providerId: v.optional(v.string()),
      topLevel: v.optional(v.boolean()),
      builtIn: v.optional(v.boolean()),
      authenticationExecutions: v.optional(
        v.array(AuthenticationExecutionExportRepresentationSchema),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmAuthenticationFlowsId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/authentication/flows/{id}',
    tags: ['Authentication Management'],
    summary: 'Delete an authentication flow',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmAuthenticationFormActionProviders = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/authentication/form-action-providers',
    tags: ['Authentication Management'],
    summary: 'Get form action providers Returns a stream of form action providers.',
  })
  .input(v.object({ realm: v.string() }))
  .output(v.array(v.record(v.string(), v.any())))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmAuthenticationFormProviders = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/authentication/form-providers',
    tags: ['Authentication Management'],
    summary: 'Get form providers Returns a stream of form providers.',
  })
  .input(v.object({ realm: v.string() }))
  .output(v.array(v.record(v.string(), v.any())))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmAuthenticationPerClientConfigDescription = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/authentication/per-client-config-description',
    tags: ['Authentication Management'],
    summary: 'Get configuration descriptions for all clients',
  })
  .input(v.object({ realm: v.string() }))
  .output(v.record(v.string(), v.array(ConfigPropertyRepresentationSchema)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmAuthenticationRegisterRequiredAction = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/authentication/register-required-action',
    tags: ['Authentication Management'],
    summary: 'Register a new required actions',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmAuthenticationRequiredActions = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/authentication/required-actions',
    tags: ['Authentication Management'],
    summary: 'Get required actions Returns a stream of required actions.',
  })
  .input(v.object({ realm: v.string() }))
  .output(v.array(RequiredActionProviderRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmAuthenticationRequiredActionsAlias = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/authentication/required-actions/{alias}',
    tags: ['Authentication Management'],
    summary: 'Get required action for alias',
  })
  .input(v.object({ realm: v.string(), alias: v.string() }))
  .output(RequiredActionProviderRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmAuthenticationRequiredActionsAlias = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/authentication/required-actions/{alias}',
    tags: ['Authentication Management'],
    summary: 'Update required action',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      alias: v.string(),
      name: v.optional(v.string()),
      providerId: v.optional(v.string()),
      enabled: v.optional(v.boolean()),
      defaultAction: v.optional(v.boolean()),
      priority: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      config: v.optional(v.record(v.string(), v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmAuthenticationRequiredActionsAlias = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/authentication/required-actions/{alias}',
    tags: ['Authentication Management'],
    summary: 'Delete required action',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), alias: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmAuthenticationRequiredActionsAliasConfig = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/authentication/required-actions/{alias}/config',
    tags: ['Authentication Management'],
    summary: 'Get RequiredAction configuration',
  })
  .input(v.object({ realm: v.string(), alias: v.string() }))
  .output(RequiredActionConfigRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmAuthenticationRequiredActionsAliasConfig = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/authentication/required-actions/{alias}/config',
    tags: ['Authentication Management'],
    summary: 'Update RequiredAction configuration',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      alias: v.string(),
      config: v.optional(v.record(v.string(), v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmAuthenticationRequiredActionsAliasConfig = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/authentication/required-actions/{alias}/config',
    tags: ['Authentication Management'],
    summary: 'Delete RequiredAction configuration',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), alias: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmAuthenticationRequiredActionsAliasConfigDescription = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/authentication/required-actions/{alias}/config-description',
    tags: ['Authentication Management'],
    summary: 'Get RequiredAction provider configuration description',
  })
  .input(v.object({ realm: v.string(), alias: v.string() }))
  .output(RequiredActionConfigInfoRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmAuthenticationRequiredActionsAliasLowerPriority = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/authentication/required-actions/{alias}/lower-priority',
    tags: ['Authentication Management'],
    summary: "Lower required action's priority",
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), alias: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmAuthenticationRequiredActionsAliasRaisePriority = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/authentication/required-actions/{alias}/raise-priority',
    tags: ['Authentication Management'],
    summary: "Raise required action's priority",
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), alias: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmAuthenticationUnregisteredRequiredActions = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/authentication/unregistered-required-actions',
    tags: ['Authentication Management'],
    summary: 'Get unregistered required actions Returns a stream of unregistered required actions.',
  })
  .input(v.object({ realm: v.string() }))
  .output(v.array(v.record(v.string(), v.string())))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientDescriptionConverter = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/client-description-converter',
    tags: ['Realms Admin'],
    summary: 'Base path for importing clients under this realm.',
  })
  .input(v.object({ realm: v.string() }))
  .output(ClientRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientPoliciesPolicies = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-policies/policies',
    tags: ['Realms Admin'],
  })
  .input(
    v.object({
      realm: v.string(),
      'include-global-policies': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(ClientPoliciesRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmClientPoliciesPolicies = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/client-policies/policies',
    tags: ['Realms Admin'],
  })
  .input(
    v.object({
      realm: v.string(),
      policies: v.optional(v.array(ClientPolicyRepresentationSchema)),
      globalPolicies: v.optional(v.array(ClientPolicyRepresentationSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientPoliciesProfiles = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-policies/profiles',
    tags: ['Realms Admin'],
  })
  .input(
    v.object({
      realm: v.string(),
      'include-global-profiles': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(ClientProfilesRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmClientPoliciesProfiles = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/client-policies/profiles',
    tags: ['Realms Admin'],
  })
  .input(
    v.object({
      realm: v.string(),
      profiles: v.optional(v.array(ClientProfileRepresentationSchema)),
      globalProfiles: v.optional(v.array(ClientProfileRepresentationSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientRegistrationPolicyProviders = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-registration-policy/providers',
    tags: ['Client Registration Policy'],
    summary: 'Base path for retrieve providers with the configProperties properly filled',
  })
  .input(v.object({ realm: v.string() }))
  .output(v.array(ComponentTypeRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientScopes = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-scopes',
    tags: ['Client Scopes'],
    summary:
      'Get client scopes belonging to the realm Returns a list of client scopes belonging to the realm',
  })
  .input(v.object({ realm: v.string() }))
  .output(v.array(ClientScopeRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientScopes = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/client-scopes',
    tags: ['Client Scopes'],
    summary: 'Create a new client scope Client Scope’s name must be unique!',
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      protocol: v.optional(v.string()),
      attributes: v.optional(v.record(v.string(), v.string())),
      protocolMappers: v.optional(v.array(ProtocolMapperRepresentationSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientScopesClientScopeId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-scopes/{client-scope-id}',
    tags: ['Client Scopes'],
    summary: 'Get representation of the client scope',
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
  .output(ClientScopeRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmClientScopesClientScopeId = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/client-scopes/{client-scope-id}',
    tags: ['Client Scopes'],
    summary: 'Update the client scope',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'client-scope-id': v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      protocol: v.optional(v.string()),
      attributes: v.optional(v.record(v.string(), v.string())),
      protocolMappers: v.optional(v.array(ProtocolMapperRepresentationSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmClientScopesClientScopeId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/client-scopes/{client-scope-id}',
    tags: ['Client Scopes'],
    summary: 'Delete the client scope',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersAddModels = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/protocol-mappers/add-models',
    tags: ['Protocol Mappers'],
    summary: 'Create multiple mappers',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModels = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/protocol-mappers/models',
    tags: ['Protocol Mappers'],
    summary: 'Get mappers',
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
  .output(v.array(ProtocolMapperRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModels = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/protocol-mappers/models',
    tags: ['Protocol Mappers'],
    summary: 'Create a mapper',
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      'client-scope-id': v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      protocol: v.optional(v.string()),
      protocolMapper: v.optional(v.string()),
      consentRequired: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      consentText: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
      config: v.optional(v.record(v.string(), v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/protocol-mappers/models/{id}',
    tags: ['Protocol Mappers'],
    summary: 'Get mapper by id',
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }))
  .output(ProtocolMapperRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsId = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/protocol-mappers/models/{id}',
    tags: ['Protocol Mappers'],
    summary: 'Update the mapper',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'client-scope-id': v.string(),
      id: v.string(),
      name: v.optional(v.string()),
      protocol: v.optional(v.string()),
      protocolMapper: v.optional(v.string()),
      consentRequired: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      consentText: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
      config: v.optional(v.record(v.string(), v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/protocol-mappers/models/{id}',
    tags: ['Protocol Mappers'],
    summary: 'Delete the mapper',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersProtocolProtocol = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/protocol-mappers/protocol/{protocol}',
    tags: ['Protocol Mappers'],
    summary: 'Get mappers by name for a specific protocol',
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string(), protocol: v.string() }))
  .output(v.array(ProtocolMapperRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappings = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/scope-mappings',
    tags: ['Scope Mappings'],
    summary: 'Get all scope mappings for the client',
    deprecated: true,
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
  .output(MappingsRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClient = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/scope-mappings/clients/{client}',
    tags: ['Scope Mappings'],
    summary: "Get the roles associated with a client's scope Returns roles for the client.",
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClient = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/scope-mappings/clients/{client}',
    tags: ['Scope Mappings'],
    summary: "Add client-level roles to the client's scope",
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClient = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/scope-mappings/clients/{client}',
    tags: ['Scope Mappings'],
    summary: "Remove client-level roles from the client's scope.",
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientAvailable = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/scope-mappings/clients/{client}/available',
    tags: ['Scope Mappings'],
    summary:
      "The available client-level roles Returns the roles for the client that can be associated with the client's scope",
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientComposite = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/scope-mappings/clients/{client}/composite',
    tags: ['Scope Mappings'],
    summary:
      "Get effective client roles Returns the roles for the client that are associated with the client's scope.",
  })
  .input(
    v.object({
      realm: v.string(),
      'client-scope-id': v.string(),
      client: v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealm = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/scope-mappings/realm',
    tags: ['Scope Mappings'],
    summary: "Get realm-level roles associated with the client's scope",
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealm = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/scope-mappings/realm',
    tags: ['Scope Mappings'],
    summary: "Add a set of realm-level roles to the client's scope",
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealm = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/scope-mappings/realm',
    tags: ['Scope Mappings'],
    summary: "Remove a set of realm-level roles from the client's scope",
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmAvailable = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/scope-mappings/realm/available',
    tags: ['Scope Mappings'],
    summary: "Get realm-level roles that are available to attach to this client's scope",
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmComposite = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/scope-mappings/realm/composite',
    tags: ['Scope Mappings'],
    summary:
      'Get effective realm-level roles associated with the client’s scope What this does is recurse any composite roles associated with the client’s scope and adds the roles to this lists.',
    description:
      'The method is really to show a comprehensive total view of realm-level roles associated with the client.',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-scope-id': v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientSessionStats = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-session-stats',
    tags: ['Realms Admin'],
    summary: 'Get client session stats Returns a JSON map.',
    description:
      'The key is the client id, the value is the number of sessions that currently are active with that client. Only clients that actually have a session associated with them will be in this map.',
  })
  .input(v.object({ realm: v.string() }))
  .output(v.array(v.record(v.string(), v.string())))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientTemplates = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-templates',
    tags: ['Client Scopes'],
    summary:
      'Get client scopes belonging to the realm Returns a list of client scopes belonging to the realm',
  })
  .input(v.object({ realm: v.string() }))
  .output(v.array(ClientScopeRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientTemplates = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/client-templates',
    tags: ['Client Scopes'],
    summary: 'Create a new client scope Client Scope’s name must be unique!',
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      protocol: v.optional(v.string()),
      attributes: v.optional(v.record(v.string(), v.string())),
      protocolMappers: v.optional(v.array(ProtocolMapperRepresentationSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientTemplatesClientScopeId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-templates/{client-scope-id}',
    tags: ['Client Scopes'],
    summary: 'Get representation of the client scope',
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
  .output(ClientScopeRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmClientTemplatesClientScopeId = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/client-templates/{client-scope-id}',
    tags: ['Client Scopes'],
    summary: 'Update the client scope',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'client-scope-id': v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      protocol: v.optional(v.string()),
      attributes: v.optional(v.record(v.string(), v.string())),
      protocolMappers: v.optional(v.array(ProtocolMapperRepresentationSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmClientTemplatesClientScopeId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/client-templates/{client-scope-id}',
    tags: ['Client Scopes'],
    summary: 'Delete the client scope',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersAddModels = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/client-templates/{client-scope-id}/protocol-mappers/add-models',
    tags: ['Protocol Mappers'],
    summary: 'Create multiple mappers',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModels = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-templates/{client-scope-id}/protocol-mappers/models',
    tags: ['Protocol Mappers'],
    summary: 'Get mappers',
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
  .output(v.array(ProtocolMapperRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModels = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/client-templates/{client-scope-id}/protocol-mappers/models',
    tags: ['Protocol Mappers'],
    summary: 'Create a mapper',
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      'client-scope-id': v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      protocol: v.optional(v.string()),
      protocolMapper: v.optional(v.string()),
      consentRequired: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      consentText: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
      config: v.optional(v.record(v.string(), v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-templates/{client-scope-id}/protocol-mappers/models/{id}',
    tags: ['Protocol Mappers'],
    summary: 'Get mapper by id',
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }))
  .output(ProtocolMapperRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsId = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/client-templates/{client-scope-id}/protocol-mappers/models/{id}',
    tags: ['Protocol Mappers'],
    summary: 'Update the mapper',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'client-scope-id': v.string(),
      id: v.string(),
      name: v.optional(v.string()),
      protocol: v.optional(v.string()),
      protocolMapper: v.optional(v.string()),
      consentRequired: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      consentText: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
      config: v.optional(v.record(v.string(), v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/client-templates/{client-scope-id}/protocol-mappers/models/{id}',
    tags: ['Protocol Mappers'],
    summary: 'Delete the mapper',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersProtocolProtocol = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-templates/{client-scope-id}/protocol-mappers/protocol/{protocol}',
    tags: ['Protocol Mappers'],
    summary: 'Get mappers by name for a specific protocol',
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string(), protocol: v.string() }))
  .output(v.array(ProtocolMapperRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappings = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-templates/{client-scope-id}/scope-mappings',
    tags: ['Scope Mappings'],
    summary: 'Get all scope mappings for the client',
    deprecated: true,
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
  .output(MappingsRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClient = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-templates/{client-scope-id}/scope-mappings/clients/{client}',
    tags: ['Scope Mappings'],
    summary: "Get the roles associated with a client's scope Returns roles for the client.",
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClient = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/client-templates/{client-scope-id}/scope-mappings/clients/{client}',
    tags: ['Scope Mappings'],
    summary: "Add client-level roles to the client's scope",
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClient = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/client-templates/{client-scope-id}/scope-mappings/clients/{client}',
    tags: ['Scope Mappings'],
    summary: "Remove client-level roles from the client's scope.",
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientAvailable = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-templates/{client-scope-id}/scope-mappings/clients/{client}/available',
    tags: ['Scope Mappings'],
    summary:
      "The available client-level roles Returns the roles for the client that can be associated with the client's scope",
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientComposite = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-templates/{client-scope-id}/scope-mappings/clients/{client}/composite',
    tags: ['Scope Mappings'],
    summary:
      "Get effective client roles Returns the roles for the client that are associated with the client's scope.",
  })
  .input(
    v.object({
      realm: v.string(),
      'client-scope-id': v.string(),
      client: v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealm = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-templates/{client-scope-id}/scope-mappings/realm',
    tags: ['Scope Mappings'],
    summary: "Get realm-level roles associated with the client's scope",
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealm = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/client-templates/{client-scope-id}/scope-mappings/realm',
    tags: ['Scope Mappings'],
    summary: "Add a set of realm-level roles to the client's scope",
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealm = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/client-templates/{client-scope-id}/scope-mappings/realm',
    tags: ['Scope Mappings'],
    summary: "Remove a set of realm-level roles from the client's scope",
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmAvailable = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-templates/{client-scope-id}/scope-mappings/realm/available',
    tags: ['Scope Mappings'],
    summary: "Get realm-level roles that are available to attach to this client's scope",
  })
  .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmComposite = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-templates/{client-scope-id}/scope-mappings/realm/composite',
    tags: ['Scope Mappings'],
    summary:
      'Get effective realm-level roles associated with the client’s scope What this does is recurse any composite roles associated with the client’s scope and adds the roles to this lists.',
    description:
      'The method is really to show a comprehensive total view of realm-level roles associated with the client.',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-scope-id': v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientTypes = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/client-types',
    tags: ['Realms Admin'],
    summary: 'List all client types available in the current realm',
    description:
      'This endpoint returns a list of both global and realm level client types and the attributes they set',
  })
  .input(v.object({ realm: v.string() }))
  .output(ClientTypesRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmClientTypes = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/client-types',
    tags: ['Realms Admin'],
    summary: 'Update a client type',
    description: 'This endpoint allows you to update a realm level client type',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'client-types': v.optional(v.array(ClientTypeRepresentationSchema)),
      'global-client-types': v.optional(v.array(ClientTypeRepresentationSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClients = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients',
    tags: ['Clients'],
    summary: 'Get clients belonging to the realm.',
    description:
      'If a client can’t be retrieved from the storage due to a problem with the underlying storage, it is silently removed from the returned list. This ensures that concurrent modifications to the list don’t prevent callers from retrieving this list.',
  })
  .input(
    v.object({
      realm: v.string(),
      clientId: v.optional(v.string()),
      first: v.optional(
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
      ),
      max: v.optional(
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
      ),
      q: v.optional(v.string()),
      search: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      viewableOnly: v.optional(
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
  )
  .output(v.array(ClientRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClients = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/clients',
    tags: ['Clients'],
    summary: 'Create a new client Client’s client_id must be unique!',
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.optional(v.string()),
      clientId: v.optional(v.string()),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      type: v.optional(v.string()),
      rootUrl: v.optional(v.string()),
      adminUrl: v.optional(v.string()),
      baseUrl: v.optional(v.string()),
      surrogateAuthRequired: v.optional(v.boolean()),
      enabled: v.optional(v.boolean()),
      alwaysDisplayInConsole: v.optional(v.boolean()),
      clientAuthenticatorType: v.optional(v.string()),
      secret: v.optional(v.string()),
      registrationAccessToken: v.optional(v.string()),
      defaultRoles: v.optional(v.pipe(v.array(v.string()), v.metadata({ deprecated: true }))),
      redirectUris: v.optional(v.array(v.string())),
      webOrigins: v.optional(v.array(v.string())),
      notBefore: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      bearerOnly: v.optional(v.boolean()),
      consentRequired: v.optional(v.boolean()),
      standardFlowEnabled: v.optional(v.boolean()),
      implicitFlowEnabled: v.optional(v.boolean()),
      directAccessGrantsEnabled: v.optional(v.boolean()),
      serviceAccountsEnabled: v.optional(v.boolean()),
      authorizationServicesEnabled: v.optional(v.boolean()),
      directGrantsOnly: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      publicClient: v.optional(v.boolean()),
      frontchannelLogout: v.optional(v.boolean()),
      protocol: v.optional(v.string()),
      attributes: v.optional(v.record(v.string(), v.string())),
      authenticationFlowBindingOverrides: v.optional(v.record(v.string(), v.string())),
      fullScopeAllowed: v.optional(v.boolean()),
      nodeReRegistrationTimeout: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      registeredNodes: v.optional(
        v.record(
          v.string(),
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      protocolMappers: v.optional(v.array(ProtocolMapperRepresentationSchema)),
      clientTemplate: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
      useTemplateConfig: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      useTemplateScope: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      useTemplateMappers: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      defaultClientScopes: v.optional(v.array(v.string())),
      optionalClientScopes: v.optional(v.array(v.string())),
      authorizationSettings: v.optional(ResourceServerRepresentationSchema),
      access: v.optional(v.record(v.string(), v.boolean())),
      origin: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsInitialAccess = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients-initial-access',
    tags: ['Client Initial Access'],
  })
  .input(v.object({ realm: v.string() }))
  .output(v.array(ClientInitialAccessPresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientsInitialAccess = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/clients-initial-access',
    tags: ['Client Initial Access'],
    summary: 'Create a new initial access token.',
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      expiration: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      count: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      webOrigins: v.optional(v.array(v.string())),
    }),
  )
  .output(ClientInitialAccessCreatePresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmClientsInitialAccessId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/clients-initial-access/{id}',
    tags: ['Client Initial Access'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuid = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}',
    tags: ['Clients'],
    summary: 'Get representation of the client',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .output(ClientRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmClientsClientUuid = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/clients/{client-uuid}',
    tags: ['Clients'],
    summary: 'Update the client',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      id: v.optional(v.string()),
      clientId: v.optional(v.string()),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      type: v.optional(v.string()),
      rootUrl: v.optional(v.string()),
      adminUrl: v.optional(v.string()),
      baseUrl: v.optional(v.string()),
      surrogateAuthRequired: v.optional(v.boolean()),
      enabled: v.optional(v.boolean()),
      alwaysDisplayInConsole: v.optional(v.boolean()),
      clientAuthenticatorType: v.optional(v.string()),
      secret: v.optional(v.string()),
      registrationAccessToken: v.optional(v.string()),
      defaultRoles: v.optional(v.pipe(v.array(v.string()), v.metadata({ deprecated: true }))),
      redirectUris: v.optional(v.array(v.string())),
      webOrigins: v.optional(v.array(v.string())),
      notBefore: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      bearerOnly: v.optional(v.boolean()),
      consentRequired: v.optional(v.boolean()),
      standardFlowEnabled: v.optional(v.boolean()),
      implicitFlowEnabled: v.optional(v.boolean()),
      directAccessGrantsEnabled: v.optional(v.boolean()),
      serviceAccountsEnabled: v.optional(v.boolean()),
      authorizationServicesEnabled: v.optional(v.boolean()),
      directGrantsOnly: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      publicClient: v.optional(v.boolean()),
      frontchannelLogout: v.optional(v.boolean()),
      protocol: v.optional(v.string()),
      attributes: v.optional(v.record(v.string(), v.string())),
      authenticationFlowBindingOverrides: v.optional(v.record(v.string(), v.string())),
      fullScopeAllowed: v.optional(v.boolean()),
      nodeReRegistrationTimeout: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      registeredNodes: v.optional(
        v.record(
          v.string(),
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      protocolMappers: v.optional(v.array(ProtocolMapperRepresentationSchema)),
      clientTemplate: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
      useTemplateConfig: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      useTemplateScope: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      useTemplateMappers: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      defaultClientScopes: v.optional(v.array(v.string())),
      optionalClientScopes: v.optional(v.array(v.string())),
      authorizationSettings: v.optional(ResourceServerRepresentationSchema),
      access: v.optional(v.record(v.string(), v.boolean())),
      origin: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmClientsClientUuid = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/clients/{client-uuid}',
    tags: ['Clients'],
    summary: 'Delete the client',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServer = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .output(ResourceServerRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmClientsClientUuidAuthzResourceServer = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      id: v.optional(v.string()),
      clientId: v.optional(v.string()),
      name: v.optional(v.string()),
      allowRemoteResourceManagement: v.optional(v.boolean()),
      policyEnforcementMode: v.optional(PolicyEnforcementModeSchema),
      resources: v.optional(v.array(ResourceRepresentationSchema)),
      policies: v.optional(v.array(PolicyRepresentationSchema)),
      scopes: v.optional(v.array(ScopeRepresentationSchema)),
      decisionStrategy: v.optional(DecisionStrategySchema),
      authorizationSchema: v.optional(AuthorizationSchemaSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerImport = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/import',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      id: v.optional(v.string()),
      clientId: v.optional(v.string()),
      name: v.optional(v.string()),
      allowRemoteResourceManagement: v.optional(v.boolean()),
      policyEnforcementMode: v.optional(PolicyEnforcementModeSchema),
      resources: v.optional(v.array(ResourceRepresentationSchema)),
      policies: v.optional(v.array(PolicyRepresentationSchema)),
      scopes: v.optional(v.array(ScopeRepresentationSchema)),
      decisionStrategy: v.optional(DecisionStrategySchema),
      authorizationSchema: v.optional(AuthorizationSchemaSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermission = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/permission',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      fields: v.optional(v.string()),
      first: v.optional(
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
      ),
      max: v.optional(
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
      name: v.optional(v.string()),
      owner: v.optional(v.string()),
      permission: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      policyId: v.optional(v.string()),
      resource: v.optional(v.string()),
      resourceType: v.optional(v.string()),
      scope: v.optional(v.string()),
      type: v.optional(v.string()),
    }),
  )
  .output(v.array(AbstractPolicyRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermission = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/permission',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionEvaluate = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/permission/evaluate',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      context: v.optional(v.record(v.string(), v.record(v.string(), v.string()))),
      resources: v.optional(v.array(ResourceRepresentationSchema)),
      resourceType: v.optional(v.string()),
      clientId: v.optional(v.string()),
      userId: v.optional(v.string()),
      roleIds: v.optional(v.array(v.string())),
      entitlements: v.optional(v.boolean()),
    }),
  )
  .output(PolicyEvaluationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionProviders = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/permission/providers',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .output(v.array(PolicyProviderRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionSearch = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/permission/search',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      fields: v.optional(v.string()),
      name: v.optional(v.string()),
    }),
  )
  .output(AbstractPolicyRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicy = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/policy',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      fields: v.optional(v.string()),
      first: v.optional(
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
      ),
      max: v.optional(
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
      name: v.optional(v.string()),
      owner: v.optional(v.string()),
      permission: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      policyId: v.optional(v.string()),
      resource: v.optional(v.string()),
      resourceType: v.optional(v.string()),
      scope: v.optional(v.string()),
      type: v.optional(v.string()),
    }),
  )
  .output(v.array(AbstractPolicyRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicy = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/policy',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyEvaluate = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/policy/evaluate',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      context: v.optional(v.record(v.string(), v.record(v.string(), v.string()))),
      resources: v.optional(v.array(ResourceRepresentationSchema)),
      resourceType: v.optional(v.string()),
      clientId: v.optional(v.string()),
      userId: v.optional(v.string()),
      roleIds: v.optional(v.array(v.string())),
      entitlements: v.optional(v.boolean()),
    }),
  )
  .output(PolicyEvaluationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyProviders = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/policy/providers',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .output(v.array(PolicyProviderRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicySearch = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/policy/search',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      fields: v.optional(v.string()),
      name: v.optional(v.string()),
    }),
  )
  .output(AbstractPolicyRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResource = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/resource',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      _id: v.optional(v.string()),
      deep: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exactName: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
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
      ),
      matchingUri: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      max: v.optional(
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
      name: v.optional(v.string()),
      owner: v.optional(v.string()),
      scope: v.optional(v.string()),
      type: v.optional(v.string()),
      uri: v.optional(v.string()),
    }),
  )
  .output(v.array(ResourceRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerResource = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/resource',
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      _id: v.optional(v.string()),
      deep: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exactName: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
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
      ),
      matchingUri: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      max: v.optional(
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
      name: v.optional(v.string()),
      owner: v.optional(v.string()),
      scope: v.optional(v.string()),
      type: v.optional(v.string()),
      uri: v.optional(v.string()),
      uris: v.optional(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      scopes: v.optional(
        v.pipe(
          v.array(ScopeRepresentationSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      icon_uri: v.optional(v.string()),
      ownerManagedAccess: v.optional(v.boolean()),
      displayName: v.optional(v.string()),
      attributes: v.optional(v.record(v.string(), v.array(v.string()))),
      scopesUma: v.optional(
        v.pipe(
          v.array(ScopeRepresentationSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .output(ResourceRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceSearch = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/resource/search',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      _id: v.optional(v.string()),
      deep: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exactName: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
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
      ),
      matchingUri: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      max: v.optional(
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
      name: v.optional(v.string()),
      owner: v.optional(v.string()),
      scope: v.optional(v.string()),
      type: v.optional(v.string()),
      uri: v.optional(v.string()),
    }),
  )
  .output(ResourceRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/resource/{resource-id}',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      'resource-id': v.string(),
      _id: v.optional(v.string()),
      deep: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exactName: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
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
      ),
      matchingUri: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      max: v.optional(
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
      name: v.optional(v.string()),
      owner: v.optional(v.string()),
      scope: v.optional(v.string()),
      type: v.optional(v.string()),
      uri: v.optional(v.string()),
    }),
  )
  .output(ResourceRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceId = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/resource/{resource-id}',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      'resource-id': v.string(),
      _id: v.optional(v.string()),
      deep: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exactName: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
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
      ),
      matchingUri: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      max: v.optional(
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
      name: v.optional(v.string()),
      owner: v.optional(v.string()),
      scope: v.optional(v.string()),
      type: v.optional(v.string()),
      uri: v.optional(v.string()),
      uris: v.optional(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      scopes: v.optional(
        v.pipe(
          v.array(ScopeRepresentationSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      icon_uri: v.optional(v.string()),
      ownerManagedAccess: v.optional(v.boolean()),
      displayName: v.optional(v.string()),
      attributes: v.optional(v.record(v.string(), v.array(v.string()))),
      scopesUma: v.optional(
        v.pipe(
          v.array(ScopeRepresentationSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/resource/{resource-id}',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      'resource-id': v.string(),
      _id: v.optional(v.string()),
      deep: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exactName: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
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
      ),
      matchingUri: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      max: v.optional(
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
      name: v.optional(v.string()),
      owner: v.optional(v.string()),
      scope: v.optional(v.string()),
      type: v.optional(v.string()),
      uri: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdAttributes =
  os
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/resource/{resource-id}/attributes',
    })
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        'resource-id': v.string(),
        _id: v.optional(v.string()),
        deep: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        exactName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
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
        ),
        matchingUri: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max: v.optional(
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
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdPermissions =
  os
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/resource/{resource-id}/permissions',
    })
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        'resource-id': v.string(),
        _id: v.optional(v.string()),
        deep: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        exactName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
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
        ),
        matchingUri: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max: v.optional(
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
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
      }),
    )
    .output(v.array(PolicyRepresentationSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdScopes = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/resource/{resource-id}/scopes',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      'resource-id': v.string(),
      _id: v.optional(v.string()),
      deep: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exactName: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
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
      ),
      matchingUri: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      max: v.optional(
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
      name: v.optional(v.string()),
      owner: v.optional(v.string()),
      scope: v.optional(v.string()),
      type: v.optional(v.string()),
      uri: v.optional(v.string()),
    }),
  )
  .output(v.array(ScopeRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScope = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/scope',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      first: v.optional(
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
      ),
      max: v.optional(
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
      ),
      name: v.optional(v.string()),
      scopeId: v.optional(v.string()),
    }),
  )
  .output(v.array(ScopeRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientsClientUuidAuthzResourceServerScope = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/scope',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      iconUri: v.optional(v.string()),
      policies: v.optional(v.array(PolicyRepresentationSchema)),
      resources: v.optional(v.array(ResourceRepresentationSchema)),
      displayName: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeSearch = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/scope/search',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), name: v.optional(v.string()) }))
  .output(v.array(ScopeRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/scope/{scope-id}',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), 'scope-id': v.string() }))
  .output(ScopeRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeId = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/scope/{scope-id}',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      'scope-id': v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      iconUri: v.optional(v.string()),
      policies: v.optional(v.array(PolicyRepresentationSchema)),
      resources: v.optional(v.array(ResourceRepresentationSchema)),
      displayName: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/scope/{scope-id}',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), 'scope-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdPermissions = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/scope/{scope-id}/permissions',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), 'scope-id': v.string() }))
  .output(v.array(PolicyRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdResources = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/scope/{scope-id}/resources',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), 'scope-id': v.string() }))
  .output(v.array(ResourceRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidAuthzResourceServerSettings = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/settings',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .output(ResourceServerRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidCertificatesAttr = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/certificates/{attr}',
    tags: ['Client Attribute Certificate'],
    summary: 'Get key info',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }))
  .output(CertificateRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrDownload = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/clients/{client-uuid}/certificates/{attr}/download',
    tags: ['Client Attribute Certificate'],
    summary: 'Get a keystore file for the client, containing the public certificate',
    deprecated: true,
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      attr: v.string(),
      realmCertificate: v.optional(v.boolean()),
      storePassword: v.optional(v.string()),
      keyPassword: v.optional(v.string()),
      keyAlias: v.optional(v.string()),
      realmAlias: v.optional(v.string()),
      format: v.optional(v.string()),
      keySize: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      validity: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerate = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/clients/{client-uuid}/certificates/{attr}/generate',
    tags: ['Client Attribute Certificate'],
    summary: 'Generate a new certificate with new key pair',
    deprecated: true,
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }))
  .output(CertificateRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerateAndDownload = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/clients/{client-uuid}/certificates/{attr}/generate-and-download',
    tags: ['Client Attribute Certificate'],
    summary:
      'Generate a new keypair and certificate, and get the private key file\n\nGenerates a keypair and certificate and serves the private key in a specified keystore format.\nOnly generated public certificate is saved in Keycloak DB - the private key is not.',
    deprecated: true,
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      attr: v.string(),
      realmCertificate: v.optional(v.boolean()),
      storePassword: v.optional(v.string()),
      keyPassword: v.optional(v.string()),
      keyAlias: v.optional(v.string()),
      realmAlias: v.optional(v.string()),
      format: v.optional(v.string()),
      keySize: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      validity: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrUpload = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/clients/{client-uuid}/certificates/{attr}/upload',
    tags: ['Client Attribute Certificate'],
    summary: 'Upload only certificate, not private key',
    deprecated: true,
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }))
  .output(CertificateRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientsClientUuidCertificatesAttrUploadCertificate = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/clients/{client-uuid}/certificates/{attr}/upload-certificate',
    tags: ['Client Attribute Certificate'],
    summary: 'Upload only certificate, not private key',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }))
  .output(CertificateRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidClientSecret = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/client-secret',
    tags: ['Clients'],
    summary: 'Get the client secret',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .output(CredentialRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientsClientUuidClientSecret = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/clients/{client-uuid}/client-secret',
    tags: ['Clients'],
    summary: 'Generate a new secret for the client',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .output(CredentialRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidClientSecretRotated = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/client-secret/rotated',
    tags: ['Clients'],
    summary: 'Get the rotated client secret',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .output(CredentialRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmClientsClientUuidClientSecretRotated = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/clients/{client-uuid}/client-secret/rotated',
    tags: ['Clients'],
    summary: 'Invalidate the rotated secret for the client',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidDefaultClientScopes = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/default-client-scopes',
    tags: ['Clients'],
    summary: 'Get default client scopes.  Only name and ids are returned.',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .output(v.array(ClientScopeRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeId = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/clients/{client-uuid}/default-client-scopes/{clientScopeId}',
    tags: ['Clients'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), clientScopeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/clients/{client-uuid}/default-client-scopes/{clientScopeId}',
    tags: ['Clients'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), clientScopeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleAccessToken = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/evaluate-scopes/generate-example-access-token',
    tags: ['Clients'],
    summary: 'Create JSON with payload of example access token',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      audience: v.optional(v.string()),
      scope: v.optional(v.string()),
      userId: v.optional(v.string()),
    }),
  )
  .output(AccessTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleIdToken = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/evaluate-scopes/generate-example-id-token',
    tags: ['Clients'],
    summary: 'Create JSON with payload of example id token',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      audience: v.optional(v.string()),
      scope: v.optional(v.string()),
      userId: v.optional(v.string()),
    }),
  )
  .output(IDTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleSamlResponse = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/evaluate-scopes/generate-example-saml-response',
    tags: ['Clients'],
    summary: 'Create JSON with an example SAML response as payload',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      audience: v.optional(v.string()),
      scope: v.optional(v.string()),
      userId: v.optional(v.string()),
    }),
  )
  .output(SamlExampleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleUserinfo = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/evaluate-scopes/generate-example-userinfo',
    tags: ['Clients'],
    summary: 'Create JSON with payload of example user info',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      scope: v.optional(v.string()),
      userId: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesProtocolMappers = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/evaluate-scopes/protocol-mappers',
    tags: ['Clients'],
    summary:
      'Return list of all protocol mappers, which will be used when generating tokens issued for particular client.',
    description:
      'This means protocol mappers assigned to this client directly and protocol mappers assigned to all client scopes of this client.',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), scope: v.optional(v.string()) }))
  .output(v.array(ProtocolMapperEvaluationRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdGranted =
  os
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/evaluate-scopes/scope-mappings/{roleContainerId}/granted',
      tags: ['Clients'],
      summary:
        'Get effective scope mapping of all roles of particular role container, which this client is defacto allowed to have in the accessToken issued for him.',
      description:
        'This contains scope mappings, which this client has directly, as well as scope mappings, which are granted to all client scopes, which are linked with this client.',
    })
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        roleContainerId: v.string(),
        scope: v.optional(v.string()),
      }),
    )
    .output(v.array(RoleRepresentationSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdNotGranted =
  os
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/evaluate-scopes/scope-mappings/{roleContainerId}/not-granted',
      tags: ['Clients'],
      summary:
        "Get roles, which this client doesn't have scope for and can't have them in the accessToken issued for him.",
      description:
        'Defacto all the other roles of particular role container, which are not in {@link #getGrantedScopeMappings()}',
    })
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        roleContainerId: v.string(),
        scope: v.optional(v.string()),
      }),
    )
    .output(v.array(RoleRepresentationSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidInstallationProvidersProviderId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/installation/providers/{providerId}',
    tags: ['Clients'],
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), providerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidManagementPermissions = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/management/permissions',
    tags: ['Clients'],
    summary:
      'Return object stating whether client Authorization permissions have been initialized or not and a reference',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .output(ManagementPermissionReferenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmClientsClientUuidManagementPermissions = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/clients/{client-uuid}/management/permissions',
    tags: ['Clients'],
    summary:
      'Return object stating whether client Authorization permissions have been initialized or not and a reference',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      enabled: v.optional(v.boolean()),
      resource: v.optional(v.string()),
      scopePermissions: v.optional(v.record(v.string(), v.string())),
    }),
  )
  .output(ManagementPermissionReferenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientsClientUuidNodes = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/clients/{client-uuid}/nodes',
    tags: ['Clients'],
    summary:
      'Register a cluster node with the client Manually register cluster node to this client - usually it’s not needed to call this directly as adapter should handle by sending registration request to Keycloak',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmClientsClientUuidNodesNode = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/clients/{client-uuid}/nodes/{node}',
    tags: ['Clients'],
    summary: 'Unregister a cluster node from the client',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), node: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidOfflineSessionCount = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/offline-session-count',
    tags: ['Clients'],
    summary:
      'Get application offline session count Returns a number of offline user sessions associated with this client { "count": number }',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .output(
    v.record(
      v.string(),
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidOfflineSessions = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/offline-sessions',
    tags: ['Clients'],
    summary:
      'Get offline sessions for client. Returns a list of offline user sessions associated with this client',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      first: v.optional(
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
      ),
      max: v.optional(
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
    }),
  )
  .output(v.array(UserSessionRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidOptionalClientScopes = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/optional-client-scopes',
    tags: ['Clients'],
    summary: 'Get optional client scopes.  Only name and ids are returned.',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .output(v.array(ClientScopeRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeId = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/clients/{client-uuid}/optional-client-scopes/{clientScopeId}',
    tags: ['Clients'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), clientScopeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/clients/{client-uuid}/optional-client-scopes/{clientScopeId}',
    tags: ['Clients'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), clientScopeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientsClientUuidProtocolMappersAddModels = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/clients/{client-uuid}/protocol-mappers/add-models',
    tags: ['Protocol Mappers'],
    summary: 'Create multiple mappers',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidProtocolMappersModels = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/protocol-mappers/models',
    tags: ['Protocol Mappers'],
    summary: 'Get mappers',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .output(v.array(ProtocolMapperRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientsClientUuidProtocolMappersModels = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/clients/{client-uuid}/protocol-mappers/models',
    tags: ['Protocol Mappers'],
    summary: 'Create a mapper',
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      protocol: v.optional(v.string()),
      protocolMapper: v.optional(v.string()),
      consentRequired: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      consentText: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
      config: v.optional(v.record(v.string(), v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidProtocolMappersModelsId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/protocol-mappers/models/{id}',
    tags: ['Protocol Mappers'],
    summary: 'Get mapper by id',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), id: v.string() }))
  .output(ProtocolMapperRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmClientsClientUuidProtocolMappersModelsId = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/clients/{client-uuid}/protocol-mappers/models/{id}',
    tags: ['Protocol Mappers'],
    summary: 'Update the mapper',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      id: v.string(),
      name: v.optional(v.string()),
      protocol: v.optional(v.string()),
      protocolMapper: v.optional(v.string()),
      consentRequired: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      consentText: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
      config: v.optional(v.record(v.string(), v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmClientsClientUuidProtocolMappersModelsId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/clients/{client-uuid}/protocol-mappers/models/{id}',
    tags: ['Protocol Mappers'],
    summary: 'Delete the mapper',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidProtocolMappersProtocolProtocol = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/protocol-mappers/protocol/{protocol}',
    tags: ['Protocol Mappers'],
    summary: 'Get mappers by name for a specific protocol',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), protocol: v.string() }))
  .output(v.array(ProtocolMapperRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientsClientUuidPushRevocation = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/clients/{client-uuid}/push-revocation',
    tags: ['Clients'],
    summary:
      "Push the client's revocation policy to its admin URL If the client has an admin URL, push revocation policy to it.",
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .output(GlobalRequestResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientsClientUuidRegistrationAccessToken = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/clients/{client-uuid}/registration-access-token',
    tags: ['Clients'],
    summary: 'Generate a new registration access token for the client',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .output(ClientRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidRoles = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/roles',
    tags: ['Roles'],
    summary: 'Get all roles for the realm or client',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      first: v.optional(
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
      ),
      max: v.optional(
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
      ),
      search: v.optional(v.optional(v.string(), '')),
    }),
  )
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientsClientUuidRoles = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/clients/{client-uuid}/roles',
    tags: ['Roles'],
    summary: 'Create a new role for the realm or client',
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      scopeParamRequired: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      composite: v.optional(v.boolean()),
      composites: v.optional(CompositesSchema),
      clientRole: v.optional(v.boolean()),
      containerId: v.optional(v.string()),
      attributes: v.optional(v.record(v.string(), v.array(v.string()))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidRolesRoleName = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/roles/{role-name}',
    tags: ['Roles'],
    summary: 'Get a role by name',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }))
  .output(RoleRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmClientsClientUuidRolesRoleName = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/clients/{client-uuid}/roles/{role-name}',
    tags: ['Roles'],
    summary: 'Update a role by name',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      'role-name': v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      scopeParamRequired: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      composite: v.optional(v.boolean()),
      composites: v.optional(CompositesSchema),
      clientRole: v.optional(v.boolean()),
      containerId: v.optional(v.string()),
      attributes: v.optional(v.record(v.string(), v.array(v.string()))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmClientsClientUuidRolesRoleName = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/clients/{client-uuid}/roles/{role-name}',
    tags: ['Roles'],
    summary: 'Delete a role by name',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameComposites = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/roles/{role-name}/composites',
    tags: ['Roles'],
    summary: 'Get composites of the role',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientsClientUuidRolesRoleNameComposites = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/clients/{client-uuid}/roles/{role-name}/composites',
    tags: ['Roles'],
    summary: 'Add a composite to the role',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmClientsClientUuidRolesRoleNameComposites = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/clients/{client-uuid}/roles/{role-name}/composites',
    tags: ['Roles'],
    summary: "Remove roles from the role's composite",
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesClientsTargetClientUuid = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/roles/{role-name}/composites/clients/{targetClientUuid}',
    tags: ['Roles'],
    summary: "Get client-level roles for the client that are in the role's composite",
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      'role-name': v.string(),
      targetClientUuid: v.string(),
    }),
  )
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesRealm = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/roles/{role-name}/composites/realm',
    tags: ['Roles'],
    summary: "Get realm-level roles of the role's composite",
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameGroups = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/roles/{role-name}/groups',
    tags: ['Roles'],
    summary: 'Returns a stream of groups that have the specified role name',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      'role-name': v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      first: v.optional(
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
      ),
      max: v.optional(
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
    }),
  )
  .output(v.array(GroupRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissions = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/roles/{role-name}/management/permissions',
    tags: ['Roles'],
    summary:
      'Return object stating whether role Authorization permissions have been initialized or not and a reference',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }))
  .output(ManagementPermissionReferenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissions = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/clients/{client-uuid}/roles/{role-name}/management/permissions',
    tags: ['Roles'],
    summary:
      'Return object stating whether role Authorization permissions have been initialized or not and a reference',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      'role-name': v.string(),
      enabled: v.optional(v.boolean()),
      resource: v.optional(v.string()),
      scopePermissions: v.optional(v.record(v.string(), v.string())),
    }),
  )
  .output(ManagementPermissionReferenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidRolesRoleNameUsers = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/roles/{role-name}/users',
    tags: ['Roles'],
    summary: 'Returns a stream of users that have the specified role name.',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      'role-name': v.string(),
      briefRepresentation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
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
      ),
      max: v.optional(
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
    }),
  )
  .output(v.array(UserRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidScopeMappings = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/scope-mappings',
    tags: ['Scope Mappings'],
    summary: 'Get all scope mappings for the client',
    deprecated: true,
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .output(MappingsRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClient = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/scope-mappings/clients/{client}',
    tags: ['Scope Mappings'],
    summary: "Get the roles associated with a client's scope Returns roles for the client.",
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), client: v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientsClientUuidScopeMappingsClientsClient = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/clients/{client-uuid}/scope-mappings/clients/{client}',
    tags: ['Scope Mappings'],
    summary: "Add client-level roles to the client's scope",
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmClientsClientUuidScopeMappingsClientsClient = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/clients/{client-uuid}/scope-mappings/clients/{client}',
    tags: ['Scope Mappings'],
    summary: "Remove client-level roles from the client's scope.",
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientAvailable = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/scope-mappings/clients/{client}/available',
    tags: ['Scope Mappings'],
    summary:
      "The available client-level roles Returns the roles for the client that can be associated with the client's scope",
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string(), client: v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientComposite = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/scope-mappings/clients/{client}/composite',
    tags: ['Scope Mappings'],
    summary:
      "Get effective client roles Returns the roles for the client that are associated with the client's scope.",
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      client: v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidScopeMappingsRealm = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/scope-mappings/realm',
    tags: ['Scope Mappings'],
    summary: "Get realm-level roles associated with the client's scope",
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmClientsClientUuidScopeMappingsRealm = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/clients/{client-uuid}/scope-mappings/realm',
    tags: ['Scope Mappings'],
    summary: "Add a set of realm-level roles to the client's scope",
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmClientsClientUuidScopeMappingsRealm = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/clients/{client-uuid}/scope-mappings/realm',
    tags: ['Scope Mappings'],
    summary: "Remove a set of realm-level roles from the client's scope",
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidScopeMappingsRealmAvailable = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/scope-mappings/realm/available',
    tags: ['Scope Mappings'],
    summary: "Get realm-level roles that are available to attach to this client's scope",
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidScopeMappingsRealmComposite = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/scope-mappings/realm/composite',
    tags: ['Scope Mappings'],
    summary:
      'Get effective realm-level roles associated with the client’s scope What this does is recurse any composite roles associated with the client’s scope and adds the roles to this lists.',
    description:
      'The method is really to show a comprehensive total view of realm-level roles associated with the client.',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidServiceAccountUser = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/service-account-user',
    tags: ['Clients'],
    summary: 'Get a user dedicated to the service account',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .output(UserRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidSessionCount = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/session-count',
    tags: ['Clients'],
    summary:
      'Get application session count Returns a number of user sessions associated with this client { "count": number }',
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .output(
    v.record(
      v.string(),
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidTestNodesAvailable = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/test-nodes-available',
    tags: ['Clients'],
    summary:
      "Test if registered cluster nodes are available Tests availability by sending 'ping' request to all cluster nodes.",
  })
  .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
  .output(GlobalRequestResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmClientsClientUuidUserSessions = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/clients/{client-uuid}/user-sessions',
    tags: ['Clients'],
    summary:
      'Get user sessions for client. Returns a list of user sessions associated with this client.\n',
  })
  .input(
    v.object({
      realm: v.string(),
      'client-uuid': v.string(),
      first: v.optional(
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
      ),
      max: v.optional(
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
    }),
  )
  .output(v.array(UserSessionRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmComponents = os
  .route({ method: 'GET', path: '/admin/realms/{realm}/components', tags: ['Component'] })
  .input(
    v.object({
      realm: v.string(),
      name: v.optional(v.string()),
      parent: v.optional(v.string()),
      providerId: v.optional(v.string()),
      type: v.optional(v.string()),
    }),
  )
  .output(v.array(ComponentRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmComponents = os
  .route({ method: 'POST', path: '/admin/realms/{realm}/components', tags: ['Component'] })
  .input(
    v.object({
      realm: v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      providerId: v.optional(v.string()),
      providerType: v.optional(v.string()),
      parentId: v.optional(v.string()),
      subType: v.optional(v.string()),
      config: v.optional(MultivaluedHashMapStringStringSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmComponentsId = os
  .route({ method: 'GET', path: '/admin/realms/{realm}/components/{id}', tags: ['Component'] })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .output(ComponentRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmComponentsId = os
  .route({ method: 'PUT', path: '/admin/realms/{realm}/components/{id}', tags: ['Component'] })
  .input(
    v.object({
      realm: v.string(),
      id: v.string(),
      name: v.optional(v.string()),
      providerId: v.optional(v.string()),
      providerType: v.optional(v.string()),
      parentId: v.optional(v.string()),
      subType: v.optional(v.string()),
      config: v.optional(MultivaluedHashMapStringStringSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmComponentsId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/components/{id}',
    tags: ['Component'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmComponentsIdSubComponentTypes = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/components/{id}/sub-component-types',
    tags: ['Component'],
    summary:
      'List of subcomponent types that are available to configure for a particular parent component.',
  })
  .input(v.object({ realm: v.string(), id: v.string(), type: v.optional(v.string()) }))
  .output(v.array(ComponentTypeRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmCredentialRegistrators = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/credential-registrators',
    tags: ['Realms Admin'],
  })
  .input(v.object({ realm: v.string() }))
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmDefaultDefaultClientScopes = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/default-default-client-scopes',
    tags: ['Realms Admin'],
    summary: 'Get realm default client scopes. Only name and ids are returned.',
  })
  .input(v.object({ realm: v.string() }))
  .output(v.array(ClientScopeRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmDefaultDefaultClientScopesClientScopeId = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/default-default-client-scopes/{clientScopeId}',
    tags: ['Realms Admin'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), clientScopeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmDefaultDefaultClientScopesClientScopeId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/default-default-client-scopes/{clientScopeId}',
    tags: ['Realms Admin'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), clientScopeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmDefaultGroups = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/default-groups',
    tags: ['Realms Admin'],
    summary: 'Get group hierarchy.  Only name and ids are returned.',
  })
  .input(v.object({ realm: v.string() }))
  .output(v.array(GroupRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmDefaultGroupsGroupId = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/default-groups/{groupId}',
    tags: ['Realms Admin'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), groupId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmDefaultGroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/default-groups/{groupId}',
    tags: ['Realms Admin'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), groupId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmDefaultOptionalClientScopes = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/default-optional-client-scopes',
    tags: ['Realms Admin'],
    summary: 'Get realm optional client scopes. Only name and ids are returned.',
  })
  .input(v.object({ realm: v.string() }))
  .output(v.array(ClientScopeRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmDefaultOptionalClientScopesClientScopeId = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/default-optional-client-scopes/{clientScopeId}',
    tags: ['Realms Admin'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), clientScopeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmDefaultOptionalClientScopesClientScopeId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/default-optional-client-scopes/{clientScopeId}',
    tags: ['Realms Admin'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), clientScopeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmEvents = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/events',
    tags: ['Realms Admin'],
    summary:
      'Get events Returns all events, or filters them based on URL query parameters listed here',
  })
  .input(
    v.object({
      realm: v.string(),
      client: v.optional(v.string()),
      dateFrom: v.optional(v.string()),
      dateTo: v.optional(v.string()),
      direction: v.optional(v.string()),
      first: v.optional(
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
      ),
      ipAddress: v.optional(v.string()),
      max: v.optional(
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
      type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      user: v.optional(v.string()),
    }),
  )
  .output(v.array(EventRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmEvents = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/events',
    tags: ['Realms Admin'],
    summary: 'Delete all events',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmEventsConfig = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/events/config',
    tags: ['Realms Admin'],
    summary:
      'Get the events provider configuration Returns JSON object with events provider configuration',
  })
  .input(v.object({ realm: v.string() }))
  .output(RealmEventsConfigRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmEventsConfig = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/events/config',
    tags: ['Realms Admin'],
    description: 'Update the events provider Change the events provider and/or its configuration',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      eventsEnabled: v.optional(v.boolean()),
      eventsExpiration: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      eventsListeners: v.optional(v.array(v.string())),
      enabledEventTypes: v.optional(v.array(v.string())),
      adminEventsEnabled: v.optional(v.boolean()),
      adminEventsDetailsEnabled: v.optional(v.boolean()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmGroupByPathPath = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/group-by-path/{path}',
    tags: ['Realms Admin'],
  })
  .input(v.object({ realm: v.string(), path: v.pipe(v.string(), v.regex(/.*/)) }))
  .output(GroupRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmGroups = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/groups',
    tags: ['Groups'],
    summary:
      'Get group hierarchy.  Only `name` and `id` are returned.  `subGroups` are only returned when using the `search` or `q` parameter. If none of these parameters is provided, the top-level groups are returned without `subGroups` being filled.',
  })
  .input(
    v.object({
      realm: v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      exact: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      first: v.optional(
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
      ),
      max: v.optional(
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
      ),
      populateHierarchy: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      q: v.optional(v.string()),
      search: v.optional(v.string()),
      subGroupsCount: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.array(GroupRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmGroups = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/groups',
    tags: ['Groups'],
    summary: 'create or add a top level realm groupSet or create child.',
    description:
      'This will update the group and set the parent if it exists. Create it and set the parent if the group doesn’t exist.',
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      path: v.optional(v.string()),
      parentId: v.optional(v.string()),
      subGroupCount: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      subGroups: v.optional(v.array(GroupRepresentationSchema)),
      attributes: v.optional(v.record(v.string(), v.array(v.string()))),
      realmRoles: v.optional(v.array(v.string())),
      clientRoles: v.optional(v.record(v.string(), v.array(v.string()))),
      access: v.optional(v.record(v.string(), v.boolean())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmGroupsCount = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/groups/count',
    tags: ['Groups'],
    summary: 'Returns the groups counts.',
  })
  .input(
    v.object({
      realm: v.string(),
      search: v.optional(v.string()),
      top: v.optional(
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
  )
  .output(
    v.record(
      v.string(),
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmGroupsGroupId = os
  .route({ method: 'GET', path: '/admin/realms/{realm}/groups/{group-id}', tags: ['Groups'] })
  .input(v.object({ realm: v.string(), 'group-id': v.string() }))
  .output(GroupRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmGroupsGroupId = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/groups/{group-id}',
    tags: ['Groups'],
    summary: 'Update group, ignores subgroups.',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'group-id': v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      path: v.optional(v.string()),
      parentId: v.optional(v.string()),
      subGroupCount: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      subGroups: v.optional(v.array(GroupRepresentationSchema)),
      attributes: v.optional(v.record(v.string(), v.array(v.string()))),
      realmRoles: v.optional(v.array(v.string())),
      clientRoles: v.optional(v.record(v.string(), v.array(v.string()))),
      access: v.optional(v.record(v.string(), v.boolean())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmGroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/groups/{group-id}',
    tags: ['Groups'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'group-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmGroupsGroupIdChildren = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/groups/{group-id}/children',
    tags: ['Groups'],
    summary:
      'Return a paginated list of subgroups that have a parent group corresponding to the group on the URL',
  })
  .input(
    v.object({
      realm: v.string(),
      'group-id': v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      exact: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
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
      max: v.optional(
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
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      search: v.optional(v.string()),
      subGroupsCount: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.array(GroupRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmGroupsGroupIdChildren = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/groups/{group-id}/children',
    tags: ['Groups'],
    summary: 'Set or create child.',
    description:
      'This will just set the parent if it exists. Create it and set the parent if the group doesn’t exist.',
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      'group-id': v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      path: v.optional(v.string()),
      parentId: v.optional(v.string()),
      subGroupCount: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      subGroups: v.optional(v.array(GroupRepresentationSchema)),
      attributes: v.optional(v.record(v.string(), v.array(v.string()))),
      realmRoles: v.optional(v.array(v.string())),
      clientRoles: v.optional(v.record(v.string(), v.array(v.string()))),
      access: v.optional(v.record(v.string(), v.boolean())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmGroupsGroupIdManagementPermissions = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/groups/{group-id}/management/permissions',
    tags: ['Groups'],
    summary:
      'Return object stating whether client Authorization permissions have been initialized or not and a reference',
  })
  .input(v.object({ realm: v.string(), 'group-id': v.string() }))
  .output(ManagementPermissionReferenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmGroupsGroupIdManagementPermissions = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/groups/{group-id}/management/permissions',
    tags: ['Groups'],
    summary:
      'Return object stating whether client Authorization permissions have been initialized or not and a reference',
  })
  .input(
    v.object({
      realm: v.string(),
      'group-id': v.string(),
      enabled: v.optional(v.boolean()),
      resource: v.optional(v.string()),
      scopePermissions: v.optional(v.record(v.string(), v.string())),
    }),
  )
  .output(ManagementPermissionReferenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmGroupsGroupIdMembers = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/groups/{group-id}/members',
    tags: ['Groups'],
    summary: 'Get users Returns a stream of users, filtered according to query parameters',
  })
  .input(
    v.object({
      realm: v.string(),
      'group-id': v.string(),
      briefRepresentation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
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
      ),
      max: v.optional(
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
      ),
    }),
  )
  .output(v.array(UserRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmGroupsGroupIdRoleMappings = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/groups/{group-id}/role-mappings',
    tags: ['Role Mapper'],
    summary: 'Get role mappings',
  })
  .input(v.object({ realm: v.string(), 'group-id': v.string() }))
  .output(MappingsRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/groups/{group-id}/role-mappings/clients/{client-id}',
    tags: ['Client Role Mappings'],
    summary: 'Get client-level role mappings for the user or group, and the app',
  })
  .input(v.object({ realm: v.string(), 'group-id': v.string(), 'client-id': v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientId = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/groups/{group-id}/role-mappings/clients/{client-id}',
    tags: ['Client Role Mappings'],
    summary: 'Add client-level roles to the user or group role mapping',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'group-id': v.string(), 'client-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/groups/{group-id}/role-mappings/clients/{client-id}',
    tags: ['Client Role Mappings'],
    summary: 'Delete client-level roles from user or group role mapping',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'group-id': v.string(), 'client-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdAvailable = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/groups/{group-id}/role-mappings/clients/{client-id}/available',
    tags: ['Client Role Mappings'],
    summary: 'Get available client-level roles that can be mapped to the user or group',
  })
  .input(v.object({ realm: v.string(), 'group-id': v.string(), 'client-id': v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdComposite = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/groups/{group-id}/role-mappings/clients/{client-id}/composite',
    tags: ['Client Role Mappings'],
    summary: 'Get effective client-level role mappings This recurses any composite roles',
  })
  .input(
    v.object({
      realm: v.string(),
      'group-id': v.string(),
      'client-id': v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsRealm = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/groups/{group-id}/role-mappings/realm',
    tags: ['Role Mapper'],
    summary: 'Get realm-level role mappings',
  })
  .input(v.object({ realm: v.string(), 'group-id': v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmGroupsGroupIdRoleMappingsRealm = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/groups/{group-id}/role-mappings/realm',
    tags: ['Role Mapper'],
    summary: 'Add realm-level role mappings to the user',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'group-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmGroupsGroupIdRoleMappingsRealm = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/groups/{group-id}/role-mappings/realm',
    tags: ['Role Mapper'],
    summary: 'Delete realm-level role mappings',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'group-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmAvailable = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/groups/{group-id}/role-mappings/realm/available',
    tags: ['Role Mapper'],
    summary: 'Get realm-level roles that can be mapped',
  })
  .input(v.object({ realm: v.string(), 'group-id': v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmComposite = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/groups/{group-id}/role-mappings/realm/composite',
    tags: ['Role Mapper'],
    summary:
      'Get effective realm-level role mappings This will recurse all composite roles to get the result.',
  })
  .input(
    v.object({
      realm: v.string(),
      'group-id': v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmIdentityProviderImportConfig = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/identity-provider/import-config',
    tags: ['Identity Providers'],
    summary: 'Import identity provider from JSON body',
    description: 'Import identity provider from uploaded JSON file',
  })
  .input(v.object({ realm: v.string() }))
  .output(v.record(v.string(), v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmIdentityProviderInstances = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/identity-provider/instances',
    tags: ['Identity Providers'],
    summary: 'List identity providers',
  })
  .input(
    v.object({
      realm: v.string(),
      briefRepresentation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      capability: v.optional(v.string()),
      first: v.optional(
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
      ),
      max: v.optional(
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
      ),
      realmOnly: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      search: v.optional(v.string()),
      type: v.optional(v.string()),
    }),
  )
  .output(v.array(IdentityProviderRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmIdentityProviderInstances = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/identity-provider/instances',
    tags: ['Identity Providers'],
    summary: 'Create a new identity provider',
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      alias: v.optional(v.string()),
      displayName: v.optional(v.string()),
      internalId: v.optional(v.string()),
      providerId: v.optional(v.string()),
      enabled: v.optional(v.boolean()),
      updateProfileFirstLoginMode: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
      trustEmail: v.optional(v.boolean()),
      storeToken: v.optional(v.boolean()),
      addReadTokenRoleOnCreate: v.optional(v.boolean()),
      authenticateByDefault: v.optional(v.boolean()),
      linkOnly: v.optional(v.boolean()),
      hideOnLogin: v.optional(v.boolean()),
      firstBrokerLoginFlowAlias: v.optional(v.string()),
      postBrokerLoginFlowAlias: v.optional(v.string()),
      organizationLinks: v.optional(v.array(OrganizationIdentityProviderLinkRepresentationSchema)),
      config: v.optional(v.record(v.string(), v.string())),
      types: v.optional(v.array(v.string())),
      updateProfileFirstLogin: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      organizationId: v.optional(
        v.pipe(v.string(), v.metadata({ deprecated: true, writeOnly: true })),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmIdentityProviderInstancesAlias = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/identity-provider/instances/{alias}',
    tags: ['Identity Providers'],
    summary: 'Get the identity provider',
  })
  .input(v.object({ realm: v.string(), alias: v.string() }))
  .output(IdentityProviderRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmIdentityProviderInstancesAlias = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/identity-provider/instances/{alias}',
    tags: ['Identity Providers'],
    summary: 'Update the identity provider',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      alias: v.string(),
      displayName: v.optional(v.string()),
      internalId: v.optional(v.string()),
      providerId: v.optional(v.string()),
      enabled: v.optional(v.boolean()),
      updateProfileFirstLoginMode: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
      trustEmail: v.optional(v.boolean()),
      storeToken: v.optional(v.boolean()),
      addReadTokenRoleOnCreate: v.optional(v.boolean()),
      authenticateByDefault: v.optional(v.boolean()),
      linkOnly: v.optional(v.boolean()),
      hideOnLogin: v.optional(v.boolean()),
      firstBrokerLoginFlowAlias: v.optional(v.string()),
      postBrokerLoginFlowAlias: v.optional(v.string()),
      organizationLinks: v.optional(v.array(OrganizationIdentityProviderLinkRepresentationSchema)),
      config: v.optional(v.record(v.string(), v.string())),
      types: v.optional(v.array(v.string())),
      updateProfileFirstLogin: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      organizationId: v.optional(
        v.pipe(v.string(), v.metadata({ deprecated: true, writeOnly: true })),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmIdentityProviderInstancesAlias = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/identity-provider/instances/{alias}',
    tags: ['Identity Providers'],
    summary: 'Delete the identity provider',
  })
  .input(v.object({ realm: v.string(), alias: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmIdentityProviderInstancesAliasExport = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/identity-provider/instances/{alias}/export',
    tags: ['Identity Providers'],
    summary: 'Export public broker configuration for identity provider',
  })
  .input(v.object({ realm: v.string(), alias: v.string(), format: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissions = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/identity-provider/instances/{alias}/management/permissions',
    tags: ['Identity Providers'],
    summary:
      'Return object stating whether client Authorization permissions have been initialized or not and a reference',
  })
  .input(v.object({ realm: v.string(), alias: v.string() }))
  .output(ManagementPermissionReferenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissions = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/identity-provider/instances/{alias}/management/permissions',
    tags: ['Identity Providers'],
    summary:
      'Return object stating whether client Authorization permissions have been initialized or not and a reference',
  })
  .input(
    v.object({
      realm: v.string(),
      alias: v.string(),
      enabled: v.optional(v.boolean()),
      resource: v.optional(v.string()),
      scopePermissions: v.optional(v.record(v.string(), v.string())),
    }),
  )
  .output(ManagementPermissionReferenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmIdentityProviderInstancesAliasMapperTypes = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/identity-provider/instances/{alias}/mapper-types',
    tags: ['Identity Providers'],
    summary: 'Get mapper types for identity provider',
  })
  .input(v.object({ realm: v.string(), alias: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmIdentityProviderInstancesAliasMappers = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/identity-provider/instances/{alias}/mappers',
    tags: ['Identity Providers'],
    summary: 'Get mappers for identity provider',
  })
  .input(v.object({ realm: v.string(), alias: v.string() }))
  .output(v.array(IdentityProviderMapperRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmIdentityProviderInstancesAliasMappers = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/identity-provider/instances/{alias}/mappers',
    tags: ['Identity Providers'],
    summary: 'Add a mapper to identity provider',
  })
  .input(
    v.object({
      realm: v.string(),
      alias: v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      identityProviderAlias: v.optional(v.string()),
      identityProviderMapper: v.optional(v.string()),
      config: v.optional(v.record(v.string(), v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmIdentityProviderInstancesAliasMappersId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/identity-provider/instances/{alias}/mappers/{id}',
    tags: ['Identity Providers'],
    summary: 'Get mapper by id for the identity provider',
  })
  .input(v.object({ realm: v.string(), alias: v.string(), id: v.string() }))
  .output(IdentityProviderMapperRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmIdentityProviderInstancesAliasMappersId = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/identity-provider/instances/{alias}/mappers/{id}',
    tags: ['Identity Providers'],
    summary: 'Update a mapper for the identity provider',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      alias: v.string(),
      id: v.string(),
      name: v.optional(v.string()),
      identityProviderAlias: v.optional(v.string()),
      identityProviderMapper: v.optional(v.string()),
      config: v.optional(v.record(v.string(), v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmIdentityProviderInstancesAliasMappersId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/identity-provider/instances/{alias}/mappers/{id}',
    tags: ['Identity Providers'],
    summary: 'Delete a mapper for the identity provider',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), alias: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmIdentityProviderInstancesAliasReloadKeys = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/identity-provider/instances/{alias}/reload-keys',
    tags: ['Identity Providers'],
    summary:
      'Reaload keys for the identity provider if the provider supports it, "true" is returned if reload was performed, "false" if not.',
  })
  .input(v.object({ realm: v.string(), alias: v.string() }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmIdentityProviderProvidersProviderId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/identity-provider/providers/{provider_id}',
    tags: ['Identity Providers'],
    summary: 'Get the identity provider factory for that provider id',
  })
  .input(v.object({ realm: v.string(), provider_id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmIdentityProviderUploadCertificate = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/identity-provider/upload-certificate',
    tags: ['Client Attribute Certificate'],
    summary:
      'Uploads a certificate, prepares the jwks or public key associated, and returns the certificate representation.',
  })
  .input(v.object({ realm: v.string() }))
  .output(CertificateRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmKeys = os
  .route({ method: 'GET', path: '/admin/realms/{realm}/keys', tags: ['Key'] })
  .input(v.object({ realm: v.string() }))
  .output(KeysMetadataRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmLocalization = os
  .route({ method: 'GET', path: '/admin/realms/{realm}/localization', tags: ['Realms Admin'] })
  .input(v.object({ realm: v.string() }))
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmLocalizationLocale = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/localization/{locale}',
    tags: ['Realms Admin'],
  })
  .input(
    v.object({
      realm: v.string(),
      locale: v.string(),
      useRealmDefaultLocaleFallback: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.record(v.string(), v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmLocalizationLocale = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/localization/{locale}',
    tags: ['Realms Admin'],
    summary: 'Import localization from uploaded JSON file',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), locale: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmLocalizationLocale = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/localization/{locale}',
    tags: ['Realms Admin'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), locale: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmLocalizationLocaleKey = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/localization/{locale}/{key}',
    tags: ['Realms Admin'],
  })
  .input(v.object({ realm: v.string(), key: v.string(), locale: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmLocalizationLocaleKey = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/localization/{locale}/{key}',
    tags: ['Realms Admin'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), key: v.string(), locale: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmLocalizationLocaleKey = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/localization/{locale}/{key}',
    tags: ['Realms Admin'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), key: v.string(), locale: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmLogoutAll = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/logout-all',
    tags: ['Realms Admin'],
    summary: 'Removes all user sessions.',
    description:
      'Any client that has an admin url will also be told to invalidate any sessions they have.',
  })
  .input(v.object({ realm: v.string() }))
  .output(GlobalRequestResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizations = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/organizations',
    tags: ['Organizations'],
    summary:
      'Returns a paginated list of organizations filtered according to the specified parameters',
  })
  .input(
    v.object({
      realm: v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      exact: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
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
      identityProvider: v.optional(v.string()),
      max: v.optional(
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
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      q: v.optional(v.string()),
      search: v.optional(v.string()),
    }),
  )
  .output(v.array(OrganizationRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmOrganizations = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/organizations',
    tags: ['Organizations'],
    summary: 'Creates a new organization',
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      alias: v.optional(v.string()),
      enabled: v.optional(v.boolean()),
      description: v.optional(v.string()),
      redirectUrl: v.optional(v.string()),
      attributes: v.optional(v.record(v.string(), v.array(v.string()))),
      domains: v.optional(
        v.pipe(
          v.array(OrganizationDomainRepresentationSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      members: v.optional(v.array(MemberRepresentationSchema)),
      identityProviders: v.optional(v.array(IdentityProviderRepresentationSchema)),
      groups: v.optional(v.array(GroupRepresentationSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsCount = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/organizations/count',
    tags: ['Organizations'],
    summary: 'Returns the organizations counts.',
  })
  .input(
    v.object({
      realm: v.string(),
      exact: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      identityProvider: v.optional(v.string()),
      q: v.optional(v.string()),
      search: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsMembersMemberIdOrganizations = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/organizations/members/{member-id}/organizations',
    tags: ['Organizations'],
    summary: 'Returns the organizations associated with the user that has the specified id',
  })
  .input(
    v.object({
      realm: v.string(),
      'member-id': v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.array(OrganizationRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsOrgId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/organizations/{org-id}',
    tags: ['Organizations'],
    summary: 'Returns the organization representation',
  })
  .input(v.object({ realm: v.string(), 'org-id': v.string() }))
  .output(OrganizationRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmOrganizationsOrgId = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/organizations/{org-id}',
    tags: ['Organizations'],
    summary: 'Updates the organization',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'org-id': v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      alias: v.optional(v.string()),
      enabled: v.optional(v.boolean()),
      description: v.optional(v.string()),
      redirectUrl: v.optional(v.string()),
      attributes: v.optional(v.record(v.string(), v.array(v.string()))),
      domains: v.optional(
        v.pipe(
          v.array(OrganizationDomainRepresentationSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      members: v.optional(v.array(MemberRepresentationSchema)),
      identityProviders: v.optional(v.array(IdentityProviderRepresentationSchema)),
      groups: v.optional(v.array(GroupRepresentationSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmOrganizationsOrgId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/organizations/{org-id}',
    tags: ['Organizations'],
    summary: 'Deletes the organization',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'org-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsOrgIdGroups = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/organizations/{org-id}/groups',
    tags: ['Organizations'],
    summary: 'Get organization groups',
    description:
      'Returns organization groups. When `search` parameter is provided, groups are searched by name. When `q` parameter is provided, groups are searched by attributes. If neither parameter is provided, top-level groups are returned.',
  })
  .input(
    v.object({
      realm: v.string(),
      'org-id': v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      exact: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      first: v.optional(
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
      ),
      max: v.optional(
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
      ),
      populateHierarchy: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      q: v.optional(v.string()),
      search: v.optional(v.string()),
      subGroupsCount: v.optional(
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
  )
  .output(v.array(GroupRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmOrganizationsOrgIdGroups = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/organizations/{org-id}/groups',
    tags: ['Organizations'],
    summary: 'Creates a new top-level group or moves an existing group to top-level',
    description:
      'Creates a new top-level group in the organization. If the group representation includes an ID, moves the existing organization group to be a top-level group. If no ID is provided, creates a new top-level group.',
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      'org-id': v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      path: v.optional(v.string()),
      parentId: v.optional(v.string()),
      subGroupCount: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      subGroups: v.optional(v.array(GroupRepresentationSchema)),
      attributes: v.optional(v.record(v.string(), v.array(v.string()))),
      realmRoles: v.optional(v.array(v.string())),
      clientRoles: v.optional(v.record(v.string(), v.array(v.string()))),
      access: v.optional(v.record(v.string(), v.boolean())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupByPathPath = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/organizations/{org-id}/groups/group-by-path/{path}',
    tags: ['Organizations'],
    summary: 'Get organization group by path',
    description: 'Returns the organization group with the specified path',
  })
  .input(
    v.object({
      realm: v.string(),
      'org-id': v.string(),
      path: v.pipe(v.string(), v.regex(/.*/)),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      subGroupsCount: v.optional(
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
  )
  .output(GroupRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}',
    tags: ['Organizations'],
    summary: 'Get organization group representation',
  })
  .input(
    v.object({
      realm: v.string(),
      'org-id': v.string(),
      'group-id': v.string(),
      subGroupsCount: v.optional(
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
  )
  .output(GroupRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmOrganizationsOrgIdGroupsGroupId = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}',
    tags: ['Organizations'],
    summary: 'Update organization group',
    description:
      "Updates the organization group's name, description, and attributes. Subgroups are not affected.",
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'org-id': v.string(),
      'group-id': v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      path: v.optional(v.string()),
      parentId: v.optional(v.string()),
      subGroupCount: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      subGroups: v.optional(v.array(GroupRepresentationSchema)),
      attributes: v.optional(v.record(v.string(), v.array(v.string()))),
      realmRoles: v.optional(v.array(v.string())),
      clientRoles: v.optional(v.record(v.string(), v.array(v.string()))),
      access: v.optional(v.record(v.string(), v.boolean())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}',
    tags: ['Organizations'],
    summary: 'Delete the organization group',
    description: 'Deletes the organization group and all its subgroups',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildren = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/children',
    tags: ['Organizations'],
    summary: 'Get subgroups of this organization group',
    description: 'Returns a paginated stream of subgroups that belong to this organization group',
  })
  .input(
    v.object({
      realm: v.string(),
      'org-id': v.string(),
      'group-id': v.string(),
      exact: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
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
      max: v.optional(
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
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      search: v.optional(v.string()),
      subGroupsCount: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(GroupRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildren = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/children',
    tags: ['Organizations'],
    summary: 'Create or move a subgroup',
    description:
      'Creates a new subgroup under this organization group. If the group representation includes an ID, moves the existing group to be a child of this group. If no ID is provided, creates a new subgroup.',
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      'org-id': v.string(),
      'group-id': v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      path: v.optional(v.string()),
      parentId: v.optional(v.string()),
      subGroupCount: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      subGroups: v.optional(v.array(GroupRepresentationSchema)),
      attributes: v.optional(v.record(v.string(), v.array(v.string()))),
      realmRoles: v.optional(v.array(v.string())),
      clientRoles: v.optional(v.record(v.string(), v.array(v.string()))),
      access: v.optional(v.record(v.string(), v.boolean())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembers = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/members',
    tags: ['Organizations'],
    summary: 'Get members of this organization group',
    description: 'Returns a paginated list of organization members that belong to this group',
  })
  .input(
    v.object({
      realm: v.string(),
      'org-id': v.string(),
      'group-id': v.string(),
      briefRepresentation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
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
      ),
      max: v.optional(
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
      ),
    }),
  )
  .output(v.array(MemberRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserId = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/members/{userId}',
    tags: ['Organizations'],
    summary: 'Add a user to this organization group',
    description:
      'Adds an organization member to this group. The user must be a member of the organization.',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'org-id': v.string(),
      'group-id': v.string(),
      userId: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/members/{userId}',
    tags: ['Organizations'],
    summary: 'Remove a user from this organization group',
    description:
      'Removes a user from this organization group. The user remains a member of the organization.',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'org-id': v.string(),
      'group-id': v.string(),
      userId: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappings = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/role-mappings',
    tags: ['Role Mapper'],
    summary: 'Get role mappings',
  })
  .input(v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }))
  .output(MappingsRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/role-mappings/clients/{client-id}',
    tags: ['Client Role Mappings'],
    summary: 'Get client-level role mappings for the user or group, and the app',
  })
  .input(
    v.object({
      realm: v.string(),
      'org-id': v.string(),
      'group-id': v.string(),
      'client-id': v.string(),
    }),
  )
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientId = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/role-mappings/clients/{client-id}',
    tags: ['Client Role Mappings'],
    summary: 'Add client-level roles to the user or group role mapping',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'org-id': v.string(),
      'group-id': v.string(),
      'client-id': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/role-mappings/clients/{client-id}',
    tags: ['Client Role Mappings'],
    summary: 'Delete client-level roles from user or group role mapping',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'org-id': v.string(),
      'group-id': v.string(),
      'client-id': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdAvailable =
  os
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/role-mappings/clients/{client-id}/available',
      tags: ['Client Role Mappings'],
      summary: 'Get available client-level roles that can be mapped to the user or group',
    })
    .input(
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        'client-id': v.string(),
      }),
    )
    .output(v.array(RoleRepresentationSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdComposite =
  os
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/role-mappings/clients/{client-id}/composite',
      tags: ['Client Role Mappings'],
      summary: 'Get effective client-level role mappings This recurses any composite roles',
    })
    .input(
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        'client-id': v.string(),
        briefRepresentation: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(v.array(RoleRepresentationSchema))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealm = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/role-mappings/realm',
    tags: ['Role Mapper'],
    summary: 'Get realm-level role mappings',
  })
  .input(v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealm = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/role-mappings/realm',
    tags: ['Role Mapper'],
    summary: 'Add realm-level role mappings to the user',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealm = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/role-mappings/realm',
    tags: ['Role Mapper'],
    summary: 'Delete realm-level role mappings',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmAvailable = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/role-mappings/realm/available',
    tags: ['Role Mapper'],
    summary: 'Get realm-level roles that can be mapped',
  })
  .input(v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmComposite = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/role-mappings/realm/composite',
    tags: ['Role Mapper'],
    summary:
      'Get effective realm-level role mappings This will recurse all composite roles to get the result.',
  })
  .input(
    v.object({
      realm: v.string(),
      'org-id': v.string(),
      'group-id': v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsOrgIdIdentityProviders = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/organizations/{org-id}/identity-providers',
    tags: ['Organizations'],
    summary: 'Returns all identity providers associated with the organization',
  })
  .input(v.object({ realm: v.string(), 'org-id': v.string() }))
  .output(v.array(IdentityProviderRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmOrganizationsOrgIdIdentityProviders = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/organizations/{org-id}/identity-providers',
    tags: ['Organizations'],
    summary: 'Adds the identity provider with the specified id to the organization',
    description:
      'Adds, or associates, an existing identity provider with the organization. If no identity provider is found, or if it is already associated with the organization, an error response is returned',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'org-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAlias = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/organizations/{org-id}/identity-providers/{alias}',
    tags: ['Organizations'],
    summary:
      'Returns the identity provider associated with the organization that has the specified alias',
    description:
      'Searches for an identity provider with the given alias. If one is found and is associated with the organization, it is returned. Otherwise, an error response with status NOT_FOUND is returned',
  })
  .input(v.object({ realm: v.string(), 'org-id': v.string(), alias: v.string() }))
  .output(IdentityProviderRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAlias = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/organizations/{org-id}/identity-providers/{alias}',
    tags: ['Organizations'],
    summary:
      'Updates the per-association config for the identity provider linked to the organization',
    description:
      'Updates the autoMembership and membershipType settings for the link between the organization and the identity provider with the given alias. If the provider is not linked to the organization, a NOT_FOUND error is returned',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'org-id': v.string(),
      alias: v.string(),
      organizationId: v.optional(v.string()),
      autoMembership: v.optional(v.boolean()),
      membershipType: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAlias = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/organizations/{org-id}/identity-providers/{alias}',
    tags: ['Organizations'],
    summary: 'Removes the identity provider with the specified alias from the organization',
    description:
      'Breaks the association between the identity provider and the organization. The provider itself is not deleted. If no provider is found, or if it is not currently associated with the org, an error response is returned',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'org-id': v.string(), alias: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasGroups = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/organizations/{org-id}/identity-providers/{alias}/groups',
    tags: ['Organizations'],
    summary: 'Returns organization groups for the identity provider',
    description:
      'Returns organization groups that can be used in identity provider mappers. Only returns groups if the identity provider is associated with the organization.',
  })
  .input(
    v.object({
      realm: v.string(),
      'org-id': v.string(),
      alias: v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      exact: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      first: v.optional(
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
      ),
      max: v.optional(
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
      ),
      q: v.optional(v.string()),
      search: v.optional(v.string()),
      subGroupsCount: v.optional(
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
  )
  .output(v.array(GroupRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsOrgIdInvitations = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/organizations/{org-id}/invitations',
    tags: ['Organizations'],
    summary: 'Get invitations for the organization',
    successDescription: 'Success',
  })
  .input(
    v.object({
      realm: v.string(),
      'org-id': v.string(),
      email: v.optional(v.string()),
      first: v.optional(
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
      ),
      firstName: v.optional(v.string()),
      lastName: v.optional(v.string()),
      max: v.optional(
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
      ),
      search: v.optional(v.string()),
      status: v.optional(v.string()),
    }),
  )
  .output(v.array(OrganizationInvitationRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsOrgIdInvitationsId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/organizations/{org-id}/invitations/{id}',
    tags: ['Organizations'],
    summary: 'Get invitation by ID',
    successDescription: 'Success',
  })
  .input(v.object({ realm: v.string(), 'org-id': v.string(), id: v.string() }))
  .output(OrganizationInvitationRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmOrganizationsOrgIdInvitationsId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/organizations/{org-id}/invitations/{id}',
    tags: ['Organizations'],
    summary: 'Delete an invitation',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'org-id': v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmOrganizationsOrgIdInvitationsIdResend = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/organizations/{org-id}/invitations/{id}/resend',
    tags: ['Organizations'],
    summary: 'Resend an invitation',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'org-id': v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsOrgIdMembers = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/organizations/{org-id}/members',
    tags: ['Organizations'],
    summary:
      'Returns a paginated list of organization members filtered according to the specified parameters',
  })
  .input(
    v.object({
      realm: v.string(),
      'org-id': v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      exact: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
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
      max: v.optional(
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
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      membershipType: v.optional(v.string()),
      search: v.optional(v.string()),
    }),
  )
  .output(v.array(MemberRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmOrganizationsOrgIdMembers = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/organizations/{org-id}/members',
    tags: ['Organizations'],
    summary: 'Adds the user with the specified id as a member of the organization',
    description:
      'Adds, or associates, an existing user with the organization. If no user is found, or if it is already associated with the organization, an error response is returned',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), 'org-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsOrgIdMembersCount = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/organizations/{org-id}/members/count',
    tags: ['Organizations'],
    summary: 'Returns number of members in the organization.',
  })
  .input(v.object({ realm: v.string(), 'org-id': v.string() }))
  .output(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmOrganizationsOrgIdMembersInviteExistingUser = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/organizations/{org-id}/members/invite-existing-user',
    tags: ['Organizations'],
    summary: 'Invites an existing user to the organization, using the specified user id',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'org-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmOrganizationsOrgIdMembersInviteUser = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/organizations/{org-id}/members/invite-user',
    tags: ['Organizations'],
    summary:
      'Invites an existing user or sends a registration link to a new user, based on the provided e-mail address.',
    description:
      "If the user with the given e-mail address exists, it sends an invitation link, otherwise it sends a registration link. The client_id query parameter is optional. If no client_id is provided, the account client is used. After accepting the invitation the user is redirected to the selected client's home URL; for the account client the organization redirect URL is used instead when configured.",
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'org-id': v.string(), client_id: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsOrgIdMembersMemberId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/organizations/{org-id}/members/{member-id}',
    tags: ['Organizations'],
    summary: 'Returns the member of the organization with the specified id',
    description:
      'Searches for auser with the given id. If one is found, and is currently a member of the organization, returns it. Otherwise,an error response with status NOT_FOUND is returned',
  })
  .input(v.object({ realm: v.string(), 'org-id': v.string(), 'member-id': v.string() }))
  .output(MemberRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmOrganizationsOrgIdMembersMemberId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/organizations/{org-id}/members/{member-id}',
    tags: ['Organizations'],
    summary: 'Removes the user with the specified id from the organization',
    description:
      'Breaks the association between the user and organization. The user itself is deleted in case the membership is managed, otherwise the user is not deleted. If no user is found, or if they are not a member of the organization, an error response is returned',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'org-id': v.string(), 'member-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdGroups = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/organizations/{org-id}/members/{member-id}/groups',
    tags: ['Organizations'],
    summary: 'Returns the organization group memberships for a member with the specified id',
    description:
      'Searches for auser with the given id. If one is found, and is currently a member of the organization, returns the groups from the organizationwhere the user is member of. Otherwise, an error response with status NOT_FOUND is returned',
  })
  .input(
    v.object({
      realm: v.string(),
      'org-id': v.string(),
      'member-id': v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      first: v.optional(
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
      ),
      max: v.optional(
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
      ),
      search: v.optional(v.string()),
    }),
  )
  .output(v.array(GroupRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmOrganizationsOrgIdMembersMemberIdMembershipType = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/organizations/{org-id}/members/{member-id}/membership-type',
    tags: ['Organizations'],
    summary: 'Updates the membership type of the member with the specified id',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'org-id': v.string(), 'member-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdOrganizations = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/organizations/{org-id}/members/{member-id}/organizations',
    tags: ['Organizations'],
    summary: 'Returns the organizations associated with the user that has the specified id',
  })
  .input(
    v.object({
      realm: v.string(),
      'org-id': v.string(),
      'member-id': v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.array(OrganizationRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmPartialExport = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/partial-export',
    tags: ['Realms Admin'],
    summary: 'Partial export of existing realm into a JSON file.',
  })
  .input(
    v.object({
      realm: v.string(),
      exportClients: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exportGroupsAndRoles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(RealmRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmPartialImport = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/partialImport',
    tags: ['Realms Admin'],
    summary: 'Partial import from a JSON file to an existing realm.',
  })
  .input(v.object({ realm: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmPushRevocation = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/push-revocation',
    tags: ['Realms Admin'],
    summary:
      "Push the realm's revocation policy to any client that has an admin url associated with it.",
  })
  .input(v.object({ realm: v.string() }))
  .output(GlobalRequestResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmRoles = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/roles',
    tags: ['Roles'],
    summary: 'Get all roles for the realm or client',
  })
  .input(
    v.object({
      realm: v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      first: v.optional(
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
      ),
      max: v.optional(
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
      ),
      search: v.optional(v.optional(v.string(), '')),
    }),
  )
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmRoles = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/roles',
    tags: ['Roles'],
    summary: 'Create a new role for the realm or client',
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      scopeParamRequired: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      composite: v.optional(v.boolean()),
      composites: v.optional(CompositesSchema),
      clientRole: v.optional(v.boolean()),
      containerId: v.optional(v.string()),
      attributes: v.optional(v.record(v.string(), v.array(v.string()))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmRolesByIdRoleId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/roles-by-id/{role-id}',
    tags: ['Roles (by ID)'],
    summary: "Get a specific role's representation",
  })
  .input(v.object({ realm: v.string(), 'role-id': v.string() }))
  .output(RoleRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmRolesByIdRoleId = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/roles-by-id/{role-id}',
    tags: ['Roles (by ID)'],
    summary: 'Update the role',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'role-id': v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      scopeParamRequired: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      composite: v.optional(v.boolean()),
      composites: v.optional(CompositesSchema),
      clientRole: v.optional(v.boolean()),
      containerId: v.optional(v.string()),
      attributes: v.optional(v.record(v.string(), v.array(v.string()))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmRolesByIdRoleId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/roles-by-id/{role-id}',
    tags: ['Roles (by ID)'],
    summary: 'Delete the role',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'role-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmRolesByIdRoleIdComposites = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/roles-by-id/{role-id}/composites',
    tags: ['Roles (by ID)'],
    summary:
      "Get role's children Returns a set of role's children provided the role is a composite.",
  })
  .input(
    v.object({
      realm: v.string(),
      'role-id': v.string(),
      first: v.optional(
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
      ),
      max: v.optional(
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
      ),
      search: v.optional(v.string()),
    }),
  )
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmRolesByIdRoleIdComposites = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/roles-by-id/{role-id}/composites',
    tags: ['Roles (by ID)'],
    summary: 'Make the role a composite role by associating some child roles',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'role-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmRolesByIdRoleIdComposites = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/roles-by-id/{role-id}/composites',
    tags: ['Roles (by ID)'],
    summary: "Remove a set of roles from the role's composite",
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'role-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmRolesByIdRoleIdCompositesClientsClientUuid = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/roles-by-id/{role-id}/composites/clients/{clientUuid}',
    tags: ['Roles (by ID)'],
    summary: "Get client-level roles for the client that are in the role's composite",
  })
  .input(v.object({ realm: v.string(), clientUuid: v.string(), 'role-id': v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmRolesByIdRoleIdCompositesRealm = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/roles-by-id/{role-id}/composites/realm',
    tags: ['Roles (by ID)'],
    summary: "Get realm-level roles that are in the role's composite",
  })
  .input(v.object({ realm: v.string(), 'role-id': v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmRolesByIdRoleIdManagementPermissions = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/roles-by-id/{role-id}/management/permissions',
    tags: ['Roles (by ID)'],
    summary:
      'Return object stating whether role Authorization permissions have been initialized or not and a reference',
  })
  .input(v.object({ realm: v.string(), 'role-id': v.string() }))
  .output(ManagementPermissionReferenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmRolesByIdRoleIdManagementPermissions = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/roles-by-id/{role-id}/management/permissions',
    tags: ['Roles (by ID)'],
    summary:
      'Return object stating whether role Authorization permissions have been initialized or not and a reference',
  })
  .input(
    v.object({
      realm: v.string(),
      'role-id': v.string(),
      enabled: v.optional(v.boolean()),
      resource: v.optional(v.string()),
      scopePermissions: v.optional(v.record(v.string(), v.string())),
    }),
  )
  .output(ManagementPermissionReferenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmRolesRoleName = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/roles/{role-name}',
    tags: ['Roles'],
    summary: 'Get a role by name',
  })
  .input(v.object({ realm: v.string(), 'role-name': v.string() }))
  .output(RoleRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmRolesRoleName = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/roles/{role-name}',
    tags: ['Roles'],
    summary: 'Update a role by name',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'role-name': v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      scopeParamRequired: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
      composite: v.optional(v.boolean()),
      composites: v.optional(CompositesSchema),
      clientRole: v.optional(v.boolean()),
      containerId: v.optional(v.string()),
      attributes: v.optional(v.record(v.string(), v.array(v.string()))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmRolesRoleName = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/roles/{role-name}',
    tags: ['Roles'],
    summary: 'Delete a role by name',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'role-name': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmRolesRoleNameComposites = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/roles/{role-name}/composites',
    tags: ['Roles'],
    summary: 'Get composites of the role',
  })
  .input(v.object({ realm: v.string(), 'role-name': v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmRolesRoleNameComposites = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/roles/{role-name}/composites',
    tags: ['Roles'],
    summary: 'Add a composite to the role',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'role-name': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmRolesRoleNameComposites = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/roles/{role-name}/composites',
    tags: ['Roles'],
    summary: "Remove roles from the role's composite",
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'role-name': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmRolesRoleNameCompositesClientsTargetClientUuid = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/roles/{role-name}/composites/clients/{targetClientUuid}',
    tags: ['Roles'],
    summary: "Get client-level roles for the client that are in the role's composite",
  })
  .input(v.object({ realm: v.string(), 'role-name': v.string(), targetClientUuid: v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmRolesRoleNameCompositesRealm = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/roles/{role-name}/composites/realm',
    tags: ['Roles'],
    summary: "Get realm-level roles of the role's composite",
  })
  .input(v.object({ realm: v.string(), 'role-name': v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmRolesRoleNameGroups = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/roles/{role-name}/groups',
    tags: ['Roles'],
    summary: 'Returns a stream of groups that have the specified role name',
  })
  .input(
    v.object({
      realm: v.string(),
      'role-name': v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      first: v.optional(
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
      ),
      max: v.optional(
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
    }),
  )
  .output(v.array(GroupRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmRolesRoleNameManagementPermissions = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/roles/{role-name}/management/permissions',
    tags: ['Roles'],
    summary:
      'Return object stating whether role Authorization permissions have been initialized or not and a reference',
  })
  .input(v.object({ realm: v.string(), 'role-name': v.string() }))
  .output(ManagementPermissionReferenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmRolesRoleNameManagementPermissions = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/roles/{role-name}/management/permissions',
    tags: ['Roles'],
    summary:
      'Return object stating whether role Authorization permissions have been initialized or not and a reference',
  })
  .input(
    v.object({
      realm: v.string(),
      'role-name': v.string(),
      enabled: v.optional(v.boolean()),
      resource: v.optional(v.string()),
      scopePermissions: v.optional(v.record(v.string(), v.string())),
    }),
  )
  .output(ManagementPermissionReferenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmRolesRoleNameUsers = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/roles/{role-name}/users',
    tags: ['Roles'],
    summary: 'Returns a stream of users that have the specified role name.',
  })
  .input(
    v.object({
      realm: v.string(),
      'role-name': v.string(),
      briefRepresentation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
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
      ),
      max: v.optional(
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
    }),
  )
  .output(v.array(UserRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmSessionsSession = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/sessions/{session}',
    tags: ['Realms Admin'],
    summary: 'Remove a specific user session.',
    description:
      'Any client that has an admin url will also be told to invalidate this particular session.',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      session: v.string(),
      isOffline: v.optional(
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmTestSMTPConnection = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/testSMTPConnection',
    tags: ['Realms Admin'],
    summary: 'Test SMTP connection with current logged in user',
    deprecated: true,
    successStatus: 204,
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmUsers = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/users',
    tags: ['Users'],
    summary: 'Get users Returns a stream of users, filtered according to query parameters.',
    description:
      "Returns a stream of users. Note that the 'credentials' field in the returned UserRepresentation objects is typically not populated for performance reasons. If specific credential metadata is required, use the dedicated 'GET /admin/realms/{realm}/users/{user-id}/credentials' endpoint.",
  })
  .input(
    v.object({
      realm: v.string(),
      briefRepresentation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      createdAfter: v.optional(v.string()),
      createdBefore: v.optional(v.string()),
      email: v.optional(v.string()),
      emailVerified: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exact: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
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
      ),
      firstName: v.optional(v.string()),
      idpAlias: v.optional(v.string()),
      idpUserId: v.optional(v.string()),
      lastName: v.optional(v.string()),
      max: v.optional(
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
      ),
      q: v.optional(v.string()),
      search: v.optional(v.string()),
      username: v.optional(v.string()),
    }),
  )
  .output(v.array(UserRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmUsers = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/users',
    tags: ['Users'],
    summary: 'Create a new user Username must be unique.',
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.optional(v.string()),
      username: v.optional(v.string()),
      firstName: v.optional(v.string()),
      lastName: v.optional(v.string()),
      email: v.optional(v.string()),
      emailVerified: v.optional(v.boolean()),
      attributes: v.optional(v.record(v.string(), v.array(v.string()))),
      userProfileMetadata: v.optional(UserProfileMetadataSchema),
      enabled: v.optional(v.boolean()),
      self: v.optional(v.string()),
      origin: v.optional(v.string()),
      createdTimestamp: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      totp: v.optional(v.boolean()),
      federationLink: v.optional(v.string()),
      serviceAccountClientId: v.optional(v.string()),
      credentials: v.optional(v.array(CredentialRepresentationSchema)),
      disableableCredentialTypes: v.optional(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      requiredActions: v.optional(v.array(v.string())),
      federatedIdentities: v.optional(v.array(FederatedIdentityRepresentationSchema)),
      realmRoles: v.optional(v.array(v.string())),
      clientRoles: v.optional(v.record(v.string(), v.array(v.string()))),
      clientConsents: v.optional(v.array(UserConsentRepresentationSchema)),
      notBefore: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      verifiableCredentials: v.optional(v.array(UserVerifiableCredentialRepresentationSchema)),
      issuedVerifiableCredentials: v.optional(
        v.array(IssuedVerifiableCredentialRepresentationSchema),
      ),
      applicationRoles: v.optional(
        v.pipe(v.record(v.string(), v.array(v.string())), v.metadata({ deprecated: true })),
      ),
      socialLinks: v.optional(
        v.pipe(v.array(SocialLinkRepresentationSchema), v.metadata({ deprecated: true })),
      ),
      groups: v.optional(v.array(v.string())),
      access: v.optional(v.record(v.string(), v.boolean())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmUsersManagementPermissions = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/users-management-permissions',
    tags: ['Realms Admin'],
  })
  .input(v.object({ realm: v.string() }))
  .output(ManagementPermissionReferenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmUsersManagementPermissions = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/users-management-permissions',
    tags: ['Realms Admin'],
  })
  .input(
    v.object({
      realm: v.string(),
      enabled: v.optional(v.boolean()),
      resource: v.optional(v.string()),
      scopePermissions: v.optional(v.record(v.string(), v.string())),
    }),
  )
  .output(ManagementPermissionReferenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmUsersCount = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/users/count',
    tags: ['Users'],
    summary: 'Returns the number of users that match the given criteria.',
    description:
      'It can be called in three different ways. 1. Don’t specify any criteria and pass {@code null}. The number of all users within that realm will be returned. <p> 2. If {@code search} is specified other criteria such as {@code last} will be ignored even though you set them. The {@code search} string will be matched against the first and last name, the username and the email of a user. <p> 3. If {@code search} is unspecified but any of {@code last}, {@code first}, {@code email} or {@code username} those criteria are matched against their respective fields on a user entity. Combined with a logical and.',
  })
  .input(
    v.object({
      realm: v.string(),
      createdAfter: v.optional(v.string()),
      createdBefore: v.optional(v.string()),
      email: v.optional(v.string()),
      emailVerified: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exact: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      firstName: v.optional(v.string()),
      idpAlias: v.optional(v.string()),
      idpUserId: v.optional(v.string()),
      lastName: v.optional(v.string()),
      q: v.optional(v.string()),
      search: v.optional(v.string()),
      username: v.optional(v.string()),
    }),
  )
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmUsersProfile = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/users/profile',
    tags: ['Users'],
    description: 'Get the configuration for the user profile',
  })
  .input(v.object({ realm: v.string() }))
  .output(UPConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmUsersProfile = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/users/profile',
    tags: ['Users'],
    description: 'Set the configuration for the user profile',
  })
  .input(
    v.object({
      realm: v.string(),
      attributes: v.optional(v.array(UPAttributeSchema)),
      groups: v.optional(v.array(UPGroupSchema)),
      unmanagedAttributePolicy: v.optional(UnmanagedAttributePolicySchema),
    }),
  )
  .output(UPConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmUsersProfileMetadata = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/users/profile/metadata',
    tags: ['Users'],
    description: 'Get the UserProfileMetadata from the configuration',
  })
  .input(v.object({ realm: v.string() }))
  .output(UserProfileMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmUsersUserId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/users/{user-id}',
    tags: ['Users'],
    summary: 'Get representation of the user',
  })
  .input(
    v.object({
      realm: v.string(),
      'user-id': v.string(),
      userProfileMetadata: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(UserRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmUsersUserId = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/users/{user-id}',
    tags: ['Users'],
    summary: 'Update the user',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'user-id': v.string(),
      id: v.optional(v.string()),
      username: v.optional(v.string()),
      firstName: v.optional(v.string()),
      lastName: v.optional(v.string()),
      email: v.optional(v.string()),
      emailVerified: v.optional(v.boolean()),
      attributes: v.optional(v.record(v.string(), v.array(v.string()))),
      userProfileMetadata: v.optional(UserProfileMetadataSchema),
      enabled: v.optional(v.boolean()),
      self: v.optional(v.string()),
      origin: v.optional(v.string()),
      createdTimestamp: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      totp: v.optional(v.boolean()),
      federationLink: v.optional(v.string()),
      serviceAccountClientId: v.optional(v.string()),
      credentials: v.optional(v.array(CredentialRepresentationSchema)),
      disableableCredentialTypes: v.optional(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      requiredActions: v.optional(v.array(v.string())),
      federatedIdentities: v.optional(v.array(FederatedIdentityRepresentationSchema)),
      realmRoles: v.optional(v.array(v.string())),
      clientRoles: v.optional(v.record(v.string(), v.array(v.string()))),
      clientConsents: v.optional(v.array(UserConsentRepresentationSchema)),
      notBefore: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      verifiableCredentials: v.optional(v.array(UserVerifiableCredentialRepresentationSchema)),
      issuedVerifiableCredentials: v.optional(
        v.array(IssuedVerifiableCredentialRepresentationSchema),
      ),
      applicationRoles: v.optional(
        v.pipe(v.record(v.string(), v.array(v.string())), v.metadata({ deprecated: true })),
      ),
      socialLinks: v.optional(
        v.pipe(v.array(SocialLinkRepresentationSchema), v.metadata({ deprecated: true })),
      ),
      groups: v.optional(v.array(v.string())),
      access: v.optional(v.record(v.string(), v.boolean())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/users/{user-id}',
    tags: ['Users'],
    summary: 'Delete the user',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmUsersUserIdConfiguredUserStorageCredentialTypes = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/users/{user-id}/configured-user-storage-credential-types',
    tags: ['Users'],
    summary:
      'Return credential types, which are provided by the user storage where user is stored.',
    description:
      'Returned values can contain for example "password", "otp" etc. This will always return empty list for "local" users, which are not backed by any user storage',
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string() }))
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmUsersUserIdConsents = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/users/{user-id}/consents',
    tags: ['Users'],
    summary: 'Get consents granted by the user',
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string() }))
  .output(v.array(v.record(v.string(), v.any())))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmUsersUserIdConsentsClient = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/users/{user-id}/consents/{client}',
    tags: ['Users'],
    summary: 'Revoke consent and offline tokens for particular client from user',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmUsersUserIdCredentials = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/users/{user-id}/credentials',
    tags: ['Users'],
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string() }))
  .output(v.array(CredentialRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmUsersUserIdCredentialsCredentialId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/users/{user-id}/credentials/{credentialId}',
    tags: ['Users'],
    summary: 'Remove a credential for a user',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string(), credentialId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveAfterNewPreviousCredentialId =
  os
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/users/{user-id}/credentials/{credentialId}/moveAfter/{newPreviousCredentialId}',
      tags: ['Users'],
      summary: 'Move a credential to a position behind another credential',
      successStatus: 204,
    })
    .input(
      v.object({
        realm: v.string(),
        'user-id': v.string(),
        credentialId: v.string(),
        newPreviousCredentialId: v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveToFirst = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/users/{user-id}/credentials/{credentialId}/moveToFirst',
    tags: ['Users'],
    summary: 'Move a credential to a first position in the credentials list of the user',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string(), credentialId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmUsersUserIdCredentialsCredentialIdUserLabel = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/users/{user-id}/credentials/{credentialId}/userLabel',
    tags: ['Users'],
    summary: 'Update a credential label for a user',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string(), credentialId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmUsersUserIdDisableCredentialTypes = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/users/{user-id}/disable-credential-types',
    tags: ['Users'],
    summary: 'Disable all credentials for a user of a specific type',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmUsersUserIdExecuteActionsEmail = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/users/{user-id}/execute-actions-email',
    tags: ['Users'],
    summary: 'Send an email to the user with a link they can click to execute particular actions.',
    description:
      'An email contains a link the user can click to perform a set of required actions. The redirectUri and clientId parameters are optional. If no redirect is given, then there will be no link back to click after actions have completed. Redirect uri must be a valid uri for the particular clientId.',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'user-id': v.string(),
      client_id: v.optional(v.string()),
      lifespan: v.optional(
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
      ),
      redirect_uri: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmUsersUserIdFederatedIdentity = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/users/{user-id}/federated-identity',
    tags: ['Users'],
    summary: 'Get social logins associated with the user',
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string() }))
  .output(v.array(FederatedIdentityRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmUsersUserIdFederatedIdentityProvider = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/users/{user-id}/federated-identity/{provider}',
    tags: ['Users'],
    summary: 'Add a social login provider to the user',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'user-id': v.string(),
      provider: v.string(),
      identityProvider: v.optional(v.string()),
      userId: v.optional(v.string()),
      userName: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmUsersUserIdFederatedIdentityProvider = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/users/{user-id}/federated-identity/{provider}',
    tags: ['Users'],
    summary: 'Remove a social login provider from user',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string(), provider: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmUsersUserIdGroups = os
  .route({ method: 'GET', path: '/admin/realms/{realm}/users/{user-id}/groups', tags: ['Users'] })
  .input(
    v.object({
      realm: v.string(),
      'user-id': v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      first: v.optional(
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
      ),
      max: v.optional(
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
      ),
      search: v.optional(v.string()),
    }),
  )
  .output(v.array(GroupRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmUsersUserIdGroupsCount = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/users/{user-id}/groups/count',
    tags: ['Users'],
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string(), search: v.optional(v.string()) }))
  .output(
    v.record(
      v.string(),
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmUsersUserIdGroupsGroupId = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/users/{user-id}/groups/{groupId}',
    tags: ['Users'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string(), groupId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmUsersUserIdGroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/users/{user-id}/groups/{groupId}',
    tags: ['Users'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string(), groupId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmUsersUserIdImpersonation = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/users/{user-id}/impersonation',
    tags: ['Users'],
    summary: 'Impersonate the user',
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string() }))
  .output(v.record(v.string(), v.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmUsersUserIdLogout = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/users/{user-id}/logout',
    tags: ['Users'],
    summary:
      'Remove all user sessions associated with the user Also send notification to all clients that have an admin URL to invalidate the sessions for the particular user.',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmUsersUserIdOfflineSessionsClientUuid = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/users/{user-id}/offline-sessions/{clientUuid}',
    tags: ['Users'],
    summary: 'Get offline sessions associated with the user and client',
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string(), clientUuid: v.string() }))
  .output(v.array(UserSessionRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmUsersUserIdResetPassword = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/users/{user-id}/reset-password',
    tags: ['Users'],
    summary: 'Set up a new password for the user.',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'user-id': v.string(),
      id: v.optional(v.string()),
      type: v.optional(v.string()),
      userLabel: v.optional(v.string()),
      createdDate: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      secretData: v.optional(v.string()),
      credentialData: v.optional(v.string()),
      priority: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      value: v.optional(v.string()),
      temporary: v.optional(v.boolean()),
      device: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
      hashedSaltedValue: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
      salt: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
      hashIterations: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ deprecated: true }),
        ),
      ),
      counter: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ deprecated: true }),
        ),
      ),
      algorithm: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
      digits: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ deprecated: true }),
        ),
      ),
      period: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ deprecated: true }),
        ),
      ),
      config: v.optional(
        v.pipe(MultivaluedHashMapStringStringSchema, v.metadata({ deprecated: true })),
      ),
      federationLink: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmUsersUserIdResetPasswordEmail = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/users/{user-id}/reset-password-email',
    tags: ['Users'],
    summary: 'Send an email to the user with a link they can click to reset their password.',
    description:
      'The redirectUri and clientId parameters are optional. The default for the redirect is the account client. This endpoint has been deprecated.  Please use the execute-actions-email passing a list with UPDATE_PASSWORD within it.',
    deprecated: true,
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'user-id': v.string(),
      client_id: v.optional(v.string()),
      redirect_uri: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmUsersUserIdRoleMappings = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/users/{user-id}/role-mappings',
    tags: ['Role Mapper'],
    summary: 'Get role mappings',
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string() }))
  .output(MappingsRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/users/{user-id}/role-mappings/clients/{client-id}',
    tags: ['Client Role Mappings'],
    summary: 'Get client-level role mappings for the user or group, and the app',
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string(), 'client-id': v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmUsersUserIdRoleMappingsClientsClientId = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/users/{user-id}/role-mappings/clients/{client-id}',
    tags: ['Client Role Mappings'],
    summary: 'Add client-level roles to the user or group role mapping',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string(), 'client-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmUsersUserIdRoleMappingsClientsClientId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/users/{user-id}/role-mappings/clients/{client-id}',
    tags: ['Client Role Mappings'],
    summary: 'Delete client-level roles from user or group role mapping',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string(), 'client-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdAvailable = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/users/{user-id}/role-mappings/clients/{client-id}/available',
    tags: ['Client Role Mappings'],
    summary: 'Get available client-level roles that can be mapped to the user or group',
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string(), 'client-id': v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdComposite = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/users/{user-id}/role-mappings/clients/{client-id}/composite',
    tags: ['Client Role Mappings'],
    summary: 'Get effective client-level role mappings This recurses any composite roles',
  })
  .input(
    v.object({
      realm: v.string(),
      'user-id': v.string(),
      'client-id': v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmUsersUserIdRoleMappingsRealm = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/users/{user-id}/role-mappings/realm',
    tags: ['Role Mapper'],
    summary: 'Get realm-level role mappings',
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmUsersUserIdRoleMappingsRealm = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/users/{user-id}/role-mappings/realm',
    tags: ['Role Mapper'],
    summary: 'Add realm-level role mappings to the user',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmUsersUserIdRoleMappingsRealm = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/users/{user-id}/role-mappings/realm',
    tags: ['Role Mapper'],
    summary: 'Delete realm-level role mappings',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmUsersUserIdRoleMappingsRealmAvailable = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/users/{user-id}/role-mappings/realm/available',
    tags: ['Role Mapper'],
    summary: 'Get realm-level roles that can be mapped',
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string() }))
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmUsersUserIdRoleMappingsRealmComposite = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/users/{user-id}/role-mappings/realm/composite',
    tags: ['Role Mapper'],
    summary:
      'Get effective realm-level role mappings This will recurse all composite roles to get the result.',
  })
  .input(
    v.object({
      realm: v.string(),
      'user-id': v.string(),
      briefRepresentation: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.array(RoleRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmUsersUserIdSendVerifyEmail = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/users/{user-id}/send-verify-email',
    tags: ['Users'],
    summary:
      'Send an email-verification email to the user An email contains a link the user can click to verify their email address.',
    description:
      'The redirectUri, clientId and lifespan parameters are optional. The default for the redirect is the account client. The default for the lifespan is 12 hours',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      'user-id': v.string(),
      client_id: v.optional(v.string()),
      lifespan: v.optional(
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
      ),
      redirect_uri: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmUsersUserIdSessions = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/users/{user-id}/sessions',
    tags: ['Users'],
    summary: 'Get sessions associated with the user',
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string() }))
  .output(v.array(UserSessionRepresentationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmUsersUserIdUnmanagedAttributes = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/users/{user-id}/unmanagedAttributes',
    tags: ['Users'],
  })
  .input(v.object({ realm: v.string(), 'user-id': v.string() }))
  .output(v.record(v.string(), v.array(v.string())))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmWorkflows = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/workflows',
    tags: ['Workflows'],
    summary: 'List workflows',
    description: 'List workflows filtered by name and paginated using first and max parameters.',
  })
  .input(
    v.object({
      realm: v.string(),
      exact: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      first: v.optional(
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
      max: v.optional(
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
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      search: v.optional(v.string()),
    }),
  )
  .output(WorkflowRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmWorkflows = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/workflows',
    tags: ['Workflows'],
    summary: 'Create workflow',
    description: 'Create a new workflow from the provided representation.',
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      enabled: v.optional(v.boolean()),
      on: v.optional(v.string()),
      schedule: v.optional(WorkflowScheduleRepresentationSchema),
      concurrency: v.optional(WorkflowConcurrencyRepresentationSchema),
      if: v.optional(v.string()),
      steps: v.optional(v.array(WorkflowStepRepresentationSchema)),
      state: v.optional(WorkflowStateRepresentationSchema),
      with: v.optional(MultivaluedHashMapStringStringSchema),
      cancelInProgress: v.optional(v.string()),
      restartInProgress: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmWorkflowsMigrate = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/workflows/migrate',
    tags: ['Workflows'],
    summary: 'Migrate scheduled resources from one step to another',
    description:
      'Migrate scheduled resources from one step to another step in the same or in a different workflow.',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), from: v.optional(v.string()), to: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmWorkflowsScheduledResourceId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/workflows/scheduled/{resource-id}',
    tags: ['Workflows'],
    summary: 'List scheduled workflows for resource',
    description: 'Return workflows that have scheduled steps for the given resource identifier.',
  })
  .input(v.object({ realm: v.string(), 'resource-id': v.string() }))
  .output(WorkflowRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminRealmsRealmWorkflowsId = os
  .route({
    method: 'GET',
    path: '/admin/realms/{realm}/workflows/{id}',
    tags: ['Workflows'],
    summary: 'Get workflow',
    description:
      'Get the workflow representation. Optionally exclude the workflow id from the response.',
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.string(),
      includeId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(WorkflowRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminRealmsRealmWorkflowsId = os
  .route({
    method: 'PUT',
    path: '/admin/realms/{realm}/workflows/{id}',
    tags: ['Workflows'],
    summary: 'Update workflow',
    description:
      'Update the workflow configuration. This method does not update the workflow steps.',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.string(),
      name: v.optional(v.string()),
      enabled: v.optional(v.boolean()),
      on: v.optional(v.string()),
      schedule: v.optional(WorkflowScheduleRepresentationSchema),
      concurrency: v.optional(WorkflowConcurrencyRepresentationSchema),
      if: v.optional(v.string()),
      steps: v.optional(v.array(WorkflowStepRepresentationSchema)),
      state: v.optional(WorkflowStateRepresentationSchema),
      with: v.optional(MultivaluedHashMapStringStringSchema),
      cancelInProgress: v.optional(v.string()),
      restartInProgress: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRealmsRealmWorkflowsId = os
  .route({
    method: 'DELETE',
    path: '/admin/realms/{realm}/workflows/{id}',
    tags: ['Workflows'],
    summary: 'Delete workflow',
    description: 'Delete the workflow and its configuration.',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmWorkflowsIdActivateTypeResourceId = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/workflows/{id}/activate/{type}/{resourceId}',
    tags: ['Workflows'],
    summary: 'Activate workflow for resource',
    description:
      'Activate the workflow for the given resource type and identifier. Optionally schedule the first step using the notBefore parameter.',
    successStatus: 204,
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.string(),
      resourceId: v.string(),
      type: v.object({}),
      notBefore: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRealmsRealmWorkflowsIdDeactivateTypeResourceId = os
  .route({
    method: 'POST',
    path: '/admin/realms/{realm}/workflows/{id}/deactivate/{type}/{resourceId}',
    tags: ['Workflows'],
    summary: 'Deactivate workflow for resource',
    description: 'Deactivate the workflow for the given resource type and identifier.',
    successStatus: 204,
  })
  .input(
    v.object({ realm: v.string(), id: v.string(), resourceId: v.string(), type: v.object({}) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
