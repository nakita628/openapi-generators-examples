import { initTRPC, TRPCError } from '@trpc/server'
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
  MembershipTypeSchema,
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

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminRealms: t.procedure
    .input(v.object({ briefRepresentation: v.optional(v.boolean(), false) }))
    .output(v.array(RealmRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealms: t.procedure.input(v.file()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminRealmsRealm: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(RealmRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealm: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealm: t.procedure.input(v.object({ realm: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminRealmsRealmAdminEvents: t.procedure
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
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        operationTypes: v.optional(v.array(v.string())),
        resourcePath: v.optional(v.string()),
        resourceTypes: v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(AdminEventRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAdminEvents: t.procedure
    .input(v.object({ realm: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAttackDetectionBruteForceUsers: t.procedure
    .input(v.object({ realm: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAttackDetectionBruteForceUsersUserId: t.procedure
    .input(v.object({ realm: v.string(), userId: v.string() }))
    .output(v.record(v.string(), v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAttackDetectionBruteForceUsersUserId: t.procedure
    .input(v.object({ realm: v.string(), userId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationAuthenticatorProviders: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(v.record(v.string(), v.any())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationClientAuthenticatorProviders: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(v.record(v.string(), v.any())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationConfig: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.optional(v.string()),
        alias: v.optional(v.string()),
        config: v.optional(v.record(v.string(), v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationConfigDescriptionProviderId: t.procedure
    .input(v.object({ realm: v.string(), providerId: v.string() }))
    .output(AuthenticatorConfigInfoRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationConfigId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(AuthenticatorConfigRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmAuthenticationConfigId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        alias: v.optional(v.string()),
        config: v.optional(v.record(v.string(), v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAuthenticationConfigId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationExecutions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationExecutionsExecutionId: t.procedure
    .input(v.object({ realm: v.string(), executionId: v.string() }))
    .output(AuthenticationExecutionRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAuthenticationExecutionsExecutionId: t.procedure
    .input(v.object({ realm: v.string(), executionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationExecutionsExecutionIdConfig: t.procedure
    .input(
      v.object({
        realm: v.string(),
        executionId: v.string(),
        id: v.optional(v.string()),
        alias: v.optional(v.string()),
        config: v.optional(v.record(v.string(), v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationExecutionsExecutionIdConfigId: t.procedure
    .input(v.object({ realm: v.string(), executionId: v.string(), id: v.string() }))
    .output(AuthenticatorConfigRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationExecutionsExecutionIdLowerPriority: t.procedure
    .input(v.object({ realm: v.string(), executionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationExecutionsExecutionIdRaisePriority: t.procedure
    .input(v.object({ realm: v.string(), executionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationFlows: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(AuthenticationFlowRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationFlows: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationFlowsFlowAliasCopy: t.procedure
    .input(
      v.object({
        realm: v.string(),
        flowAlias: v.string(),
        body: v.record(v.string(), v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationFlowsFlowAliasExecutions: t.procedure
    .input(v.object({ realm: v.string(), flowAlias: v.string() }))
    .output(v.array(AuthenticationExecutionInfoRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmAuthenticationFlowsFlowAliasExecutions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsExecution: t.procedure
    .input(
      v.object({ realm: v.string(), flowAlias: v.string(), body: v.record(v.string(), v.any()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsFlow: t.procedure
    .input(
      v.object({ realm: v.string(), flowAlias: v.string(), body: v.record(v.string(), v.any()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationFlowsId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(AuthenticationFlowRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmAuthenticationFlowsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAuthenticationFlowsId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationFormActionProviders: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(v.record(v.string(), v.any())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationFormProviders: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(v.record(v.string(), v.any())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationPerClientConfigDescription: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.record(v.string(), v.array(ConfigPropertyRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationRegisterRequiredAction: t.procedure
    .input(v.object({ realm: v.string(), body: v.record(v.string(), v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationRequiredActions: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(RequiredActionProviderRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationRequiredActionsAlias: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string() }))
    .output(RequiredActionProviderRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmAuthenticationRequiredActionsAlias: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAuthenticationRequiredActionsAlias: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationRequiredActionsAliasConfig: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string() }))
    .output(RequiredActionConfigRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmAuthenticationRequiredActionsAliasConfig: t.procedure
    .input(
      v.object({
        realm: v.string(),
        alias: v.string(),
        config: v.optional(v.record(v.string(), v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAuthenticationRequiredActionsAliasConfig: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationRequiredActionsAliasConfigDescription: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string() }))
    .output(RequiredActionConfigInfoRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationRequiredActionsAliasLowerPriority: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationRequiredActionsAliasRaisePriority: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationUnregisteredRequiredActions: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(v.record(v.string(), v.string())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientDescriptionConverter: t.procedure
    .input(v.object({ realm: v.string(), body: v.string() }))
    .output(ClientRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientPoliciesPolicies: t.procedure
    .input(v.object({ realm: v.string(), 'include-global-policies': v.optional(v.boolean()) }))
    .output(ClientPoliciesRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientPoliciesPolicies: t.procedure
    .input(
      v.object({
        realm: v.string(),
        policies: v.optional(v.array(ClientPolicyRepresentationSchema)),
        globalPolicies: v.optional(v.array(ClientPolicyRepresentationSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientPoliciesProfiles: t.procedure
    .input(v.object({ realm: v.string(), 'include-global-profiles': v.optional(v.boolean()) }))
    .output(ClientProfilesRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientPoliciesProfiles: t.procedure
    .input(
      v.object({
        realm: v.string(),
        profiles: v.optional(v.array(ClientProfileRepresentationSchema)),
        globalProfiles: v.optional(v.array(ClientProfileRepresentationSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientRegistrationPolicyProviders: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(ComponentTypeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopes: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientScopes: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeId: t.procedure
    .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
    .output(ClientScopeRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientScopesClientScopeId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientScopesClientScopeId: t.procedure
    .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersAddModels: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-scope-id': v.string(),
        body: v.array(ProtocolMapperRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModels: t.procedure
    .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
    .output(v.array(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModels: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsId: t.procedure
    .input(v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }))
    .output(ProtocolMapperRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsId: t.procedure
    .input(v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersProtocolProtocol: t.procedure
    .input(v.object({ realm: v.string(), 'client-scope-id': v.string(), protocol: v.string() }))
    .output(v.array(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappings: t.procedure
    .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClient: t.procedure
    .input(v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClient: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-scope-id': v.string(),
        client: v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClient: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-scope-id': v.string(),
        client: v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientAvailable: t.procedure
    .input(v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientComposite: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-scope-id': v.string(),
        client: v.string(),
        briefRepresentation: v.optional(v.boolean(), true),
      }),
    )
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealm: t.procedure
    .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealm: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-scope-id': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealm: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-scope-id': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmAvailable: t.procedure
    .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmComposite: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-scope-id': v.string(),
        briefRepresentation: v.optional(v.boolean(), true),
      }),
    )
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientSessionStats: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(v.record(v.string(), v.string())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplates: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientTemplates: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeId: t.procedure
    .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
    .output(ClientScopeRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientTemplatesClientScopeId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientTemplatesClientScopeId: t.procedure
    .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersAddModels: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-scope-id': v.string(),
        body: v.array(ProtocolMapperRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModels: t.procedure
    .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
    .output(v.array(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModels: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsId: t.procedure
    .input(v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }))
    .output(ProtocolMapperRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsId: t.procedure
    .input(v.object({ realm: v.string(), 'client-scope-id': v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersProtocolProtocol: t.procedure
    .input(v.object({ realm: v.string(), 'client-scope-id': v.string(), protocol: v.string() }))
    .output(v.array(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappings: t.procedure
    .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClient: t.procedure
    .input(v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClient: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-scope-id': v.string(),
        client: v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClient: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-scope-id': v.string(),
        client: v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientAvailable: t.procedure
    .input(v.object({ realm: v.string(), 'client-scope-id': v.string(), client: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientComposite: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-scope-id': v.string(),
        client: v.string(),
        briefRepresentation: v.optional(v.boolean(), true),
      }),
    )
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealm: t.procedure
    .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealm: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-scope-id': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealm: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-scope-id': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmAvailable: t.procedure
    .input(v.object({ realm: v.string(), 'client-scope-id': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmComposite: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-scope-id': v.string(),
        briefRepresentation: v.optional(v.boolean(), true),
      }),
    )
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTypes: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(ClientTypesRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientTypes: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-types': v.optional(v.array(ClientTypeRepresentationSchema)),
        'global-client-types': v.optional(v.array(ClientTypeRepresentationSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClients: t.procedure
    .input(
      v.object({
        realm: v.string(),
        clientId: v.optional(v.string()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        q: v.optional(v.string()),
        search: v.optional(v.boolean(), false),
        viewableOnly: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(ClientRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClients: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsInitialAccess: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(ClientInitialAccessPresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsInitialAccess: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsInitialAccessId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuid: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
    .output(ClientRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuid: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServer: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
    .output(ResourceServerRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidAuthzResourceServer: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerImport: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermission: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        fields: v.optional(v.string()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        permission: v.optional(v.boolean()),
        policyId: v.optional(v.string()),
        resource: v.optional(v.string()),
        resourceType: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    )
    .output(v.array(AbstractPolicyRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermission: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), body: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionEvaluate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionProviders: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
    .output(v.array(PolicyProviderRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionSearch: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        fields: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .output(AbstractPolicyRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicy: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        fields: v.optional(v.string()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        permission: v.optional(v.boolean()),
        policyId: v.optional(v.string()),
        resource: v.optional(v.string()),
        resourceType: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    )
    .output(v.array(AbstractPolicyRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicy: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), body: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyEvaluate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyProviders: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
    .output(v.array(PolicyProviderRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicySearch: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        fields: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .output(AbstractPolicyRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResource: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        _id: v.optional(v.string()),
        deep: v.optional(v.boolean()),
        exactName: v.optional(v.boolean()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        matchingUri: v.optional(v.boolean()),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
      }),
    )
    .output(v.array(ResourceRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerResource: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        _id: v.optional(v.string()),
        deep: v.optional(v.boolean()),
        exactName: v.optional(v.boolean()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        matchingUri: v.optional(v.boolean()),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceSearch: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        _id: v.optional(v.string()),
        deep: v.optional(v.boolean()),
        exactName: v.optional(v.boolean()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        matchingUri: v.optional(v.boolean()),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
      }),
    )
    .output(ResourceRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        _id: v.optional(v.string()),
        deep: v.optional(v.boolean()),
        exactName: v.optional(v.boolean()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        matchingUri: v.optional(v.boolean()),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
        'resource-id': v.string(),
      }),
    )
    .output(ResourceRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        _id: v.optional(v.string()),
        deep: v.optional(v.boolean()),
        exactName: v.optional(v.boolean()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        matchingUri: v.optional(v.boolean()),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
        'resource-id': v.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        _id: v.optional(v.string()),
        deep: v.optional(v.boolean()),
        exactName: v.optional(v.boolean()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        matchingUri: v.optional(v.boolean()),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
        'resource-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdAttributes: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        _id: v.optional(v.string()),
        deep: v.optional(v.boolean()),
        exactName: v.optional(v.boolean()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        matchingUri: v.optional(v.boolean()),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
        'resource-id': v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdPermissions: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        _id: v.optional(v.string()),
        deep: v.optional(v.boolean()),
        exactName: v.optional(v.boolean()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        matchingUri: v.optional(v.boolean()),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
        'resource-id': v.string(),
      }),
    )
    .output(v.array(PolicyRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdScopes: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        _id: v.optional(v.string()),
        deep: v.optional(v.boolean()),
        exactName: v.optional(v.boolean()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        matchingUri: v.optional(v.boolean()),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        name: v.optional(v.string()),
        owner: v.optional(v.string()),
        scope: v.optional(v.string()),
        type: v.optional(v.string()),
        uri: v.optional(v.string()),
        'resource-id': v.string(),
      }),
    )
    .output(v.array(ScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScope: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.string()),
        scopeId: v.optional(v.string()),
      }),
    )
    .output(v.array(ScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerScope: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeSearch: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), name: v.optional(v.string()) }))
    .output(v.array(ScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeId: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), 'scope-id': v.string() }))
    .output(ScopeRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeId: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), 'scope-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdPermissions: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), 'scope-id': v.string() }))
    .output(v.array(PolicyRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdResources: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), 'scope-id': v.string() }))
    .output(v.array(ResourceRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerSettings: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
    .output(ResourceServerRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidCertificatesAttr: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }))
    .output(CertificateRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrDownload: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerate: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }))
    .output(CertificateRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerateAndDownload: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrUpload: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }))
    .output(CertificateRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrUploadCertificate: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), attr: v.string() }))
    .output(CertificateRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidClientSecret: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
    .output(CredentialRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidClientSecret: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
    .output(CredentialRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidClientSecretRotated: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
    .output(CredentialRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidClientSecretRotated: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidDefaultClientScopes: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
    .output(v.array(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeId: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), clientScopeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeId: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), clientScopeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleAccessToken: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleIdToken: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleSamlResponse: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleUserinfo: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        scope: v.optional(v.string()),
        userId: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesProtocolMappers: t.procedure
    .input(
      v.object({ realm: v.string(), 'client-uuid': v.string(), scope: v.optional(v.string()) }),
    )
    .output(v.array(ProtocolMapperEvaluationRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdGranted: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        roleContainerId: v.string(),
        scope: v.optional(v.string()),
      }),
    )
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdNotGranted:
    t.procedure
      .input(
        v.object({
          realm: v.string(),
          'client-uuid': v.string(),
          roleContainerId: v.string(),
          scope: v.optional(v.string()),
        }),
      )
      .output(v.array(RoleRepresentationSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAdminRealmsRealmClientsClientUuidInstallationProvidersProviderId: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), providerId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidManagementPermissions: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidManagementPermissions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidNodes: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        body: v.record(v.string(), v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidNodesNode: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), node: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidOfflineSessionCount: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidOfflineSessions: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
      }),
    )
    .output(v.array(UserSessionRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidOptionalClientScopes: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
    .output(v.array(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeId: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), clientScopeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeId: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), clientScopeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidProtocolMappersAddModels: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        body: v.array(ProtocolMapperRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidProtocolMappersModels: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
    .output(v.array(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidProtocolMappersModels: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidProtocolMappersModelsId: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), id: v.string() }))
    .output(ProtocolMapperRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidProtocolMappersModelsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidProtocolMappersModelsId: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidProtocolMappersProtocolProtocol: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), protocol: v.string() }))
    .output(v.array(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidPushRevocation: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
    .output(GlobalRequestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidRegistrationAccessToken: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
    .output(ClientRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRoles: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        briefRepresentation: v.optional(v.boolean(), true),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        search: v.optional(v.string(), ''),
      }),
    )
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidRoles: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleName: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }))
    .output(RoleRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidRolesRoleName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidRolesRoleName: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameComposites: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidRolesRoleNameComposites: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        'role-name': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidRolesRoleNameComposites: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        'role-name': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesClientsTargetClientUuid: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        'role-name': v.string(),
        targetClientUuid: v.string(),
      }),
    )
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesRealm: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameGroups: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        'role-name': v.string(),
        briefRepresentation: v.optional(v.boolean(), true),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
      }),
    )
    .output(v.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissions: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), 'role-name': v.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameUsers: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        'role-name': v.string(),
        briefRepresentation: v.optional(v.boolean()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
      }),
    )
    .output(v.array(UserRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappings: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClient: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), client: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidScopeMappingsClientsClient: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        client: v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidScopeMappingsClientsClient: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        client: v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientAvailable: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string(), client: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientComposite: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        client: v.string(),
        briefRepresentation: v.optional(v.boolean(), true),
      }),
    )
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappingsRealm: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidScopeMappingsRealm: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidScopeMappingsRealm: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappingsRealmAvailable: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappingsRealmComposite: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        briefRepresentation: v.optional(v.boolean(), true),
      }),
    )
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidServiceAccountUser: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
    .output(UserRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidSessionCount: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidTestNodesAvailable: t.procedure
    .input(v.object({ realm: v.string(), 'client-uuid': v.string() }))
    .output(GlobalRequestResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidUserSessions: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'client-uuid': v.string(),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
      }),
    )
    .output(v.array(UserSessionRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmComponents: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmComponents: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmComponentsId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(ComponentRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmComponentsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmComponentsId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmComponentsIdSubComponentTypes: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), type: v.optional(v.string()) }))
    .output(v.array(ComponentTypeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmCredentialRegistrators: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmDefaultDefaultClientScopes: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmDefaultDefaultClientScopesClientScopeId: t.procedure
    .input(v.object({ realm: v.string(), clientScopeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmDefaultDefaultClientScopesClientScopeId: t.procedure
    .input(v.object({ realm: v.string(), clientScopeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmDefaultGroups: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmDefaultGroupsGroupId: t.procedure
    .input(v.object({ realm: v.string(), groupId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmDefaultGroupsGroupId: t.procedure
    .input(v.object({ realm: v.string(), groupId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmDefaultOptionalClientScopes: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmDefaultOptionalClientScopesClientScopeId: t.procedure
    .input(v.object({ realm: v.string(), clientScopeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmDefaultOptionalClientScopesClientScopeId: t.procedure
    .input(v.object({ realm: v.string(), clientScopeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmEvents: t.procedure
    .input(
      v.object({
        realm: v.string(),
        client: v.optional(v.string()),
        dateFrom: v.optional(v.string()),
        dateTo: v.optional(v.string()),
        direction: v.optional(v.string()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        ipAddress: v.optional(v.string()),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        type: v.optional(v.array(v.string())),
        user: v.optional(v.string()),
      }),
    )
    .output(v.array(EventRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmEvents: t.procedure.input(v.object({ realm: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminRealmsRealmEventsConfig: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(RealmEventsConfigRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmEventsConfig: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupByPathPath: t.procedure
    .input(v.object({ realm: v.string(), path: v.pipe(v.string(), v.regex(/.*/)) }))
    .output(GroupRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroups: t.procedure
    .input(
      v.object({
        realm: v.string(),
        briefRepresentation: v.optional(v.boolean(), true),
        exact: v.optional(v.boolean(), false),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        populateHierarchy: v.optional(v.boolean(), true),
        q: v.optional(v.string()),
        search: v.optional(v.string()),
        subGroupsCount: v.optional(v.boolean(), true),
      }),
    )
    .output(v.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmGroups: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsCount: t.procedure
    .input(
      v.object({
        realm: v.string(),
        search: v.optional(v.string()),
        top: v.optional(v.boolean(), false),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupId: t.procedure
    .input(v.object({ realm: v.string(), 'group-id': v.string() }))
    .output(GroupRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmGroupsGroupId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmGroupsGroupId: t.procedure
    .input(v.object({ realm: v.string(), 'group-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdChildren: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'group-id': v.string(),
        briefRepresentation: v.optional(v.boolean(), false),
        exact: v.optional(v.boolean()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        search: v.optional(v.string()),
        subGroupsCount: v.optional(v.boolean(), true),
      }),
    )
    .output(v.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmGroupsGroupIdChildren: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdManagementPermissions: t.procedure
    .input(v.object({ realm: v.string(), 'group-id': v.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmGroupsGroupIdManagementPermissions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdMembers: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'group-id': v.string(),
        briefRepresentation: v.optional(v.boolean()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(UserRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappings: t.procedure
    .input(v.object({ realm: v.string(), 'group-id': v.string() }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientId: t.procedure
    .input(v.object({ realm: v.string(), 'group-id': v.string(), 'client-id': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'group-id': v.string(),
        'client-id': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'group-id': v.string(),
        'client-id': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdAvailable: t.procedure
    .input(v.object({ realm: v.string(), 'group-id': v.string(), 'client-id': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdComposite: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'group-id': v.string(),
        'client-id': v.string(),
        briefRepresentation: v.optional(v.boolean(), true),
      }),
    )
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsRealm: t.procedure
    .input(v.object({ realm: v.string(), 'group-id': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmGroupsGroupIdRoleMappingsRealm: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'group-id': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmGroupsGroupIdRoleMappingsRealm: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'group-id': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmAvailable: t.procedure
    .input(v.object({ realm: v.string(), 'group-id': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmComposite: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'group-id': v.string(),
        briefRepresentation: v.optional(v.boolean(), true),
      }),
    )
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmIdentityProviderImportConfig: t.procedure
    .input(v.object({ realm: v.string(), body: v.record(v.string(), v.any()) }))
    .output(v.record(v.string(), v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstances: t.procedure
    .input(
      v.object({
        realm: v.string(),
        briefRepresentation: v.optional(v.boolean()),
        capability: v.optional(v.string()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        realmOnly: v.optional(v.boolean()),
        search: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    )
    .output(v.array(IdentityProviderRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmIdentityProviderInstances: t.procedure
    .input(
      v.object({
        realm: v.string(),
        alias: v.optional(v.string()),
        displayName: v.optional(v.string()),
        internalId: v.optional(v.string()),
        providerId: v.optional(v.string()),
        enabled: v.optional(v.boolean()),
        updateProfileFirstLoginMode: v.optional(
          v.pipe(v.string(), v.metadata({ deprecated: true })),
        ),
        trustEmail: v.optional(v.boolean()),
        storeToken: v.optional(v.boolean()),
        addReadTokenRoleOnCreate: v.optional(v.boolean()),
        authenticateByDefault: v.optional(v.boolean()),
        linkOnly: v.optional(v.boolean()),
        hideOnLogin: v.optional(v.boolean()),
        firstBrokerLoginFlowAlias: v.optional(v.string()),
        postBrokerLoginFlowAlias: v.optional(v.string()),
        organizationLinks: v.optional(
          v.array(OrganizationIdentityProviderLinkRepresentationSchema),
        ),
        config: v.optional(v.record(v.string(), v.string())),
        types: v.optional(v.array(v.string())),
        updateProfileFirstLogin: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
        organizationId: v.optional(
          v.pipe(v.string(), v.metadata({ deprecated: true, writeOnly: true })),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAlias: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string() }))
    .output(IdentityProviderRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmIdentityProviderInstancesAlias: t.procedure
    .input(
      v.object({
        realm: v.string(),
        alias: v.string(),
        displayName: v.optional(v.string()),
        internalId: v.optional(v.string()),
        providerId: v.optional(v.string()),
        enabled: v.optional(v.boolean()),
        updateProfileFirstLoginMode: v.optional(
          v.pipe(v.string(), v.metadata({ deprecated: true })),
        ),
        trustEmail: v.optional(v.boolean()),
        storeToken: v.optional(v.boolean()),
        addReadTokenRoleOnCreate: v.optional(v.boolean()),
        authenticateByDefault: v.optional(v.boolean()),
        linkOnly: v.optional(v.boolean()),
        hideOnLogin: v.optional(v.boolean()),
        firstBrokerLoginFlowAlias: v.optional(v.string()),
        postBrokerLoginFlowAlias: v.optional(v.string()),
        organizationLinks: v.optional(
          v.array(OrganizationIdentityProviderLinkRepresentationSchema),
        ),
        config: v.optional(v.record(v.string(), v.string())),
        types: v.optional(v.array(v.string())),
        updateProfileFirstLogin: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
        organizationId: v.optional(
          v.pipe(v.string(), v.metadata({ deprecated: true, writeOnly: true })),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmIdentityProviderInstancesAlias: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAliasExport: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string(), format: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissions: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAliasMapperTypes: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAliasMappers: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string() }))
    .output(v.array(IdentityProviderMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmIdentityProviderInstancesAliasMappers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAliasMappersId: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string(), id: v.string() }))
    .output(IdentityProviderMapperRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmIdentityProviderInstancesAliasMappersId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmIdentityProviderInstancesAliasMappersId: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAliasReloadKeys: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderProvidersProviderId: t.procedure
    .input(v.object({ realm: v.string(), provider_id: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmIdentityProviderUploadCertificate: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(CertificateRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmKeys: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(KeysMetadataRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmLocalization: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmLocalizationLocale: t.procedure
    .input(
      v.object({
        realm: v.string(),
        locale: v.string(),
        useRealmDefaultLocaleFallback: v.optional(v.boolean()),
      }),
    )
    .output(v.record(v.string(), v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmLocalizationLocale: t.procedure
    .input(
      v.object({ realm: v.string(), locale: v.string(), body: v.record(v.string(), v.string()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmLocalizationLocale: t.procedure
    .input(v.object({ realm: v.string(), locale: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmLocalizationLocaleKey: t.procedure
    .input(v.object({ realm: v.string(), key: v.string(), locale: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmLocalizationLocaleKey: t.procedure
    .input(v.object({ realm: v.string(), key: v.string(), locale: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmLocalizationLocaleKey: t.procedure
    .input(v.object({ realm: v.string(), key: v.string(), locale: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmLogoutAll: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(GlobalRequestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizations: t.procedure
    .input(
      v.object({
        realm: v.string(),
        briefRepresentation: v.optional(v.boolean(), true),
        exact: v.optional(v.boolean()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        identityProvider: v.optional(v.string()),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        q: v.optional(v.string()),
        search: v.optional(v.string()),
      }),
    )
    .output(v.array(OrganizationRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsCount: t.procedure
    .input(
      v.object({
        realm: v.string(),
        exact: v.optional(v.boolean()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsMembersMemberIdOrganizations: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'member-id': v.string(),
        briefRepresentation: v.optional(v.boolean(), true),
      }),
    )
    .output(v.array(OrganizationRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgId: t.procedure
    .input(v.object({ realm: v.string(), 'org-id': v.string() }))
    .output(OrganizationRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmOrganizationsOrgId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgId: t.procedure
    .input(v.object({ realm: v.string(), 'org-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroups: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        briefRepresentation: v.optional(v.boolean(), true),
        exact: v.optional(v.boolean(), false),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        populateHierarchy: v.optional(v.boolean(), false),
        q: v.optional(v.string()),
        search: v.optional(v.string()),
        subGroupsCount: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdGroups: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupByPathPath: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        path: v.pipe(v.string(), v.regex(/.*/)),
        briefRepresentation: v.optional(v.boolean(), true),
        subGroupsCount: v.optional(v.boolean(), false),
      }),
    )
    .output(GroupRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        subGroupsCount: v.optional(v.boolean(), false),
      }),
    )
    .output(GroupRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmOrganizationsOrgIdGroupsGroupId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupId: t.procedure
    .input(v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildren: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        exact: v.optional(v.boolean()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        search: v.optional(v.string()),
        subGroupsCount: v.optional(v.boolean()),
      }),
    )
    .output(v.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildren: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembers: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        briefRepresentation: v.optional(v.boolean()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(MemberRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        userId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        userId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappings: t.procedure
    .input(v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        'client-id': v.string(),
      }),
    )
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        'client-id': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        'client-id': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdAvailable:
    t.procedure
      .input(
        v.object({
          realm: v.string(),
          'org-id': v.string(),
          'group-id': v.string(),
          'client-id': v.string(),
        }),
      )
      .output(v.array(RoleRepresentationSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdComposite:
    t.procedure
      .input(
        v.object({
          realm: v.string(),
          'org-id': v.string(),
          'group-id': v.string(),
          'client-id': v.string(),
          briefRepresentation: v.optional(v.boolean(), true),
        }),
      )
      .output(v.array(RoleRepresentationSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealm: t.procedure
    .input(v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealm: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealm: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmAvailable: t.procedure
    .input(v.object({ realm: v.string(), 'org-id': v.string(), 'group-id': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmComposite: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'group-id': v.string(),
        briefRepresentation: v.optional(v.boolean(), true),
      }),
    )
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdIdentityProviders: t.procedure
    .input(v.object({ realm: v.string(), 'org-id': v.string() }))
    .output(v.array(IdentityProviderRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdIdentityProviders: t.procedure
    .input(v.object({ realm: v.string(), 'org-id': v.string(), body: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAlias: t.procedure
    .input(v.object({ realm: v.string(), 'org-id': v.string(), alias: v.string() }))
    .output(IdentityProviderRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAlias: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAlias: t.procedure
    .input(v.object({ realm: v.string(), 'org-id': v.string(), alias: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasGroups: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        alias: v.string(),
        briefRepresentation: v.optional(v.boolean(), true),
        exact: v.optional(v.boolean(), false),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        q: v.optional(v.string()),
        search: v.optional(v.string()),
        subGroupsCount: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdInvitations: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        email: v.optional(v.string()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        firstName: v.optional(v.string()),
        lastName: v.optional(v.string()),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        search: v.optional(v.string()),
        status: v.optional(v.string()),
      }),
    )
    .output(v.array(OrganizationInvitationRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdInvitationsId: t.procedure
    .input(v.object({ realm: v.string(), 'org-id': v.string(), id: v.string() }))
    .output(OrganizationInvitationRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdInvitationsId: t.procedure
    .input(v.object({ realm: v.string(), 'org-id': v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdInvitationsIdResend: t.procedure
    .input(v.object({ realm: v.string(), 'org-id': v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdMembers: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        briefRepresentation: v.optional(v.boolean(), true),
        exact: v.optional(v.boolean()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        membershipType: v.optional(v.string()),
        search: v.optional(v.string()),
      }),
    )
    .output(v.array(MemberRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdMembers: t.procedure
    .input(v.object({ realm: v.string(), 'org-id': v.string(), body: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdMembersCount: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdMembersInviteExistingUser: t.procedure
    .input(v.object({ realm: v.string(), 'org-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdMembersInviteUser: t.procedure
    .input(v.object({ realm: v.string(), 'org-id': v.string(), client_id: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdMembersMemberId: t.procedure
    .input(v.object({ realm: v.string(), 'org-id': v.string(), 'member-id': v.string() }))
    .output(MemberRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdMembersMemberId: t.procedure
    .input(v.object({ realm: v.string(), 'org-id': v.string(), 'member-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdGroups: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'member-id': v.string(),
        briefRepresentation: v.optional(v.boolean(), true),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        search: v.optional(v.string()),
      }),
    )
    .output(v.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmOrganizationsOrgIdMembersMemberIdMembershipType: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'member-id': v.string(),
        body: MembershipTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdOrganizations: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'org-id': v.string(),
        'member-id': v.string(),
        briefRepresentation: v.optional(v.boolean(), true),
      }),
    )
    .output(v.array(OrganizationRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmPartialExport: t.procedure
    .input(
      v.object({
        realm: v.string(),
        exportClients: v.optional(v.boolean()),
        exportGroupsAndRoles: v.optional(v.boolean()),
      }),
    )
    .output(RealmRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmPartialImport: t.procedure
    .input(v.object({ realm: v.string(), body: v.file() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmPushRevocation: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(GlobalRequestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRoles: t.procedure
    .input(
      v.object({
        realm: v.string(),
        briefRepresentation: v.optional(v.boolean(), true),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        search: v.optional(v.string(), ''),
      }),
    )
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmRoles: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesByIdRoleId: t.procedure
    .input(v.object({ realm: v.string(), 'role-id': v.string() }))
    .output(RoleRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmRolesByIdRoleId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmRolesByIdRoleId: t.procedure
    .input(v.object({ realm: v.string(), 'role-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesByIdRoleIdComposites: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'role-id': v.string(),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        search: v.optional(v.string()),
      }),
    )
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmRolesByIdRoleIdComposites: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'role-id': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmRolesByIdRoleIdComposites: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'role-id': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesByIdRoleIdCompositesClientsClientUuid: t.procedure
    .input(v.object({ realm: v.string(), clientUuid: v.string(), 'role-id': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesByIdRoleIdCompositesRealm: t.procedure
    .input(v.object({ realm: v.string(), 'role-id': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesByIdRoleIdManagementPermissions: t.procedure
    .input(v.object({ realm: v.string(), 'role-id': v.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmRolesByIdRoleIdManagementPermissions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleName: t.procedure
    .input(v.object({ realm: v.string(), 'role-name': v.string() }))
    .output(RoleRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmRolesRoleName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmRolesRoleName: t.procedure
    .input(v.object({ realm: v.string(), 'role-name': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleNameComposites: t.procedure
    .input(v.object({ realm: v.string(), 'role-name': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmRolesRoleNameComposites: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'role-name': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmRolesRoleNameComposites: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'role-name': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleNameCompositesClientsTargetClientUuid: t.procedure
    .input(v.object({ realm: v.string(), 'role-name': v.string(), targetClientUuid: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleNameCompositesRealm: t.procedure
    .input(v.object({ realm: v.string(), 'role-name': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleNameGroups: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'role-name': v.string(),
        briefRepresentation: v.optional(v.boolean(), true),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
      }),
    )
    .output(v.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleNameManagementPermissions: t.procedure
    .input(v.object({ realm: v.string(), 'role-name': v.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmRolesRoleNameManagementPermissions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleNameUsers: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'role-name': v.string(),
        briefRepresentation: v.optional(v.boolean()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
      }),
    )
    .output(v.array(UserRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmSessionsSession: t.procedure
    .input(
      v.object({
        realm: v.string(),
        session: v.string(),
        isOffline: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmTestSMTPConnection: t.procedure
    .input(v.object({ realm: v.string(), body: v.record(v.string(), v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsers: t.procedure
    .input(
      v.object({
        realm: v.string(),
        briefRepresentation: v.optional(v.boolean()),
        createdAfter: v.optional(v.string()),
        createdBefore: v.optional(v.string()),
        email: v.optional(v.string()),
        emailVerified: v.optional(v.boolean()),
        enabled: v.optional(v.boolean()),
        exact: v.optional(v.boolean()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        firstName: v.optional(v.string()),
        idpAlias: v.optional(v.string()),
        idpUserId: v.optional(v.string()),
        lastName: v.optional(v.string()),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        q: v.optional(v.string()),
        search: v.optional(v.string()),
        username: v.optional(v.string()),
      }),
    )
    .output(v.array(UserRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersManagementPermissions: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersManagementPermissions: t.procedure
    .input(
      v.object({
        realm: v.string(),
        enabled: v.optional(v.boolean()),
        resource: v.optional(v.string()),
        scopePermissions: v.optional(v.record(v.string(), v.string())),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersCount: t.procedure
    .input(
      v.object({
        realm: v.string(),
        createdAfter: v.optional(v.string()),
        createdBefore: v.optional(v.string()),
        email: v.optional(v.string()),
        emailVerified: v.optional(v.boolean()),
        enabled: v.optional(v.boolean()),
        exact: v.optional(v.boolean()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersProfile: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(UPConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersProfile: t.procedure
    .input(
      v.object({
        realm: v.string(),
        attributes: v.optional(v.array(UPAttributeSchema)),
        groups: v.optional(v.array(UPGroupSchema)),
        unmanagedAttributePolicy: v.optional(UnmanagedAttributePolicySchema),
      }),
    )
    .output(UPConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersProfileMetadata: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(UserProfileMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'user-id': v.string(),
        userProfileMetadata: v.optional(v.boolean()),
      }),
    )
    .output(UserRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserId: t.procedure
    .input(v.object({ realm: v.string(), 'user-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdConfiguredUserStorageCredentialTypes: t.procedure
    .input(v.object({ realm: v.string(), 'user-id': v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdConsents: t.procedure
    .input(v.object({ realm: v.string(), 'user-id': v.string() }))
    .output(v.array(v.record(v.string(), v.any())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserIdConsentsClient: t.procedure
    .input(v.object({ realm: v.string(), 'user-id': v.string(), client: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdCredentials: t.procedure
    .input(v.object({ realm: v.string(), 'user-id': v.string() }))
    .output(v.array(CredentialRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserIdCredentialsCredentialId: t.procedure
    .input(v.object({ realm: v.string(), 'user-id': v.string(), credentialId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveAfterNewPreviousCredentialId:
    t.procedure
      .input(
        v.object({
          realm: v.string(),
          'user-id': v.string(),
          credentialId: v.string(),
          newPreviousCredentialId: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveToFirst: t.procedure
    .input(v.object({ realm: v.string(), 'user-id': v.string(), credentialId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdCredentialsCredentialIdUserLabel: t.procedure
    .input(v.object({ realm: v.string(), 'user-id': v.string(), credentialId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdDisableCredentialTypes: t.procedure
    .input(v.object({ realm: v.string(), 'user-id': v.string(), body: v.array(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdExecuteActionsEmail: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'user-id': v.string(),
        client_id: v.optional(v.string()),
        lifespan: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        redirect_uri: v.optional(v.string()),
        body: v.array(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdFederatedIdentity: t.procedure
    .input(v.object({ realm: v.string(), 'user-id': v.string() }))
    .output(v.array(FederatedIdentityRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsersUserIdFederatedIdentityProvider: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserIdFederatedIdentityProvider: t.procedure
    .input(v.object({ realm: v.string(), 'user-id': v.string(), provider: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdGroups: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'user-id': v.string(),
        briefRepresentation: v.optional(v.boolean(), true),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        search: v.optional(v.string()),
      }),
    )
    .output(v.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdGroupsCount: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdGroupsGroupId: t.procedure
    .input(v.object({ realm: v.string(), 'user-id': v.string(), groupId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserIdGroupsGroupId: t.procedure
    .input(v.object({ realm: v.string(), 'user-id': v.string(), groupId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsersUserIdImpersonation: t.procedure
    .input(v.object({ realm: v.string(), 'user-id': v.string() }))
    .output(v.record(v.string(), v.any()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsersUserIdLogout: t.procedure
    .input(v.object({ realm: v.string(), 'user-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdOfflineSessionsClientUuid: t.procedure
    .input(v.object({ realm: v.string(), 'user-id': v.string(), clientUuid: v.string() }))
    .output(v.array(UserSessionRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdResetPassword: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdResetPasswordEmail: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'user-id': v.string(),
        client_id: v.optional(v.string()),
        redirect_uri: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappings: t.procedure
    .input(v.object({ realm: v.string(), 'user-id': v.string() }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientId: t.procedure
    .input(v.object({ realm: v.string(), 'user-id': v.string(), 'client-id': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsersUserIdRoleMappingsClientsClientId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'user-id': v.string(),
        'client-id': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserIdRoleMappingsClientsClientId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'user-id': v.string(),
        'client-id': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdAvailable: t.procedure
    .input(v.object({ realm: v.string(), 'user-id': v.string(), 'client-id': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdComposite: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'user-id': v.string(),
        'client-id': v.string(),
        briefRepresentation: v.optional(v.boolean(), true),
      }),
    )
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappingsRealm: t.procedure
    .input(v.object({ realm: v.string(), 'user-id': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsersUserIdRoleMappingsRealm: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'user-id': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserIdRoleMappingsRealm: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'user-id': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappingsRealmAvailable: t.procedure
    .input(v.object({ realm: v.string(), 'user-id': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappingsRealmComposite: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'user-id': v.string(),
        briefRepresentation: v.optional(v.boolean(), true),
      }),
    )
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdSendVerifyEmail: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'user-id': v.string(),
        client_id: v.optional(v.string()),
        lifespan: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        redirect_uri: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdSessions: t.procedure
    .input(v.object({ realm: v.string(), 'user-id': v.string() }))
    .output(v.array(UserSessionRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdUnmanagedAttributes: t.procedure
    .input(v.object({ realm: v.string(), 'user-id': v.string() }))
    .output(v.record(v.string(), v.array(v.string())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmWorkflows: t.procedure
    .input(
      v.object({
        realm: v.string(),
        exact: v.optional(v.boolean()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        search: v.optional(v.string()),
      }),
    )
    .output(WorkflowRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmWorkflows: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmWorkflowsMigrate: t.procedure
    .input(
      v.object({ realm: v.string(), from: v.optional(v.string()), to: v.optional(v.string()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmWorkflowsScheduledResourceId: t.procedure
    .input(v.object({ realm: v.string(), 'resource-id': v.string() }))
    .output(WorkflowRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmWorkflowsId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), includeId: v.optional(v.boolean()) }))
    .output(WorkflowRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmWorkflowsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmWorkflowsId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmWorkflowsIdActivateTypeResourceId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        resourceId: v.string(),
        type: v.object({}),
        notBefore: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmWorkflowsIdDeactivateTypeResourceId: t.procedure
    .input(
      v.object({ realm: v.string(), id: v.string(), resourceId: v.string(), type: v.object({}) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
