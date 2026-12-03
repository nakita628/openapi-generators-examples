import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ briefRepresentation: z.boolean().default(false).exactOptional() }))
    .output(z.array(RealmRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealms: t.procedure.input(z.file()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminRealmsRealm: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(RealmRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealm: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string().exactOptional(),
        displayName: z.string().exactOptional(),
        displayNameHtml: z.string().exactOptional(),
        notBefore: z.int32().exactOptional(),
        defaultSignatureAlgorithm: z.string().exactOptional(),
        revokeRefreshToken: z.boolean().exactOptional(),
        refreshTokenMaxReuse: z.int32().exactOptional(),
        accessTokenLifespan: z.int32().exactOptional(),
        accessTokenLifespanForImplicitFlow: z.int32().exactOptional(),
        ssoSessionIdleTimeout: z.int32().exactOptional(),
        ssoSessionMaxLifespan: z.int32().exactOptional(),
        ssoSessionIdleTimeoutRememberMe: z.int32().exactOptional(),
        ssoSessionMaxLifespanRememberMe: z.int32().exactOptional(),
        offlineSessionIdleTimeout: z.int32().exactOptional(),
        offlineSessionMaxLifespanEnabled: z.boolean().exactOptional(),
        offlineSessionMaxLifespan: z.int32().exactOptional(),
        clientSessionIdleTimeout: z.int32().exactOptional(),
        clientSessionMaxLifespan: z.int32().exactOptional(),
        clientOfflineSessionIdleTimeout: z.int32().exactOptional(),
        clientOfflineSessionMaxLifespan: z.int32().exactOptional(),
        accessCodeLifespan: z.int32().exactOptional(),
        accessCodeLifespanUserAction: z.int32().exactOptional(),
        accessCodeLifespanLogin: z.int32().exactOptional(),
        actionTokenGeneratedByAdminLifespan: z.int32().exactOptional(),
        actionTokenGeneratedByUserLifespan: z.int32().exactOptional(),
        oauth2DeviceCodeLifespan: z.int32().exactOptional(),
        oauth2DevicePollingInterval: z.int32().exactOptional(),
        enabled: z.boolean().exactOptional(),
        sslRequired: z.string().exactOptional(),
        passwordCredentialGrantAllowed: z.boolean().meta({ deprecated: true }).exactOptional(),
        registrationAllowed: z.boolean().exactOptional(),
        registrationEmailAsUsername: z.boolean().exactOptional(),
        rememberMe: z.boolean().exactOptional(),
        verifyEmail: z.boolean().exactOptional(),
        loginWithEmailAllowed: z.boolean().exactOptional(),
        duplicateEmailsAllowed: z.boolean().exactOptional(),
        resetPasswordAllowed: z.boolean().exactOptional(),
        editUsernameAllowed: z.boolean().exactOptional(),
        userCacheEnabled: z.boolean().meta({ deprecated: true }).exactOptional(),
        realmCacheEnabled: z.boolean().meta({ deprecated: true }).exactOptional(),
        bruteForceProtected: z.boolean().exactOptional(),
        permanentLockout: z.boolean().exactOptional(),
        maxTemporaryLockouts: z.int32().exactOptional(),
        bruteForceStrategy: BruteForceStrategySchema.exactOptional(),
        maxFailureWaitSeconds: z.int32().exactOptional(),
        minimumQuickLoginWaitSeconds: z.int32().exactOptional(),
        waitIncrementSeconds: z.int32().exactOptional(),
        quickLoginCheckMilliSeconds: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        maxDeltaTimeSeconds: z.int32().exactOptional(),
        failureFactor: z.int32().exactOptional(),
        maxSecondaryAuthFailures: z.int32().exactOptional(),
        privateKey: z.string().meta({ deprecated: true }).exactOptional(),
        publicKey: z.string().meta({ deprecated: true }).exactOptional(),
        certificate: z.string().meta({ deprecated: true }).exactOptional(),
        codeSecret: z.string().meta({ deprecated: true }).exactOptional(),
        roles: RolesRepresentationSchema.exactOptional(),
        groups: z.array(GroupRepresentationSchema).exactOptional(),
        defaultRoles: z.array(z.string()).meta({ deprecated: true }).exactOptional(),
        defaultRole: RoleRepresentationSchema.exactOptional(),
        adminPermissionsClient: ClientRepresentationSchema.exactOptional(),
        defaultGroups: z.array(z.string()).exactOptional(),
        requiredCredentials: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({ deprecated: true })
          .exactOptional(),
        passwordPolicy: z.string().exactOptional(),
        otpPolicyType: z.string().exactOptional(),
        otpPolicyAlgorithm: z.string().exactOptional(),
        otpPolicyInitialCounter: z.int32().exactOptional(),
        otpPolicyDigits: z.int32().exactOptional(),
        otpPolicyLookAheadWindow: z.int32().exactOptional(),
        otpPolicyPeriod: z.int32().exactOptional(),
        otpPolicyCodeReusable: z.boolean().exactOptional(),
        otpSupportedApplications: z.array(z.string()).exactOptional(),
        localizationTexts: z.record(z.string(), z.record(z.string(), z.string())).exactOptional(),
        webAuthnPolicyRpEntityName: z.string().exactOptional(),
        webAuthnPolicySignatureAlgorithms: z.array(z.string()).exactOptional(),
        webAuthnPolicyRpId: z.string().exactOptional(),
        webAuthnPolicyAttestationConveyancePreference: z.string().exactOptional(),
        webAuthnPolicyAuthenticatorAttachment: z.string().exactOptional(),
        webAuthnPolicyRequireResidentKey: z.string().exactOptional(),
        webAuthnPolicyResidentKey: z.string().exactOptional(),
        webAuthnPolicyUserVerificationRequirement: z.string().exactOptional(),
        webAuthnPolicyCreateTimeout: z.int32().exactOptional(),
        webAuthnPolicyAvoidSameAuthenticatorRegister: z.boolean().exactOptional(),
        webAuthnPolicyAcceptableAaguids: z.array(z.string()).exactOptional(),
        webAuthnPolicyExtraOrigins: z.array(z.string()).exactOptional(),
        webAuthnPolicyPasswordlessRpEntityName: z.string().exactOptional(),
        webAuthnPolicyPasswordlessSignatureAlgorithms: z.array(z.string()).exactOptional(),
        webAuthnPolicyPasswordlessRpId: z.string().exactOptional(),
        webAuthnPolicyPasswordlessAttestationConveyancePreference: z.string().exactOptional(),
        webAuthnPolicyPasswordlessAuthenticatorAttachment: z.string().exactOptional(),
        webAuthnPolicyPasswordlessRequireResidentKey: z.string().exactOptional(),
        webAuthnPolicyPasswordlessResidentKey: z.string().exactOptional(),
        webAuthnPolicyPasswordlessUserVerificationRequirement: z.string().exactOptional(),
        webAuthnPolicyPasswordlessCreateTimeout: z.int32().exactOptional(),
        webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister: z.boolean().exactOptional(),
        webAuthnPolicyPasswordlessAcceptableAaguids: z.array(z.string()).exactOptional(),
        webAuthnPolicyPasswordlessExtraOrigins: z.array(z.string()).exactOptional(),
        webAuthnPolicyPasswordlessPasskeysEnabled: z.boolean().exactOptional(),
        webAuthnPolicyPasswordlessMediation: z.string().exactOptional(),
        clientProfiles: ClientProfilesRepresentationSchema.exactOptional(),
        clientPolicies: ClientPoliciesRepresentationSchema.exactOptional(),
        users: z.array(UserRepresentationSchema).exactOptional(),
        federatedUsers: z.array(UserRepresentationSchema).exactOptional(),
        scopeMappings: z.array(ScopeMappingRepresentationSchema).exactOptional(),
        clientScopeMappings: z
          .record(z.string(), z.array(ScopeMappingRepresentationSchema))
          .exactOptional(),
        clients: z.array(ClientRepresentationSchema).exactOptional(),
        clientScopes: z.array(ClientScopeRepresentationSchema).exactOptional(),
        defaultDefaultClientScopes: z.array(z.string()).exactOptional(),
        defaultOptionalClientScopes: z.array(z.string()).exactOptional(),
        browserSecurityHeaders: z.record(z.string(), z.string()).exactOptional(),
        smtpServer: z.record(z.string(), z.string()).exactOptional(),
        userFederationProviders: z
          .array(UserFederationProviderRepresentationSchema)
          .exactOptional(),
        userFederationMappers: z.array(UserFederationMapperRepresentationSchema).exactOptional(),
        loginTheme: z.string().exactOptional(),
        accountTheme: z.string().exactOptional(),
        adminTheme: z.string().exactOptional(),
        emailTheme: z.string().exactOptional(),
        eventsEnabled: z.boolean().exactOptional(),
        eventsExpiration: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        eventsListeners: z.array(z.string()).exactOptional(),
        enabledEventTypes: z.array(z.string()).exactOptional(),
        adminEventsEnabled: z.boolean().exactOptional(),
        adminEventsDetailsEnabled: z.boolean().exactOptional(),
        identityProviders: z.array(IdentityProviderRepresentationSchema).exactOptional(),
        identityProviderMappers: z
          .array(IdentityProviderMapperRepresentationSchema)
          .exactOptional(),
        protocolMappers: z.array(ProtocolMapperRepresentationSchema).exactOptional(),
        components: MultivaluedHashMapStringComponentExportRepresentationSchema.exactOptional(),
        internationalizationEnabled: z.boolean().exactOptional(),
        supportedLocales: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        defaultLocale: z.string().exactOptional(),
        authenticationFlows: z.array(AuthenticationFlowRepresentationSchema).exactOptional(),
        authenticatorConfig: z.array(AuthenticatorConfigRepresentationSchema).exactOptional(),
        requiredActions: z.array(RequiredActionProviderRepresentationSchema).exactOptional(),
        browserFlow: z.string().exactOptional(),
        registrationFlow: z.string().exactOptional(),
        directGrantFlow: z.string().exactOptional(),
        resetCredentialsFlow: z.string().exactOptional(),
        clientAuthenticationFlow: z.string().exactOptional(),
        dockerAuthenticationFlow: z.string().exactOptional(),
        firstBrokerLoginFlow: z.string().exactOptional(),
        attributes: z.record(z.string(), z.string()).exactOptional(),
        keycloakVersion: z.string().exactOptional(),
        userManagedAccessAllowed: z.boolean().exactOptional(),
        organizationsEnabled: z.boolean().exactOptional(),
        organizations: z.array(OrganizationRepresentationSchema).exactOptional(),
        verifiableCredentialsEnabled: z.boolean().exactOptional(),
        adminPermissionsEnabled: z.boolean().exactOptional(),
        social: z.boolean().meta({ deprecated: true }).exactOptional(),
        updateProfileOnInitialSocialLogin: z.boolean().meta({ deprecated: true }).exactOptional(),
        socialProviders: z
          .record(z.string(), z.string())
          .meta({ deprecated: true })
          .exactOptional(),
        applicationScopeMappings: z
          .record(z.string(), z.array(ScopeMappingRepresentationSchema))
          .meta({ deprecated: true })
          .exactOptional(),
        applications: z
          .array(ApplicationRepresentationSchema)
          .meta({ deprecated: true })
          .exactOptional(),
        oauthClients: z
          .array(OAuthClientRepresentationSchema)
          .meta({ deprecated: true })
          .exactOptional(),
        clientTemplates: z
          .array(ClientTemplateRepresentationSchema)
          .meta({ deprecated: true })
          .exactOptional(),
        scimApiEnabled: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealm: t.procedure.input(z.object({ realm: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminRealmsRealmAdminEvents: t.procedure
    .input(
      z.object({
        realm: z.string(),
        authClient: z.string().exactOptional(),
        authIpAddress: z.string().exactOptional(),
        authRealm: z.string().exactOptional(),
        authUser: z.string().exactOptional(),
        dateFrom: z.string().exactOptional(),
        dateTo: z.string().exactOptional(),
        direction: z.string().exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
        operationTypes: z.array(z.string()).exactOptional(),
        resourcePath: z.string().exactOptional(),
        resourceTypes: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(AdminEventRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAdminEvents: t.procedure
    .input(z.object({ realm: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAttackDetectionBruteForceUsers: t.procedure
    .input(z.object({ realm: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAttackDetectionBruteForceUsersUserId: t.procedure
    .input(z.object({ realm: z.string(), userId: z.string() }))
    .output(z.record(z.string(), z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAttackDetectionBruteForceUsersUserId: t.procedure
    .input(z.object({ realm: z.string(), userId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationAuthenticatorProviders: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(z.record(z.string(), z.any())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationClientAuthenticatorProviders: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(z.record(z.string(), z.any())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationConfig: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        config: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationConfigDescriptionProviderId: t.procedure
    .input(z.object({ realm: z.string(), providerId: z.string() }))
    .output(AuthenticatorConfigInfoRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationConfigId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(AuthenticatorConfigRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmAuthenticationConfigId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        alias: z.string().exactOptional(),
        config: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAuthenticationConfigId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationExecutions: t.procedure
    .input(
      z.object({
        realm: z.string(),
        authenticatorConfig: z.string().exactOptional(),
        authenticator: z.string().exactOptional(),
        authenticatorFlow: z.boolean().exactOptional(),
        requirement: z.string().exactOptional(),
        priority: z.int32().exactOptional(),
        autheticatorFlow: z.boolean().meta({ deprecated: true }).exactOptional(),
        id: z.string().exactOptional(),
        flowId: z.string().exactOptional(),
        parentFlow: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationExecutionsExecutionId: t.procedure
    .input(z.object({ realm: z.string(), executionId: z.string() }))
    .output(AuthenticationExecutionRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAuthenticationExecutionsExecutionId: t.procedure
    .input(z.object({ realm: z.string(), executionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationExecutionsExecutionIdConfig: t.procedure
    .input(
      z.object({
        realm: z.string(),
        executionId: z.string(),
        id: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        config: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationExecutionsExecutionIdConfigId: t.procedure
    .input(z.object({ realm: z.string(), executionId: z.string(), id: z.string() }))
    .output(AuthenticatorConfigRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationExecutionsExecutionIdLowerPriority: t.procedure
    .input(z.object({ realm: z.string(), executionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationExecutionsExecutionIdRaisePriority: t.procedure
    .input(z.object({ realm: z.string(), executionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationFlows: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(AuthenticationFlowRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationFlows: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        description: z.string().exactOptional(),
        providerId: z.string().exactOptional(),
        topLevel: z.boolean().exactOptional(),
        builtIn: z.boolean().exactOptional(),
        authenticationExecutions: z
          .array(AuthenticationExecutionExportRepresentationSchema)
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationFlowsFlowAliasCopy: t.procedure
    .input(
      z.object({
        realm: z.string(),
        flowAlias: z.string(),
        body: z.record(z.string(), z.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationFlowsFlowAliasExecutions: t.procedure
    .input(z.object({ realm: z.string(), flowAlias: z.string() }))
    .output(z.array(AuthenticationExecutionInfoRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmAuthenticationFlowsFlowAliasExecutions: t.procedure
    .input(
      z.object({
        realm: z.string(),
        flowAlias: z.string(),
        id: z.string().exactOptional(),
        requirement: z.string().exactOptional(),
        displayName: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        description: z.string().exactOptional(),
        requirementChoices: z.array(z.string()).exactOptional(),
        configurable: z.boolean().exactOptional(),
        authenticationFlow: z.boolean().exactOptional(),
        providerId: z.string().exactOptional(),
        authenticationConfig: z.string().exactOptional(),
        flowId: z.string().exactOptional(),
        level: z.int32().exactOptional(),
        index: z.int32().exactOptional(),
        priority: z.int32().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsExecution: t.procedure
    .input(
      z.object({ realm: z.string(), flowAlias: z.string(), body: z.record(z.string(), z.any()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsFlow: t.procedure
    .input(
      z.object({ realm: z.string(), flowAlias: z.string(), body: z.record(z.string(), z.any()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationFlowsId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(AuthenticationFlowRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmAuthenticationFlowsId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        alias: z.string().exactOptional(),
        description: z.string().exactOptional(),
        providerId: z.string().exactOptional(),
        topLevel: z.boolean().exactOptional(),
        builtIn: z.boolean().exactOptional(),
        authenticationExecutions: z
          .array(AuthenticationExecutionExportRepresentationSchema)
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAuthenticationFlowsId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationFormActionProviders: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(z.record(z.string(), z.any())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationFormProviders: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(z.record(z.string(), z.any())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationPerClientConfigDescription: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.record(z.string(), z.array(ConfigPropertyRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationRegisterRequiredAction: t.procedure
    .input(z.object({ realm: z.string(), body: z.record(z.string(), z.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationRequiredActions: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(RequiredActionProviderRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationRequiredActionsAlias: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string() }))
    .output(RequiredActionProviderRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmAuthenticationRequiredActionsAlias: t.procedure
    .input(
      z.object({
        realm: z.string(),
        alias: z.string(),
        name: z.string().exactOptional(),
        providerId: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        defaultAction: z.boolean().exactOptional(),
        priority: z.int32().exactOptional(),
        config: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAuthenticationRequiredActionsAlias: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationRequiredActionsAliasConfig: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string() }))
    .output(RequiredActionConfigRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmAuthenticationRequiredActionsAliasConfig: t.procedure
    .input(
      z.object({
        realm: z.string(),
        alias: z.string(),
        config: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAuthenticationRequiredActionsAliasConfig: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationRequiredActionsAliasConfigDescription: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string() }))
    .output(RequiredActionConfigInfoRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationRequiredActionsAliasLowerPriority: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationRequiredActionsAliasRaisePriority: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationUnregisteredRequiredActions: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(z.record(z.string(), z.string())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientDescriptionConverter: t.procedure
    .input(z.object({ realm: z.string(), body: z.string() }))
    .output(ClientRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientPoliciesPolicies: t.procedure
    .input(z.object({ realm: z.string(), 'include-global-policies': z.boolean().exactOptional() }))
    .output(ClientPoliciesRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientPoliciesPolicies: t.procedure
    .input(
      z.object({
        realm: z.string(),
        policies: z.array(ClientPolicyRepresentationSchema).exactOptional(),
        globalPolicies: z.array(ClientPolicyRepresentationSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientPoliciesProfiles: t.procedure
    .input(z.object({ realm: z.string(), 'include-global-profiles': z.boolean().exactOptional() }))
    .output(ClientProfilesRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientPoliciesProfiles: t.procedure
    .input(
      z.object({
        realm: z.string(),
        profiles: z.array(ClientProfileRepresentationSchema).exactOptional(),
        globalProfiles: z.array(ClientProfileRepresentationSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientRegistrationPolicyProviders: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(ComponentTypeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopes: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientScopes: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        attributes: z.record(z.string(), z.string()).exactOptional(),
        protocolMappers: z.array(ProtocolMapperRepresentationSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeId: t.procedure
    .input(z.object({ realm: z.string(), 'client-scope-id': z.string() }))
    .output(ClientScopeRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientScopesClientScopeId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-scope-id': z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        attributes: z.record(z.string(), z.string()).exactOptional(),
        protocolMappers: z.array(ProtocolMapperRepresentationSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientScopesClientScopeId: t.procedure
    .input(z.object({ realm: z.string(), 'client-scope-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersAddModels: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-scope-id': z.string(),
        body: z.array(ProtocolMapperRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModels: t.procedure
    .input(z.object({ realm: z.string(), 'client-scope-id': z.string() }))
    .output(z.array(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModels: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-scope-id': z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        protocolMapper: z.string().exactOptional(),
        consentRequired: z.boolean().meta({ deprecated: true }).exactOptional(),
        consentText: z.string().meta({ deprecated: true }).exactOptional(),
        config: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsId: t.procedure
    .input(z.object({ realm: z.string(), 'client-scope-id': z.string(), id: z.string() }))
    .output(ProtocolMapperRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-scope-id': z.string(),
        id: z.string(),
        name: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        protocolMapper: z.string().exactOptional(),
        consentRequired: z.boolean().meta({ deprecated: true }).exactOptional(),
        consentText: z.string().meta({ deprecated: true }).exactOptional(),
        config: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsId: t.procedure
    .input(z.object({ realm: z.string(), 'client-scope-id': z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersProtocolProtocol: t.procedure
    .input(z.object({ realm: z.string(), 'client-scope-id': z.string(), protocol: z.string() }))
    .output(z.array(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappings: t.procedure
    .input(z.object({ realm: z.string(), 'client-scope-id': z.string() }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClient: t.procedure
    .input(z.object({ realm: z.string(), 'client-scope-id': z.string(), client: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClient: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-scope-id': z.string(),
        client: z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClient: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-scope-id': z.string(),
        client: z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientAvailable: t.procedure
    .input(z.object({ realm: z.string(), 'client-scope-id': z.string(), client: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientComposite: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-scope-id': z.string(),
        client: z.string(),
        briefRepresentation: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealm: t.procedure
    .input(z.object({ realm: z.string(), 'client-scope-id': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealm: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-scope-id': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealm: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-scope-id': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmAvailable: t.procedure
    .input(z.object({ realm: z.string(), 'client-scope-id': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmComposite: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-scope-id': z.string(),
        briefRepresentation: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientSessionStats: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(z.record(z.string(), z.string())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplates: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientTemplates: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        attributes: z.record(z.string(), z.string()).exactOptional(),
        protocolMappers: z.array(ProtocolMapperRepresentationSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeId: t.procedure
    .input(z.object({ realm: z.string(), 'client-scope-id': z.string() }))
    .output(ClientScopeRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientTemplatesClientScopeId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-scope-id': z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        attributes: z.record(z.string(), z.string()).exactOptional(),
        protocolMappers: z.array(ProtocolMapperRepresentationSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientTemplatesClientScopeId: t.procedure
    .input(z.object({ realm: z.string(), 'client-scope-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersAddModels: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-scope-id': z.string(),
        body: z.array(ProtocolMapperRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModels: t.procedure
    .input(z.object({ realm: z.string(), 'client-scope-id': z.string() }))
    .output(z.array(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModels: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-scope-id': z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        protocolMapper: z.string().exactOptional(),
        consentRequired: z.boolean().meta({ deprecated: true }).exactOptional(),
        consentText: z.string().meta({ deprecated: true }).exactOptional(),
        config: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsId: t.procedure
    .input(z.object({ realm: z.string(), 'client-scope-id': z.string(), id: z.string() }))
    .output(ProtocolMapperRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-scope-id': z.string(),
        id: z.string(),
        name: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        protocolMapper: z.string().exactOptional(),
        consentRequired: z.boolean().meta({ deprecated: true }).exactOptional(),
        consentText: z.string().meta({ deprecated: true }).exactOptional(),
        config: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsId: t.procedure
    .input(z.object({ realm: z.string(), 'client-scope-id': z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersProtocolProtocol: t.procedure
    .input(z.object({ realm: z.string(), 'client-scope-id': z.string(), protocol: z.string() }))
    .output(z.array(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappings: t.procedure
    .input(z.object({ realm: z.string(), 'client-scope-id': z.string() }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClient: t.procedure
    .input(z.object({ realm: z.string(), 'client-scope-id': z.string(), client: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClient: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-scope-id': z.string(),
        client: z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClient: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-scope-id': z.string(),
        client: z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientAvailable: t.procedure
    .input(z.object({ realm: z.string(), 'client-scope-id': z.string(), client: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientComposite: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-scope-id': z.string(),
        client: z.string(),
        briefRepresentation: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealm: t.procedure
    .input(z.object({ realm: z.string(), 'client-scope-id': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealm: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-scope-id': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealm: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-scope-id': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmAvailable: t.procedure
    .input(z.object({ realm: z.string(), 'client-scope-id': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmComposite: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-scope-id': z.string(),
        briefRepresentation: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTypes: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(ClientTypesRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientTypes: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-types': z.array(ClientTypeRepresentationSchema).exactOptional(),
        'global-client-types': z.array(ClientTypeRepresentationSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClients: t.procedure
    .input(
      z.object({
        realm: z.string(),
        clientId: z.string().exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
        q: z.string().exactOptional(),
        search: z.boolean().default(false).exactOptional(),
        viewableOnly: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(ClientRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClients: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string().exactOptional(),
        clientId: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        type: z.string().exactOptional(),
        rootUrl: z.string().exactOptional(),
        adminUrl: z.string().exactOptional(),
        baseUrl: z.string().exactOptional(),
        surrogateAuthRequired: z.boolean().exactOptional(),
        enabled: z.boolean().exactOptional(),
        alwaysDisplayInConsole: z.boolean().exactOptional(),
        clientAuthenticatorType: z.string().exactOptional(),
        secret: z.string().exactOptional(),
        registrationAccessToken: z.string().exactOptional(),
        defaultRoles: z.array(z.string()).meta({ deprecated: true }).exactOptional(),
        redirectUris: z.array(z.string()).exactOptional(),
        webOrigins: z.array(z.string()).exactOptional(),
        notBefore: z.int32().exactOptional(),
        bearerOnly: z.boolean().exactOptional(),
        consentRequired: z.boolean().exactOptional(),
        standardFlowEnabled: z.boolean().exactOptional(),
        implicitFlowEnabled: z.boolean().exactOptional(),
        directAccessGrantsEnabled: z.boolean().exactOptional(),
        serviceAccountsEnabled: z.boolean().exactOptional(),
        authorizationServicesEnabled: z.boolean().exactOptional(),
        directGrantsOnly: z.boolean().meta({ deprecated: true }).exactOptional(),
        publicClient: z.boolean().exactOptional(),
        frontchannelLogout: z.boolean().exactOptional(),
        protocol: z.string().exactOptional(),
        attributes: z.record(z.string(), z.string()).exactOptional(),
        authenticationFlowBindingOverrides: z.record(z.string(), z.string()).exactOptional(),
        fullScopeAllowed: z.boolean().exactOptional(),
        nodeReRegistrationTimeout: z.int32().exactOptional(),
        registeredNodes: z.record(z.string(), z.int32()).exactOptional(),
        protocolMappers: z.array(ProtocolMapperRepresentationSchema).exactOptional(),
        clientTemplate: z.string().meta({ deprecated: true }).exactOptional(),
        useTemplateConfig: z.boolean().meta({ deprecated: true }).exactOptional(),
        useTemplateScope: z.boolean().meta({ deprecated: true }).exactOptional(),
        useTemplateMappers: z.boolean().meta({ deprecated: true }).exactOptional(),
        defaultClientScopes: z.array(z.string()).exactOptional(),
        optionalClientScopes: z.array(z.string()).exactOptional(),
        authorizationSettings: ResourceServerRepresentationSchema.exactOptional(),
        access: z.record(z.string(), z.boolean()).exactOptional(),
        origin: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsInitialAccess: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(ClientInitialAccessPresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsInitialAccess: t.procedure
    .input(
      z.object({
        realm: z.string(),
        expiration: z.int32().exactOptional(),
        count: z.int32().exactOptional(),
        webOrigins: z.array(z.string()).exactOptional(),
      }),
    )
    .output(ClientInitialAccessCreatePresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsInitialAccessId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuid: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string() }))
    .output(ClientRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuid: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        id: z.string().exactOptional(),
        clientId: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        type: z.string().exactOptional(),
        rootUrl: z.string().exactOptional(),
        adminUrl: z.string().exactOptional(),
        baseUrl: z.string().exactOptional(),
        surrogateAuthRequired: z.boolean().exactOptional(),
        enabled: z.boolean().exactOptional(),
        alwaysDisplayInConsole: z.boolean().exactOptional(),
        clientAuthenticatorType: z.string().exactOptional(),
        secret: z.string().exactOptional(),
        registrationAccessToken: z.string().exactOptional(),
        defaultRoles: z.array(z.string()).meta({ deprecated: true }).exactOptional(),
        redirectUris: z.array(z.string()).exactOptional(),
        webOrigins: z.array(z.string()).exactOptional(),
        notBefore: z.int32().exactOptional(),
        bearerOnly: z.boolean().exactOptional(),
        consentRequired: z.boolean().exactOptional(),
        standardFlowEnabled: z.boolean().exactOptional(),
        implicitFlowEnabled: z.boolean().exactOptional(),
        directAccessGrantsEnabled: z.boolean().exactOptional(),
        serviceAccountsEnabled: z.boolean().exactOptional(),
        authorizationServicesEnabled: z.boolean().exactOptional(),
        directGrantsOnly: z.boolean().meta({ deprecated: true }).exactOptional(),
        publicClient: z.boolean().exactOptional(),
        frontchannelLogout: z.boolean().exactOptional(),
        protocol: z.string().exactOptional(),
        attributes: z.record(z.string(), z.string()).exactOptional(),
        authenticationFlowBindingOverrides: z.record(z.string(), z.string()).exactOptional(),
        fullScopeAllowed: z.boolean().exactOptional(),
        nodeReRegistrationTimeout: z.int32().exactOptional(),
        registeredNodes: z.record(z.string(), z.int32()).exactOptional(),
        protocolMappers: z.array(ProtocolMapperRepresentationSchema).exactOptional(),
        clientTemplate: z.string().meta({ deprecated: true }).exactOptional(),
        useTemplateConfig: z.boolean().meta({ deprecated: true }).exactOptional(),
        useTemplateScope: z.boolean().meta({ deprecated: true }).exactOptional(),
        useTemplateMappers: z.boolean().meta({ deprecated: true }).exactOptional(),
        defaultClientScopes: z.array(z.string()).exactOptional(),
        optionalClientScopes: z.array(z.string()).exactOptional(),
        authorizationSettings: ResourceServerRepresentationSchema.exactOptional(),
        access: z.record(z.string(), z.boolean()).exactOptional(),
        origin: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuid: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServer: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string() }))
    .output(ResourceServerRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidAuthzResourceServer: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        id: z.string().exactOptional(),
        clientId: z.string().exactOptional(),
        name: z.string().exactOptional(),
        allowRemoteResourceManagement: z.boolean().exactOptional(),
        policyEnforcementMode: PolicyEnforcementModeSchema.exactOptional(),
        resources: z.array(ResourceRepresentationSchema).exactOptional(),
        policies: z.array(PolicyRepresentationSchema).exactOptional(),
        scopes: z.array(ScopeRepresentationSchema).exactOptional(),
        decisionStrategy: DecisionStrategySchema.exactOptional(),
        authorizationSchema: AuthorizationSchemaSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerImport: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        id: z.string().exactOptional(),
        clientId: z.string().exactOptional(),
        name: z.string().exactOptional(),
        allowRemoteResourceManagement: z.boolean().exactOptional(),
        policyEnforcementMode: PolicyEnforcementModeSchema.exactOptional(),
        resources: z.array(ResourceRepresentationSchema).exactOptional(),
        policies: z.array(PolicyRepresentationSchema).exactOptional(),
        scopes: z.array(ScopeRepresentationSchema).exactOptional(),
        decisionStrategy: DecisionStrategySchema.exactOptional(),
        authorizationSchema: AuthorizationSchemaSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermission: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        fields: z.string().exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().default(100).exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        permission: z.boolean().exactOptional(),
        policyId: z.string().exactOptional(),
        resource: z.string().exactOptional(),
        resourceType: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(z.array(AbstractPolicyRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermission: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), body: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionEvaluate: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        context: z.record(z.string(), z.record(z.string(), z.string())).exactOptional(),
        resources: z.array(ResourceRepresentationSchema).exactOptional(),
        resourceType: z.string().exactOptional(),
        clientId: z.string().exactOptional(),
        userId: z.string().exactOptional(),
        roleIds: z.array(z.string()).exactOptional(),
        entitlements: z.boolean().exactOptional(),
      }),
    )
    .output(PolicyEvaluationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionProviders: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string() }))
    .output(z.array(PolicyProviderRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionSearch: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        fields: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(AbstractPolicyRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicy: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        fields: z.string().exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().default(100).exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        permission: z.boolean().exactOptional(),
        policyId: z.string().exactOptional(),
        resource: z.string().exactOptional(),
        resourceType: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(z.array(AbstractPolicyRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicy: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), body: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyEvaluate: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        context: z.record(z.string(), z.record(z.string(), z.string())).exactOptional(),
        resources: z.array(ResourceRepresentationSchema).exactOptional(),
        resourceType: z.string().exactOptional(),
        clientId: z.string().exactOptional(),
        userId: z.string().exactOptional(),
        roleIds: z.array(z.string()).exactOptional(),
        entitlements: z.boolean().exactOptional(),
      }),
    )
    .output(PolicyEvaluationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyProviders: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string() }))
    .output(z.array(PolicyProviderRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicySearch: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        fields: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(AbstractPolicyRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResource: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        _id: z.string().exactOptional(),
        deep: z.boolean().exactOptional(),
        exactName: z.boolean().exactOptional(),
        first: z.int32().exactOptional(),
        matchingUri: z.boolean().exactOptional(),
        max: z.int32().default(100).exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        type: z.string().exactOptional(),
        uri: z.string().exactOptional(),
      }),
    )
    .output(z.array(ResourceRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerResource: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        _id: z.string().exactOptional(),
        deep: z.boolean().exactOptional(),
        exactName: z.boolean().exactOptional(),
        first: z.int32().exactOptional(),
        matchingUri: z.boolean().exactOptional(),
        max: z.int32().default(100).exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        type: z.string().exactOptional(),
        uri: z.string().exactOptional(),
        uris: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        scopes: z
          .array(ScopeRepresentationSchema)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        icon_uri: z.string().exactOptional(),
        ownerManagedAccess: z.boolean().exactOptional(),
        displayName: z.string().exactOptional(),
        attributes: z.record(z.string(), z.array(z.string())).exactOptional(),
        scopesUma: z
          .array(ScopeRepresentationSchema)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(ResourceRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceSearch: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        _id: z.string().exactOptional(),
        deep: z.boolean().exactOptional(),
        exactName: z.boolean().exactOptional(),
        first: z.int32().exactOptional(),
        matchingUri: z.boolean().exactOptional(),
        max: z.int32().default(100).exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        type: z.string().exactOptional(),
        uri: z.string().exactOptional(),
      }),
    )
    .output(ResourceRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        _id: z.string().exactOptional(),
        deep: z.boolean().exactOptional(),
        exactName: z.boolean().exactOptional(),
        first: z.int32().exactOptional(),
        matchingUri: z.boolean().exactOptional(),
        max: z.int32().default(100).exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        type: z.string().exactOptional(),
        uri: z.string().exactOptional(),
        'resource-id': z.string(),
      }),
    )
    .output(ResourceRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        _id: z.string().exactOptional(),
        deep: z.boolean().exactOptional(),
        exactName: z.boolean().exactOptional(),
        first: z.int32().exactOptional(),
        matchingUri: z.boolean().exactOptional(),
        max: z.int32().default(100).exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        type: z.string().exactOptional(),
        uri: z.string().exactOptional(),
        'resource-id': z.string(),
        uris: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        scopes: z
          .array(ScopeRepresentationSchema)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        icon_uri: z.string().exactOptional(),
        ownerManagedAccess: z.boolean().exactOptional(),
        displayName: z.string().exactOptional(),
        attributes: z.record(z.string(), z.array(z.string())).exactOptional(),
        scopesUma: z
          .array(ScopeRepresentationSchema)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        _id: z.string().exactOptional(),
        deep: z.boolean().exactOptional(),
        exactName: z.boolean().exactOptional(),
        first: z.int32().exactOptional(),
        matchingUri: z.boolean().exactOptional(),
        max: z.int32().default(100).exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        type: z.string().exactOptional(),
        uri: z.string().exactOptional(),
        'resource-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdAttributes: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        _id: z.string().exactOptional(),
        deep: z.boolean().exactOptional(),
        exactName: z.boolean().exactOptional(),
        first: z.int32().exactOptional(),
        matchingUri: z.boolean().exactOptional(),
        max: z.int32().default(100).exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        type: z.string().exactOptional(),
        uri: z.string().exactOptional(),
        'resource-id': z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdPermissions: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        _id: z.string().exactOptional(),
        deep: z.boolean().exactOptional(),
        exactName: z.boolean().exactOptional(),
        first: z.int32().exactOptional(),
        matchingUri: z.boolean().exactOptional(),
        max: z.int32().default(100).exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        type: z.string().exactOptional(),
        uri: z.string().exactOptional(),
        'resource-id': z.string(),
      }),
    )
    .output(z.array(PolicyRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdScopes: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        _id: z.string().exactOptional(),
        deep: z.boolean().exactOptional(),
        exactName: z.boolean().exactOptional(),
        first: z.int32().exactOptional(),
        matchingUri: z.boolean().exactOptional(),
        max: z.int32().default(100).exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        type: z.string().exactOptional(),
        uri: z.string().exactOptional(),
        'resource-id': z.string(),
      }),
    )
    .output(z.array(ScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScope: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
        name: z.string().exactOptional(),
        scopeId: z.string().exactOptional(),
      }),
    )
    .output(z.array(ScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerScope: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        iconUri: z.string().exactOptional(),
        policies: z.array(PolicyRepresentationSchema).exactOptional(),
        resources: z.array(ResourceRepresentationSchema).exactOptional(),
        displayName: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeSearch: t.procedure
    .input(
      z.object({ realm: z.string(), 'client-uuid': z.string(), name: z.string().exactOptional() }),
    )
    .output(z.array(ScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeId: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), 'scope-id': z.string() }))
    .output(ScopeRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        'scope-id': z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        iconUri: z.string().exactOptional(),
        policies: z.array(PolicyRepresentationSchema).exactOptional(),
        resources: z.array(ResourceRepresentationSchema).exactOptional(),
        displayName: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeId: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), 'scope-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdPermissions: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), 'scope-id': z.string() }))
    .output(z.array(PolicyRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdResources: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), 'scope-id': z.string() }))
    .output(z.array(ResourceRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerSettings: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string() }))
    .output(ResourceServerRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidCertificatesAttr: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), attr: z.string() }))
    .output(CertificateRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrDownload: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        attr: z.string(),
        realmCertificate: z.boolean().exactOptional(),
        storePassword: z.string().exactOptional(),
        keyPassword: z.string().exactOptional(),
        keyAlias: z.string().exactOptional(),
        realmAlias: z.string().exactOptional(),
        format: z.string().exactOptional(),
        keySize: z.int32().exactOptional(),
        validity: z.int32().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerate: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), attr: z.string() }))
    .output(CertificateRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerateAndDownload: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        attr: z.string(),
        realmCertificate: z.boolean().exactOptional(),
        storePassword: z.string().exactOptional(),
        keyPassword: z.string().exactOptional(),
        keyAlias: z.string().exactOptional(),
        realmAlias: z.string().exactOptional(),
        format: z.string().exactOptional(),
        keySize: z.int32().exactOptional(),
        validity: z.int32().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrUpload: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), attr: z.string() }))
    .output(CertificateRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrUploadCertificate: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), attr: z.string() }))
    .output(CertificateRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidClientSecret: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string() }))
    .output(CredentialRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidClientSecret: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string() }))
    .output(CredentialRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidClientSecretRotated: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string() }))
    .output(CredentialRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidClientSecretRotated: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidDefaultClientScopes: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string() }))
    .output(z.array(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeId: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), clientScopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeId: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), clientScopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleAccessToken: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        audience: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        userId: z.string().exactOptional(),
      }),
    )
    .output(AccessTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleIdToken: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        audience: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        userId: z.string().exactOptional(),
      }),
    )
    .output(IDTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleSamlResponse: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        audience: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        userId: z.string().exactOptional(),
      }),
    )
    .output(SamlExampleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleUserinfo: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        scope: z.string().exactOptional(),
        userId: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesProtocolMappers: t.procedure
    .input(
      z.object({ realm: z.string(), 'client-uuid': z.string(), scope: z.string().exactOptional() }),
    )
    .output(z.array(ProtocolMapperEvaluationRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdGranted: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        roleContainerId: z.string(),
        scope: z.string().exactOptional(),
      }),
    )
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdNotGranted:
    t.procedure
      .input(
        z.object({
          realm: z.string(),
          'client-uuid': z.string(),
          roleContainerId: z.string(),
          scope: z.string().exactOptional(),
        }),
      )
      .output(z.array(RoleRepresentationSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAdminRealmsRealmClientsClientUuidInstallationProvidersProviderId: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), providerId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidManagementPermissions: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidManagementPermissions: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        enabled: z.boolean().exactOptional(),
        resource: z.string().exactOptional(),
        scopePermissions: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidNodes: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        body: z.record(z.string(), z.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidNodesNode: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), node: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidOfflineSessionCount: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string() }))
    .output(
      z.record(
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidOfflineSessions: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        first: z.int32().exactOptional(),
        max: z.int32().default(100).exactOptional(),
      }),
    )
    .output(z.array(UserSessionRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidOptionalClientScopes: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string() }))
    .output(z.array(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeId: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), clientScopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeId: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), clientScopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidProtocolMappersAddModels: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        body: z.array(ProtocolMapperRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidProtocolMappersModels: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string() }))
    .output(z.array(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidProtocolMappersModels: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        protocolMapper: z.string().exactOptional(),
        consentRequired: z.boolean().meta({ deprecated: true }).exactOptional(),
        consentText: z.string().meta({ deprecated: true }).exactOptional(),
        config: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidProtocolMappersModelsId: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), id: z.string() }))
    .output(ProtocolMapperRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidProtocolMappersModelsId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        id: z.string(),
        name: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        protocolMapper: z.string().exactOptional(),
        consentRequired: z.boolean().meta({ deprecated: true }).exactOptional(),
        consentText: z.string().meta({ deprecated: true }).exactOptional(),
        config: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidProtocolMappersModelsId: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidProtocolMappersProtocolProtocol: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), protocol: z.string() }))
    .output(z.array(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidPushRevocation: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string() }))
    .output(GlobalRequestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidRegistrationAccessToken: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string() }))
    .output(ClientRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRoles: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        briefRepresentation: z.boolean().default(true).exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    )
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidRoles: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        scopeParamRequired: z.boolean().meta({ deprecated: true }).exactOptional(),
        composite: z.boolean().exactOptional(),
        composites: CompositesSchema.exactOptional(),
        clientRole: z.boolean().exactOptional(),
        containerId: z.string().exactOptional(),
        attributes: z.record(z.string(), z.array(z.string())).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleName: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }))
    .output(RoleRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidRolesRoleName: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        'role-name': z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        scopeParamRequired: z.boolean().meta({ deprecated: true }).exactOptional(),
        composite: z.boolean().exactOptional(),
        composites: CompositesSchema.exactOptional(),
        clientRole: z.boolean().exactOptional(),
        containerId: z.string().exactOptional(),
        attributes: z.record(z.string(), z.array(z.string())).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidRolesRoleName: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameComposites: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidRolesRoleNameComposites: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        'role-name': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidRolesRoleNameComposites: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        'role-name': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesClientsTargetClientUuid: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        'role-name': z.string(),
        targetClientUuid: z.string(),
      }),
    )
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesRealm: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameGroups: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        'role-name': z.string(),
        briefRepresentation: z.boolean().default(true).exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().default(100).exactOptional(),
      }),
    )
    .output(z.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissions: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), 'role-name': z.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissions: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        'role-name': z.string(),
        enabled: z.boolean().exactOptional(),
        resource: z.string().exactOptional(),
        scopePermissions: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameUsers: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        'role-name': z.string(),
        briefRepresentation: z.boolean().exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().default(100).exactOptional(),
      }),
    )
    .output(z.array(UserRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappings: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string() }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClient: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), client: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidScopeMappingsClientsClient: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        client: z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidScopeMappingsClientsClient: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        client: z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientAvailable: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string(), client: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientComposite: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        client: z.string(),
        briefRepresentation: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappingsRealm: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidScopeMappingsRealm: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidScopeMappingsRealm: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappingsRealmAvailable: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappingsRealmComposite: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        briefRepresentation: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidServiceAccountUser: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string() }))
    .output(UserRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidSessionCount: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string() }))
    .output(
      z.record(
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidTestNodesAvailable: t.procedure
    .input(z.object({ realm: z.string(), 'client-uuid': z.string() }))
    .output(GlobalRequestResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidUserSessions: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'client-uuid': z.string(),
        first: z.int32().exactOptional(),
        max: z.int32().default(100).exactOptional(),
      }),
    )
    .output(z.array(UserSessionRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmComponents: t.procedure
    .input(
      z.object({
        realm: z.string(),
        name: z.string().exactOptional(),
        parent: z.string().exactOptional(),
        providerId: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(z.array(ComponentRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmComponents: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        providerId: z.string().exactOptional(),
        providerType: z.string().exactOptional(),
        parentId: z.string().exactOptional(),
        subType: z.string().exactOptional(),
        config: MultivaluedHashMapStringStringSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmComponentsId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(ComponentRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmComponentsId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        name: z.string().exactOptional(),
        providerId: z.string().exactOptional(),
        providerType: z.string().exactOptional(),
        parentId: z.string().exactOptional(),
        subType: z.string().exactOptional(),
        config: MultivaluedHashMapStringStringSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmComponentsId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmComponentsIdSubComponentTypes: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), type: z.string().exactOptional() }))
    .output(z.array(ComponentTypeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmCredentialRegistrators: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmDefaultDefaultClientScopes: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmDefaultDefaultClientScopesClientScopeId: t.procedure
    .input(z.object({ realm: z.string(), clientScopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmDefaultDefaultClientScopesClientScopeId: t.procedure
    .input(z.object({ realm: z.string(), clientScopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmDefaultGroups: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmDefaultGroupsGroupId: t.procedure
    .input(z.object({ realm: z.string(), groupId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmDefaultGroupsGroupId: t.procedure
    .input(z.object({ realm: z.string(), groupId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmDefaultOptionalClientScopes: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmDefaultOptionalClientScopesClientScopeId: t.procedure
    .input(z.object({ realm: z.string(), clientScopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmDefaultOptionalClientScopesClientScopeId: t.procedure
    .input(z.object({ realm: z.string(), clientScopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmEvents: t.procedure
    .input(
      z.object({
        realm: z.string(),
        client: z.string().exactOptional(),
        dateFrom: z.string().exactOptional(),
        dateTo: z.string().exactOptional(),
        direction: z.string().exactOptional(),
        first: z.int32().exactOptional(),
        ipAddress: z.string().exactOptional(),
        max: z.int32().default(100).exactOptional(),
        type: z.array(z.string()).exactOptional(),
        user: z.string().exactOptional(),
      }),
    )
    .output(z.array(EventRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmEvents: t.procedure.input(z.object({ realm: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminRealmsRealmEventsConfig: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(RealmEventsConfigRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmEventsConfig: t.procedure
    .input(
      z.object({
        realm: z.string(),
        eventsEnabled: z.boolean().exactOptional(),
        eventsExpiration: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        eventsListeners: z.array(z.string()).exactOptional(),
        enabledEventTypes: z.array(z.string()).exactOptional(),
        adminEventsEnabled: z.boolean().exactOptional(),
        adminEventsDetailsEnabled: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupByPathPath: t.procedure
    .input(z.object({ realm: z.string(), path: z.string().regex(/.*/) }))
    .output(GroupRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroups: t.procedure
    .input(
      z.object({
        realm: z.string(),
        briefRepresentation: z.boolean().default(true).exactOptional(),
        exact: z.boolean().default(false).exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
        populateHierarchy: z.boolean().default(true).exactOptional(),
        q: z.string().exactOptional(),
        search: z.string().exactOptional(),
        subGroupsCount: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmGroups: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        path: z.string().exactOptional(),
        parentId: z.string().exactOptional(),
        subGroupCount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        subGroups: z.array(GroupRepresentationSchema).exactOptional(),
        attributes: z.record(z.string(), z.array(z.string())).exactOptional(),
        realmRoles: z.array(z.string()).exactOptional(),
        clientRoles: z.record(z.string(), z.array(z.string())).exactOptional(),
        access: z.record(z.string(), z.boolean()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsCount: t.procedure
    .input(
      z.object({
        realm: z.string(),
        search: z.string().exactOptional(),
        top: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.record(
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupId: t.procedure
    .input(z.object({ realm: z.string(), 'group-id': z.string() }))
    .output(GroupRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmGroupsGroupId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'group-id': z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        path: z.string().exactOptional(),
        parentId: z.string().exactOptional(),
        subGroupCount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        subGroups: z.array(GroupRepresentationSchema).exactOptional(),
        attributes: z.record(z.string(), z.array(z.string())).exactOptional(),
        realmRoles: z.array(z.string()).exactOptional(),
        clientRoles: z.record(z.string(), z.array(z.string())).exactOptional(),
        access: z.record(z.string(), z.boolean()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmGroupsGroupId: t.procedure
    .input(z.object({ realm: z.string(), 'group-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdChildren: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'group-id': z.string(),
        briefRepresentation: z.boolean().default(false).exactOptional(),
        exact: z.boolean().exactOptional(),
        first: z.int32().default(0).exactOptional(),
        max: z.int32().default(10).exactOptional(),
        search: z.string().exactOptional(),
        subGroupsCount: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmGroupsGroupIdChildren: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'group-id': z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        path: z.string().exactOptional(),
        parentId: z.string().exactOptional(),
        subGroupCount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        subGroups: z.array(GroupRepresentationSchema).exactOptional(),
        attributes: z.record(z.string(), z.array(z.string())).exactOptional(),
        realmRoles: z.array(z.string()).exactOptional(),
        clientRoles: z.record(z.string(), z.array(z.string())).exactOptional(),
        access: z.record(z.string(), z.boolean()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdManagementPermissions: t.procedure
    .input(z.object({ realm: z.string(), 'group-id': z.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmGroupsGroupIdManagementPermissions: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'group-id': z.string(),
        enabled: z.boolean().exactOptional(),
        resource: z.string().exactOptional(),
        scopePermissions: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdMembers: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'group-id': z.string(),
        briefRepresentation: z.boolean().exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
      }),
    )
    .output(z.array(UserRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappings: t.procedure
    .input(z.object({ realm: z.string(), 'group-id': z.string() }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientId: t.procedure
    .input(z.object({ realm: z.string(), 'group-id': z.string(), 'client-id': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'group-id': z.string(),
        'client-id': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'group-id': z.string(),
        'client-id': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdAvailable: t.procedure
    .input(z.object({ realm: z.string(), 'group-id': z.string(), 'client-id': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdComposite: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'group-id': z.string(),
        'client-id': z.string(),
        briefRepresentation: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsRealm: t.procedure
    .input(z.object({ realm: z.string(), 'group-id': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmGroupsGroupIdRoleMappingsRealm: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'group-id': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmGroupsGroupIdRoleMappingsRealm: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'group-id': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmAvailable: t.procedure
    .input(z.object({ realm: z.string(), 'group-id': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmComposite: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'group-id': z.string(),
        briefRepresentation: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmIdentityProviderImportConfig: t.procedure
    .input(z.object({ realm: z.string(), body: z.record(z.string(), z.any()) }))
    .output(z.record(z.string(), z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstances: t.procedure
    .input(
      z.object({
        realm: z.string(),
        briefRepresentation: z.boolean().exactOptional(),
        capability: z.string().exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
        realmOnly: z.boolean().exactOptional(),
        search: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(z.array(IdentityProviderRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmIdentityProviderInstances: t.procedure
    .input(
      z.object({
        realm: z.string(),
        alias: z.string().exactOptional(),
        displayName: z.string().exactOptional(),
        internalId: z.string().exactOptional(),
        providerId: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        updateProfileFirstLoginMode: z.string().meta({ deprecated: true }).exactOptional(),
        trustEmail: z.boolean().exactOptional(),
        storeToken: z.boolean().exactOptional(),
        addReadTokenRoleOnCreate: z.boolean().exactOptional(),
        authenticateByDefault: z.boolean().exactOptional(),
        linkOnly: z.boolean().exactOptional(),
        hideOnLogin: z.boolean().exactOptional(),
        firstBrokerLoginFlowAlias: z.string().exactOptional(),
        postBrokerLoginFlowAlias: z.string().exactOptional(),
        organizationLinks: z
          .array(OrganizationIdentityProviderLinkRepresentationSchema)
          .exactOptional(),
        config: z.record(z.string(), z.string()).exactOptional(),
        types: z.array(z.string()).exactOptional(),
        updateProfileFirstLogin: z.boolean().meta({ deprecated: true }).exactOptional(),
        organizationId: z.string().meta({ deprecated: true, writeOnly: true }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAlias: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string() }))
    .output(IdentityProviderRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmIdentityProviderInstancesAlias: t.procedure
    .input(
      z.object({
        realm: z.string(),
        alias: z.string(),
        displayName: z.string().exactOptional(),
        internalId: z.string().exactOptional(),
        providerId: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        updateProfileFirstLoginMode: z.string().meta({ deprecated: true }).exactOptional(),
        trustEmail: z.boolean().exactOptional(),
        storeToken: z.boolean().exactOptional(),
        addReadTokenRoleOnCreate: z.boolean().exactOptional(),
        authenticateByDefault: z.boolean().exactOptional(),
        linkOnly: z.boolean().exactOptional(),
        hideOnLogin: z.boolean().exactOptional(),
        firstBrokerLoginFlowAlias: z.string().exactOptional(),
        postBrokerLoginFlowAlias: z.string().exactOptional(),
        organizationLinks: z
          .array(OrganizationIdentityProviderLinkRepresentationSchema)
          .exactOptional(),
        config: z.record(z.string(), z.string()).exactOptional(),
        types: z.array(z.string()).exactOptional(),
        updateProfileFirstLogin: z.boolean().meta({ deprecated: true }).exactOptional(),
        organizationId: z.string().meta({ deprecated: true, writeOnly: true }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmIdentityProviderInstancesAlias: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAliasExport: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string(), format: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissions: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissions: t.procedure
    .input(
      z.object({
        realm: z.string(),
        alias: z.string(),
        enabled: z.boolean().exactOptional(),
        resource: z.string().exactOptional(),
        scopePermissions: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAliasMapperTypes: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAliasMappers: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string() }))
    .output(z.array(IdentityProviderMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmIdentityProviderInstancesAliasMappers: t.procedure
    .input(
      z.object({
        realm: z.string(),
        alias: z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        identityProviderAlias: z.string().exactOptional(),
        identityProviderMapper: z.string().exactOptional(),
        config: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAliasMappersId: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string(), id: z.string() }))
    .output(IdentityProviderMapperRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmIdentityProviderInstancesAliasMappersId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        alias: z.string(),
        id: z.string(),
        name: z.string().exactOptional(),
        identityProviderAlias: z.string().exactOptional(),
        identityProviderMapper: z.string().exactOptional(),
        config: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmIdentityProviderInstancesAliasMappersId: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAliasReloadKeys: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderProvidersProviderId: t.procedure
    .input(z.object({ realm: z.string(), provider_id: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmIdentityProviderUploadCertificate: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(CertificateRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmKeys: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(KeysMetadataRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmLocalization: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmLocalizationLocale: t.procedure
    .input(
      z.object({
        realm: z.string(),
        locale: z.string(),
        useRealmDefaultLocaleFallback: z.boolean().exactOptional(),
      }),
    )
    .output(z.record(z.string(), z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmLocalizationLocale: t.procedure
    .input(
      z.object({ realm: z.string(), locale: z.string(), body: z.record(z.string(), z.string()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmLocalizationLocale: t.procedure
    .input(z.object({ realm: z.string(), locale: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmLocalizationLocaleKey: t.procedure
    .input(z.object({ realm: z.string(), key: z.string(), locale: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmLocalizationLocaleKey: t.procedure
    .input(z.object({ realm: z.string(), key: z.string(), locale: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmLocalizationLocaleKey: t.procedure
    .input(z.object({ realm: z.string(), key: z.string(), locale: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmLogoutAll: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(GlobalRequestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizations: t.procedure
    .input(
      z.object({
        realm: z.string(),
        briefRepresentation: z.boolean().default(true).exactOptional(),
        exact: z.boolean().exactOptional(),
        first: z.int32().default(0).exactOptional(),
        identityProvider: z.string().exactOptional(),
        max: z.int32().default(10).exactOptional(),
        q: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(z.array(OrganizationRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizations: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        description: z.string().exactOptional(),
        redirectUrl: z.string().exactOptional(),
        attributes: z.record(z.string(), z.array(z.string())).exactOptional(),
        domains: z
          .array(OrganizationDomainRepresentationSchema)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        members: z.array(MemberRepresentationSchema).exactOptional(),
        identityProviders: z.array(IdentityProviderRepresentationSchema).exactOptional(),
        groups: z.array(GroupRepresentationSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsCount: t.procedure
    .input(
      z.object({
        realm: z.string(),
        exact: z.boolean().exactOptional(),
        identityProvider: z.string().exactOptional(),
        q: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsMembersMemberIdOrganizations: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'member-id': z.string(),
        briefRepresentation: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.array(OrganizationRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgId: t.procedure
    .input(z.object({ realm: z.string(), 'org-id': z.string() }))
    .output(OrganizationRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmOrganizationsOrgId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        description: z.string().exactOptional(),
        redirectUrl: z.string().exactOptional(),
        attributes: z.record(z.string(), z.array(z.string())).exactOptional(),
        domains: z
          .array(OrganizationDomainRepresentationSchema)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        members: z.array(MemberRepresentationSchema).exactOptional(),
        identityProviders: z.array(IdentityProviderRepresentationSchema).exactOptional(),
        groups: z.array(GroupRepresentationSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgId: t.procedure
    .input(z.object({ realm: z.string(), 'org-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroups: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        briefRepresentation: z.boolean().default(true).exactOptional(),
        exact: z.boolean().default(false).exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
        populateHierarchy: z.boolean().default(false).exactOptional(),
        q: z.string().exactOptional(),
        search: z.string().exactOptional(),
        subGroupsCount: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdGroups: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        path: z.string().exactOptional(),
        parentId: z.string().exactOptional(),
        subGroupCount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        subGroups: z.array(GroupRepresentationSchema).exactOptional(),
        attributes: z.record(z.string(), z.array(z.string())).exactOptional(),
        realmRoles: z.array(z.string()).exactOptional(),
        clientRoles: z.record(z.string(), z.array(z.string())).exactOptional(),
        access: z.record(z.string(), z.boolean()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupByPathPath: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        path: z.string().regex(/.*/),
        briefRepresentation: z.boolean().default(true).exactOptional(),
        subGroupsCount: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(GroupRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        'group-id': z.string(),
        subGroupsCount: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(GroupRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmOrganizationsOrgIdGroupsGroupId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        'group-id': z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        path: z.string().exactOptional(),
        parentId: z.string().exactOptional(),
        subGroupCount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        subGroups: z.array(GroupRepresentationSchema).exactOptional(),
        attributes: z.record(z.string(), z.array(z.string())).exactOptional(),
        realmRoles: z.array(z.string()).exactOptional(),
        clientRoles: z.record(z.string(), z.array(z.string())).exactOptional(),
        access: z.record(z.string(), z.boolean()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupId: t.procedure
    .input(z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildren: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        'group-id': z.string(),
        exact: z.boolean().exactOptional(),
        first: z.int32().default(0).exactOptional(),
        max: z.int32().default(10).exactOptional(),
        search: z.string().exactOptional(),
        subGroupsCount: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildren: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        'group-id': z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        path: z.string().exactOptional(),
        parentId: z.string().exactOptional(),
        subGroupCount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        subGroups: z.array(GroupRepresentationSchema).exactOptional(),
        attributes: z.record(z.string(), z.array(z.string())).exactOptional(),
        realmRoles: z.array(z.string()).exactOptional(),
        clientRoles: z.record(z.string(), z.array(z.string())).exactOptional(),
        access: z.record(z.string(), z.boolean()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembers: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        'group-id': z.string(),
        briefRepresentation: z.boolean().exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
      }),
    )
    .output(z.array(MemberRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        'group-id': z.string(),
        userId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        'group-id': z.string(),
        userId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappings: t.procedure
    .input(z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        'group-id': z.string(),
        'client-id': z.string(),
      }),
    )
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        'group-id': z.string(),
        'client-id': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        'group-id': z.string(),
        'client-id': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdAvailable:
    t.procedure
      .input(
        z.object({
          realm: z.string(),
          'org-id': z.string(),
          'group-id': z.string(),
          'client-id': z.string(),
        }),
      )
      .output(z.array(RoleRepresentationSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdComposite:
    t.procedure
      .input(
        z.object({
          realm: z.string(),
          'org-id': z.string(),
          'group-id': z.string(),
          'client-id': z.string(),
          briefRepresentation: z.boolean().default(true).exactOptional(),
        }),
      )
      .output(z.array(RoleRepresentationSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealm: t.procedure
    .input(z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealm: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        'group-id': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealm: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        'group-id': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmAvailable: t.procedure
    .input(z.object({ realm: z.string(), 'org-id': z.string(), 'group-id': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmComposite: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        'group-id': z.string(),
        briefRepresentation: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdIdentityProviders: t.procedure
    .input(z.object({ realm: z.string(), 'org-id': z.string() }))
    .output(z.array(IdentityProviderRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdIdentityProviders: t.procedure
    .input(z.object({ realm: z.string(), 'org-id': z.string(), body: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAlias: t.procedure
    .input(z.object({ realm: z.string(), 'org-id': z.string(), alias: z.string() }))
    .output(IdentityProviderRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAlias: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        alias: z.string(),
        organizationId: z.string().exactOptional(),
        autoMembership: z.boolean().exactOptional(),
        membershipType: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAlias: t.procedure
    .input(z.object({ realm: z.string(), 'org-id': z.string(), alias: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasGroups: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        alias: z.string(),
        briefRepresentation: z.boolean().default(true).exactOptional(),
        exact: z.boolean().default(false).exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
        q: z.string().exactOptional(),
        search: z.string().exactOptional(),
        subGroupsCount: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdInvitations: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        email: z.string().exactOptional(),
        first: z.int32().exactOptional(),
        firstName: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
        max: z.int32().exactOptional(),
        search: z.string().exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .output(z.array(OrganizationInvitationRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdInvitationsId: t.procedure
    .input(z.object({ realm: z.string(), 'org-id': z.string(), id: z.string() }))
    .output(OrganizationInvitationRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdInvitationsId: t.procedure
    .input(z.object({ realm: z.string(), 'org-id': z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdInvitationsIdResend: t.procedure
    .input(z.object({ realm: z.string(), 'org-id': z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdMembers: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        briefRepresentation: z.boolean().default(true).exactOptional(),
        exact: z.boolean().exactOptional(),
        first: z.int32().default(0).exactOptional(),
        max: z.int32().default(10).exactOptional(),
        membershipType: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(z.array(MemberRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdMembers: t.procedure
    .input(z.object({ realm: z.string(), 'org-id': z.string(), body: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdMembersCount: t.procedure
    .input(z.object({ realm: z.string(), 'org-id': z.string() }))
    .output(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdMembersInviteExistingUser: t.procedure
    .input(z.object({ realm: z.string(), 'org-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdMembersInviteUser: t.procedure
    .input(
      z.object({ realm: z.string(), 'org-id': z.string(), client_id: z.string().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdMembersMemberId: t.procedure
    .input(z.object({ realm: z.string(), 'org-id': z.string(), 'member-id': z.string() }))
    .output(MemberRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdMembersMemberId: t.procedure
    .input(z.object({ realm: z.string(), 'org-id': z.string(), 'member-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdGroups: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        'member-id': z.string(),
        briefRepresentation: z.boolean().default(true).exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(z.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmOrganizationsOrgIdMembersMemberIdMembershipType: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        'member-id': z.string(),
        body: MembershipTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdOrganizations: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'org-id': z.string(),
        'member-id': z.string(),
        briefRepresentation: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.array(OrganizationRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmPartialExport: t.procedure
    .input(
      z.object({
        realm: z.string(),
        exportClients: z.boolean().exactOptional(),
        exportGroupsAndRoles: z.boolean().exactOptional(),
      }),
    )
    .output(RealmRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmPartialImport: t.procedure
    .input(z.object({ realm: z.string(), body: z.file() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmPushRevocation: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(GlobalRequestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRoles: t.procedure
    .input(
      z.object({
        realm: z.string(),
        briefRepresentation: z.boolean().default(true).exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    )
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmRoles: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        scopeParamRequired: z.boolean().meta({ deprecated: true }).exactOptional(),
        composite: z.boolean().exactOptional(),
        composites: CompositesSchema.exactOptional(),
        clientRole: z.boolean().exactOptional(),
        containerId: z.string().exactOptional(),
        attributes: z.record(z.string(), z.array(z.string())).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesByIdRoleId: t.procedure
    .input(z.object({ realm: z.string(), 'role-id': z.string() }))
    .output(RoleRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmRolesByIdRoleId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'role-id': z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        scopeParamRequired: z.boolean().meta({ deprecated: true }).exactOptional(),
        composite: z.boolean().exactOptional(),
        composites: CompositesSchema.exactOptional(),
        clientRole: z.boolean().exactOptional(),
        containerId: z.string().exactOptional(),
        attributes: z.record(z.string(), z.array(z.string())).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmRolesByIdRoleId: t.procedure
    .input(z.object({ realm: z.string(), 'role-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesByIdRoleIdComposites: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'role-id': z.string(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmRolesByIdRoleIdComposites: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'role-id': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmRolesByIdRoleIdComposites: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'role-id': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesByIdRoleIdCompositesClientsClientUuid: t.procedure
    .input(z.object({ realm: z.string(), clientUuid: z.string(), 'role-id': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesByIdRoleIdCompositesRealm: t.procedure
    .input(z.object({ realm: z.string(), 'role-id': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesByIdRoleIdManagementPermissions: t.procedure
    .input(z.object({ realm: z.string(), 'role-id': z.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmRolesByIdRoleIdManagementPermissions: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'role-id': z.string(),
        enabled: z.boolean().exactOptional(),
        resource: z.string().exactOptional(),
        scopePermissions: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleName: t.procedure
    .input(z.object({ realm: z.string(), 'role-name': z.string() }))
    .output(RoleRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmRolesRoleName: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'role-name': z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        scopeParamRequired: z.boolean().meta({ deprecated: true }).exactOptional(),
        composite: z.boolean().exactOptional(),
        composites: CompositesSchema.exactOptional(),
        clientRole: z.boolean().exactOptional(),
        containerId: z.string().exactOptional(),
        attributes: z.record(z.string(), z.array(z.string())).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmRolesRoleName: t.procedure
    .input(z.object({ realm: z.string(), 'role-name': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleNameComposites: t.procedure
    .input(z.object({ realm: z.string(), 'role-name': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmRolesRoleNameComposites: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'role-name': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmRolesRoleNameComposites: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'role-name': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleNameCompositesClientsTargetClientUuid: t.procedure
    .input(z.object({ realm: z.string(), 'role-name': z.string(), targetClientUuid: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleNameCompositesRealm: t.procedure
    .input(z.object({ realm: z.string(), 'role-name': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleNameGroups: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'role-name': z.string(),
        briefRepresentation: z.boolean().default(true).exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().default(100).exactOptional(),
      }),
    )
    .output(z.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleNameManagementPermissions: t.procedure
    .input(z.object({ realm: z.string(), 'role-name': z.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmRolesRoleNameManagementPermissions: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'role-name': z.string(),
        enabled: z.boolean().exactOptional(),
        resource: z.string().exactOptional(),
        scopePermissions: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleNameUsers: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'role-name': z.string(),
        briefRepresentation: z.boolean().exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().default(100).exactOptional(),
      }),
    )
    .output(z.array(UserRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmSessionsSession: t.procedure
    .input(
      z.object({
        realm: z.string(),
        session: z.string(),
        isOffline: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmTestSMTPConnection: t.procedure
    .input(z.object({ realm: z.string(), body: z.record(z.string(), z.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsers: t.procedure
    .input(
      z.object({
        realm: z.string(),
        briefRepresentation: z.boolean().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
        email: z.string().exactOptional(),
        emailVerified: z.boolean().exactOptional(),
        enabled: z.boolean().exactOptional(),
        exact: z.boolean().exactOptional(),
        first: z.int32().exactOptional(),
        firstName: z.string().exactOptional(),
        idpAlias: z.string().exactOptional(),
        idpUserId: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
        max: z.int32().exactOptional(),
        q: z.string().exactOptional(),
        search: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .output(z.array(UserRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsers: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string().exactOptional(),
        username: z.string().exactOptional(),
        firstName: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
        email: z.string().exactOptional(),
        emailVerified: z.boolean().exactOptional(),
        attributes: z.record(z.string(), z.array(z.string())).exactOptional(),
        userProfileMetadata: UserProfileMetadataSchema.exactOptional(),
        enabled: z.boolean().exactOptional(),
        self: z.string().exactOptional(),
        origin: z.string().exactOptional(),
        createdTimestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        totp: z.boolean().exactOptional(),
        federationLink: z.string().exactOptional(),
        serviceAccountClientId: z.string().exactOptional(),
        credentials: z.array(CredentialRepresentationSchema).exactOptional(),
        disableableCredentialTypes: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        requiredActions: z.array(z.string()).exactOptional(),
        federatedIdentities: z.array(FederatedIdentityRepresentationSchema).exactOptional(),
        realmRoles: z.array(z.string()).exactOptional(),
        clientRoles: z.record(z.string(), z.array(z.string())).exactOptional(),
        clientConsents: z.array(UserConsentRepresentationSchema).exactOptional(),
        notBefore: z.int32().exactOptional(),
        verifiableCredentials: z
          .array(UserVerifiableCredentialRepresentationSchema)
          .exactOptional(),
        issuedVerifiableCredentials: z
          .array(IssuedVerifiableCredentialRepresentationSchema)
          .exactOptional(),
        applicationRoles: z
          .record(z.string(), z.array(z.string()))
          .meta({ deprecated: true })
          .exactOptional(),
        socialLinks: z
          .array(SocialLinkRepresentationSchema)
          .meta({ deprecated: true })
          .exactOptional(),
        groups: z.array(z.string()).exactOptional(),
        access: z.record(z.string(), z.boolean()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersManagementPermissions: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersManagementPermissions: t.procedure
    .input(
      z.object({
        realm: z.string(),
        enabled: z.boolean().exactOptional(),
        resource: z.string().exactOptional(),
        scopePermissions: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersCount: t.procedure
    .input(
      z.object({
        realm: z.string(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
        email: z.string().exactOptional(),
        emailVerified: z.boolean().exactOptional(),
        enabled: z.boolean().exactOptional(),
        exact: z.boolean().exactOptional(),
        firstName: z.string().exactOptional(),
        idpAlias: z.string().exactOptional(),
        idpUserId: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
        q: z.string().exactOptional(),
        search: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersProfile: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(UPConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersProfile: t.procedure
    .input(
      z.object({
        realm: z.string(),
        attributes: z.array(UPAttributeSchema).exactOptional(),
        groups: z.array(UPGroupSchema).exactOptional(),
        unmanagedAttributePolicy: UnmanagedAttributePolicySchema.exactOptional(),
      }),
    )
    .output(UPConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersProfileMetadata: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(UserProfileMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'user-id': z.string(),
        userProfileMetadata: z.boolean().exactOptional(),
      }),
    )
    .output(UserRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'user-id': z.string(),
        id: z.string().exactOptional(),
        username: z.string().exactOptional(),
        firstName: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
        email: z.string().exactOptional(),
        emailVerified: z.boolean().exactOptional(),
        attributes: z.record(z.string(), z.array(z.string())).exactOptional(),
        userProfileMetadata: UserProfileMetadataSchema.exactOptional(),
        enabled: z.boolean().exactOptional(),
        self: z.string().exactOptional(),
        origin: z.string().exactOptional(),
        createdTimestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        totp: z.boolean().exactOptional(),
        federationLink: z.string().exactOptional(),
        serviceAccountClientId: z.string().exactOptional(),
        credentials: z.array(CredentialRepresentationSchema).exactOptional(),
        disableableCredentialTypes: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        requiredActions: z.array(z.string()).exactOptional(),
        federatedIdentities: z.array(FederatedIdentityRepresentationSchema).exactOptional(),
        realmRoles: z.array(z.string()).exactOptional(),
        clientRoles: z.record(z.string(), z.array(z.string())).exactOptional(),
        clientConsents: z.array(UserConsentRepresentationSchema).exactOptional(),
        notBefore: z.int32().exactOptional(),
        verifiableCredentials: z
          .array(UserVerifiableCredentialRepresentationSchema)
          .exactOptional(),
        issuedVerifiableCredentials: z
          .array(IssuedVerifiableCredentialRepresentationSchema)
          .exactOptional(),
        applicationRoles: z
          .record(z.string(), z.array(z.string()))
          .meta({ deprecated: true })
          .exactOptional(),
        socialLinks: z
          .array(SocialLinkRepresentationSchema)
          .meta({ deprecated: true })
          .exactOptional(),
        groups: z.array(z.string()).exactOptional(),
        access: z.record(z.string(), z.boolean()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserId: t.procedure
    .input(z.object({ realm: z.string(), 'user-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdConfiguredUserStorageCredentialTypes: t.procedure
    .input(z.object({ realm: z.string(), 'user-id': z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdConsents: t.procedure
    .input(z.object({ realm: z.string(), 'user-id': z.string() }))
    .output(z.array(z.record(z.string(), z.any())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserIdConsentsClient: t.procedure
    .input(z.object({ realm: z.string(), 'user-id': z.string(), client: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdCredentials: t.procedure
    .input(z.object({ realm: z.string(), 'user-id': z.string() }))
    .output(z.array(CredentialRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserIdCredentialsCredentialId: t.procedure
    .input(z.object({ realm: z.string(), 'user-id': z.string(), credentialId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveAfterNewPreviousCredentialId:
    t.procedure
      .input(
        z.object({
          realm: z.string(),
          'user-id': z.string(),
          credentialId: z.string(),
          newPreviousCredentialId: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveToFirst: t.procedure
    .input(z.object({ realm: z.string(), 'user-id': z.string(), credentialId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdCredentialsCredentialIdUserLabel: t.procedure
    .input(z.object({ realm: z.string(), 'user-id': z.string(), credentialId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdDisableCredentialTypes: t.procedure
    .input(z.object({ realm: z.string(), 'user-id': z.string(), body: z.array(z.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdExecuteActionsEmail: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'user-id': z.string(),
        client_id: z.string().exactOptional(),
        lifespan: z.int32().exactOptional(),
        redirect_uri: z.string().exactOptional(),
        body: z.array(z.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdFederatedIdentity: t.procedure
    .input(z.object({ realm: z.string(), 'user-id': z.string() }))
    .output(z.array(FederatedIdentityRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsersUserIdFederatedIdentityProvider: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'user-id': z.string(),
        provider: z.string(),
        identityProvider: z.string().exactOptional(),
        userId: z.string().exactOptional(),
        userName: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserIdFederatedIdentityProvider: t.procedure
    .input(z.object({ realm: z.string(), 'user-id': z.string(), provider: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdGroups: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'user-id': z.string(),
        briefRepresentation: z.boolean().default(true).exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(z.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdGroupsCount: t.procedure
    .input(
      z.object({ realm: z.string(), 'user-id': z.string(), search: z.string().exactOptional() }),
    )
    .output(
      z.record(
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdGroupsGroupId: t.procedure
    .input(z.object({ realm: z.string(), 'user-id': z.string(), groupId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserIdGroupsGroupId: t.procedure
    .input(z.object({ realm: z.string(), 'user-id': z.string(), groupId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsersUserIdImpersonation: t.procedure
    .input(z.object({ realm: z.string(), 'user-id': z.string() }))
    .output(z.record(z.string(), z.any()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsersUserIdLogout: t.procedure
    .input(z.object({ realm: z.string(), 'user-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdOfflineSessionsClientUuid: t.procedure
    .input(z.object({ realm: z.string(), 'user-id': z.string(), clientUuid: z.string() }))
    .output(z.array(UserSessionRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdResetPassword: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'user-id': z.string(),
        id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        userLabel: z.string().exactOptional(),
        createdDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        secretData: z.string().exactOptional(),
        credentialData: z.string().exactOptional(),
        priority: z.int32().exactOptional(),
        value: z.string().exactOptional(),
        temporary: z.boolean().exactOptional(),
        device: z.string().meta({ deprecated: true }).exactOptional(),
        hashedSaltedValue: z.string().meta({ deprecated: true }).exactOptional(),
        salt: z.string().meta({ deprecated: true }).exactOptional(),
        hashIterations: z.int32().meta({ deprecated: true }).exactOptional(),
        counter: z.int32().meta({ deprecated: true }).exactOptional(),
        algorithm: z.string().meta({ deprecated: true }).exactOptional(),
        digits: z.int32().meta({ deprecated: true }).exactOptional(),
        period: z.int32().meta({ deprecated: true }).exactOptional(),
        config: MultivaluedHashMapStringStringSchema.meta({ deprecated: true }).exactOptional(),
        federationLink: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdResetPasswordEmail: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'user-id': z.string(),
        client_id: z.string().exactOptional(),
        redirect_uri: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappings: t.procedure
    .input(z.object({ realm: z.string(), 'user-id': z.string() }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientId: t.procedure
    .input(z.object({ realm: z.string(), 'user-id': z.string(), 'client-id': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsersUserIdRoleMappingsClientsClientId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'user-id': z.string(),
        'client-id': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserIdRoleMappingsClientsClientId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'user-id': z.string(),
        'client-id': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdAvailable: t.procedure
    .input(z.object({ realm: z.string(), 'user-id': z.string(), 'client-id': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdComposite: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'user-id': z.string(),
        'client-id': z.string(),
        briefRepresentation: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappingsRealm: t.procedure
    .input(z.object({ realm: z.string(), 'user-id': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsersUserIdRoleMappingsRealm: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'user-id': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserIdRoleMappingsRealm: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'user-id': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappingsRealmAvailable: t.procedure
    .input(z.object({ realm: z.string(), 'user-id': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappingsRealmComposite: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'user-id': z.string(),
        briefRepresentation: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdSendVerifyEmail: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'user-id': z.string(),
        client_id: z.string().exactOptional(),
        lifespan: z.int32().exactOptional(),
        redirect_uri: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdSessions: t.procedure
    .input(z.object({ realm: z.string(), 'user-id': z.string() }))
    .output(z.array(UserSessionRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdUnmanagedAttributes: t.procedure
    .input(z.object({ realm: z.string(), 'user-id': z.string() }))
    .output(z.record(z.string(), z.array(z.string())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmWorkflows: t.procedure
    .input(
      z.object({
        realm: z.string(),
        exact: z.boolean().exactOptional(),
        first: z.int32().default(0).exactOptional(),
        max: z.int32().default(10).exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(WorkflowRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmWorkflows: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        on: z.string().exactOptional(),
        schedule: WorkflowScheduleRepresentationSchema.exactOptional(),
        concurrency: WorkflowConcurrencyRepresentationSchema.exactOptional(),
        if: z.string().exactOptional(),
        steps: z.array(WorkflowStepRepresentationSchema).exactOptional(),
        state: WorkflowStateRepresentationSchema.exactOptional(),
        with: MultivaluedHashMapStringStringSchema.exactOptional(),
        cancelInProgress: z.string().exactOptional(),
        restartInProgress: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmWorkflowsMigrate: t.procedure
    .input(
      z.object({
        realm: z.string(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmWorkflowsScheduledResourceId: t.procedure
    .input(z.object({ realm: z.string(), 'resource-id': z.string() }))
    .output(WorkflowRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmWorkflowsId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), includeId: z.boolean().exactOptional() }))
    .output(WorkflowRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmWorkflowsId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        name: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        on: z.string().exactOptional(),
        schedule: WorkflowScheduleRepresentationSchema.exactOptional(),
        concurrency: WorkflowConcurrencyRepresentationSchema.exactOptional(),
        if: z.string().exactOptional(),
        steps: z.array(WorkflowStepRepresentationSchema).exactOptional(),
        state: WorkflowStateRepresentationSchema.exactOptional(),
        with: MultivaluedHashMapStringStringSchema.exactOptional(),
        cancelInProgress: z.string().exactOptional(),
        restartInProgress: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmWorkflowsId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmWorkflowsIdActivateTypeResourceId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        resourceId: z.string(),
        type: z.object({}),
        notBefore: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmWorkflowsIdDeactivateTypeResourceId: t.procedure
    .input(
      z.object({ realm: z.string(), id: z.string(), resourceId: z.string(), type: z.object({}) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
