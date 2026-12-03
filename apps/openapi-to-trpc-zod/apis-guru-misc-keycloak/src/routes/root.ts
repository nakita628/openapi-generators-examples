import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccessTokenSchema,
  AdminEventRepresentationSchema,
  AuthenticationExecutionExportRepresentationSchema,
  AuthenticationFlowRepresentationSchema,
  AuthenticatorConfigInfoRepresentationSchema,
  AuthenticatorConfigRepresentationSchema,
  CertificateRepresentationSchema,
  ClientInitialAccessPresentationSchema,
  ClientRepresentationSchema,
  ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema,
  ClientScopeRepresentationSchema,
  ComponentRepresentationSchema,
  ComponentTypeRepresentationSchema,
  CredentialRepresentationSchema,
  EventRepresentationSchema,
  FederatedIdentityRepresentationSchema,
  GlobalRequestResultSchema,
  GroupRepresentationSchema,
  IdentityProviderMapperRepresentationSchema,
  IdentityProviderRepresentationSchema,
  KeysMetadataRepresentationSchema,
  ManagementPermissionReferenceSchema,
  MappingsRepresentationSchema,
  MultivaluedHashMapSchema,
  ProtocolMapperRepresentationSchema,
  RealmEventsConfigRepresentationSchema,
  RealmRepresentationSchema,
  RequiredActionProviderRepresentationSchema,
  ResourceServerRepresentationSchema,
  RoleRepresentationCompositesSchema,
  RoleRepresentationSchema,
  RolesRepresentationSchema,
  ScopeMappingRepresentationSchema,
  ServerInfoRepresentationSchema,
  SynchronizationResultSchema,
  UserConsentRepresentationSchema,
  UserFederationMapperRepresentationSchema,
  UserFederationProviderRepresentationSchema,
  UserRepresentationSchema,
  UserSessionRepresentationSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure.output(ServerInfoRepresentationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post: t.procedure.input(RealmRepresentationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIdName: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealm: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(RealmRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealm: t.procedure
    .input(
      z.object({
        realm: z.string(),
        accessCodeLifespan: z.int32().exactOptional(),
        accessCodeLifespanLogin: z.int32().exactOptional(),
        accessCodeLifespanUserAction: z.int32().exactOptional(),
        accessTokenLifespan: z.int32().exactOptional(),
        accessTokenLifespanForImplicitFlow: z.int32().exactOptional(),
        accountTheme: z.string().exactOptional(),
        actionTokenGeneratedByAdminLifespan: z.int32().exactOptional(),
        actionTokenGeneratedByUserLifespan: z.int32().exactOptional(),
        adminEventsDetailsEnabled: z.boolean().exactOptional(),
        adminEventsEnabled: z.boolean().exactOptional(),
        adminTheme: z.string().exactOptional(),
        attributes: z.any().exactOptional(),
        authenticationFlows: z.array(AuthenticationFlowRepresentationSchema).exactOptional(),
        authenticatorConfig: z.array(AuthenticatorConfigRepresentationSchema).exactOptional(),
        browserFlow: z.string().exactOptional(),
        browserSecurityHeaders: z.any().exactOptional(),
        bruteForceProtected: z.boolean().exactOptional(),
        clientAuthenticationFlow: z.string().exactOptional(),
        clientScopeMappings: z.any().exactOptional(),
        clientScopes: z.array(ClientScopeRepresentationSchema).exactOptional(),
        clientSessionIdleTimeout: z.int32().exactOptional(),
        clientSessionMaxLifespan: z.int32().exactOptional(),
        clients: z.array(ClientRepresentationSchema).exactOptional(),
        components: MultivaluedHashMapSchema.exactOptional(),
        defaultDefaultClientScopes: z.array(z.string()).exactOptional(),
        defaultGroups: z.array(z.string()).exactOptional(),
        defaultLocale: z.string().exactOptional(),
        defaultOptionalClientScopes: z.array(z.string()).exactOptional(),
        defaultRoles: z.array(z.string()).exactOptional(),
        defaultSignatureAlgorithm: z.string().exactOptional(),
        directGrantFlow: z.string().exactOptional(),
        displayName: z.string().exactOptional(),
        displayNameHtml: z.string().exactOptional(),
        dockerAuthenticationFlow: z.string().exactOptional(),
        duplicateEmailsAllowed: z.boolean().exactOptional(),
        editUsernameAllowed: z.boolean().exactOptional(),
        emailTheme: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        enabledEventTypes: z.array(z.string()).exactOptional(),
        eventsEnabled: z.boolean().exactOptional(),
        eventsExpiration: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        eventsListeners: z.array(z.string()).exactOptional(),
        failureFactor: z.int32().exactOptional(),
        federatedUsers: z.array(UserRepresentationSchema).exactOptional(),
        groups: z.array(GroupRepresentationSchema).exactOptional(),
        id: z.string().exactOptional(),
        identityProviderMappers: z
          .array(IdentityProviderMapperRepresentationSchema)
          .exactOptional(),
        identityProviders: z.array(IdentityProviderRepresentationSchema).exactOptional(),
        internationalizationEnabled: z.boolean().exactOptional(),
        keycloakVersion: z.string().exactOptional(),
        loginTheme: z.string().exactOptional(),
        loginWithEmailAllowed: z.boolean().exactOptional(),
        maxDeltaTimeSeconds: z.int32().exactOptional(),
        maxFailureWaitSeconds: z.int32().exactOptional(),
        minimumQuickLoginWaitSeconds: z.int32().exactOptional(),
        notBefore: z.int32().exactOptional(),
        offlineSessionIdleTimeout: z.int32().exactOptional(),
        offlineSessionMaxLifespan: z.int32().exactOptional(),
        offlineSessionMaxLifespanEnabled: z.boolean().exactOptional(),
        otpPolicyAlgorithm: z.string().exactOptional(),
        otpPolicyDigits: z.int32().exactOptional(),
        otpPolicyInitialCounter: z.int32().exactOptional(),
        otpPolicyLookAheadWindow: z.int32().exactOptional(),
        otpPolicyPeriod: z.int32().exactOptional(),
        otpPolicyType: z.string().exactOptional(),
        otpSupportedApplications: z.array(z.string()).exactOptional(),
        passwordPolicy: z.string().exactOptional(),
        permanentLockout: z.boolean().exactOptional(),
        protocolMappers: z.array(ProtocolMapperRepresentationSchema).exactOptional(),
        quickLoginCheckMilliSeconds: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        refreshTokenMaxReuse: z.int32().exactOptional(),
        registrationAllowed: z.boolean().exactOptional(),
        registrationEmailAsUsername: z.boolean().exactOptional(),
        registrationFlow: z.string().exactOptional(),
        rememberMe: z.boolean().exactOptional(),
        requiredActions: z.array(RequiredActionProviderRepresentationSchema).exactOptional(),
        resetCredentialsFlow: z.string().exactOptional(),
        resetPasswordAllowed: z.boolean().exactOptional(),
        revokeRefreshToken: z.boolean().exactOptional(),
        roles: RolesRepresentationSchema.exactOptional(),
        scopeMappings: z.array(ScopeMappingRepresentationSchema).exactOptional(),
        smtpServer: z.any().exactOptional(),
        sslRequired: z.string().exactOptional(),
        ssoSessionIdleTimeout: z.int32().exactOptional(),
        ssoSessionIdleTimeoutRememberMe: z.int32().exactOptional(),
        ssoSessionMaxLifespan: z.int32().exactOptional(),
        ssoSessionMaxLifespanRememberMe: z.int32().exactOptional(),
        supportedLocales: z.array(z.string()).exactOptional(),
        userFederationMappers: z.array(UserFederationMapperRepresentationSchema).exactOptional(),
        userFederationProviders: z
          .array(UserFederationProviderRepresentationSchema)
          .exactOptional(),
        userManagedAccessAllowed: z.boolean().exactOptional(),
        users: z.array(UserRepresentationSchema).exactOptional(),
        verifyEmail: z.boolean().exactOptional(),
        waitIncrementSeconds: z.int32().exactOptional(),
        webAuthnPolicyAcceptableAaguids: z.array(z.string()).exactOptional(),
        webAuthnPolicyAttestationConveyancePreference: z.string().exactOptional(),
        webAuthnPolicyAuthenticatorAttachment: z.string().exactOptional(),
        webAuthnPolicyAvoidSameAuthenticatorRegister: z.boolean().exactOptional(),
        webAuthnPolicyCreateTimeout: z.int32().exactOptional(),
        webAuthnPolicyPasswordlessAcceptableAaguids: z.array(z.string()).exactOptional(),
        webAuthnPolicyPasswordlessAttestationConveyancePreference: z.string().exactOptional(),
        webAuthnPolicyPasswordlessAuthenticatorAttachment: z.string().exactOptional(),
        webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister: z.boolean().exactOptional(),
        webAuthnPolicyPasswordlessCreateTimeout: z.int32().exactOptional(),
        webAuthnPolicyPasswordlessRequireResidentKey: z.string().exactOptional(),
        webAuthnPolicyPasswordlessRpEntityName: z.string().exactOptional(),
        webAuthnPolicyPasswordlessRpId: z.string().exactOptional(),
        webAuthnPolicyPasswordlessSignatureAlgorithms: z.array(z.string()).exactOptional(),
        webAuthnPolicyPasswordlessUserVerificationRequirement: z.string().exactOptional(),
        webAuthnPolicyRequireResidentKey: z.string().exactOptional(),
        webAuthnPolicyRpEntityName: z.string().exactOptional(),
        webAuthnPolicyRpId: z.string().exactOptional(),
        webAuthnPolicySignatureAlgorithms: z.array(z.string()).exactOptional(),
        webAuthnPolicyUserVerificationRequirement: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealm: t.procedure.input(z.object({ realm: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRealmAdminEvents: t.procedure
    .input(
      z.object({
        realm: z.string(),
        authClient: z.string().exactOptional(),
        authIpAddress: z.string().exactOptional(),
        authRealm: z.string().exactOptional(),
        authUser: z.string().exactOptional(),
        dateFrom: z.string().exactOptional(),
        dateTo: z.string().exactOptional(),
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
  deleteRealmAdminEvents: t.procedure.input(z.object({ realm: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteRealmAttackDetectionBruteForceUsers: t.procedure
    .input(z.object({ realm: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAttackDetectionBruteForceUsersUserId: t.procedure
    .input(z.object({ realm: z.string(), userId: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmAttackDetectionBruteForceUsersUserId: t.procedure
    .input(z.object({ realm: z.string(), userId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationAuthenticatorProviders: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationClientAuthenticatorProviders: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationConfigDescriptionProviderId: t.procedure
    .input(z.object({ realm: z.string(), providerId: z.string() }))
    .output(AuthenticatorConfigInfoRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationConfigId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(AuthenticatorConfigRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmAuthenticationConfigId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        alias: z.string().exactOptional(),
        config: z.any().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmAuthenticationConfigId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationExecutions: t.procedure
    .input(
      z.object({
        realm: z.string(),
        authenticator: z.string().exactOptional(),
        authenticatorConfig: z.string().exactOptional(),
        authenticatorFlow: z.boolean().exactOptional(),
        autheticatorFlow: z.boolean().exactOptional(),
        flowId: z.string().exactOptional(),
        id: z.string().exactOptional(),
        parentFlow: z.string().exactOptional(),
        priority: z.int32().exactOptional(),
        requirement: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationExecutionsExecutionId: t.procedure
    .input(z.object({ realm: z.string(), executionId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmAuthenticationExecutionsExecutionId: t.procedure
    .input(z.object({ realm: z.string(), executionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationExecutionsExecutionIdConfig: t.procedure
    .input(
      z.object({
        realm: z.string(),
        executionId: z.string(),
        alias: z.string().exactOptional(),
        config: z.any().exactOptional(),
        id: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationExecutionsExecutionIdLowerPriority: t.procedure
    .input(z.object({ realm: z.string(), executionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationExecutionsExecutionIdRaisePriority: t.procedure
    .input(z.object({ realm: z.string(), executionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationFlows: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(AuthenticationFlowRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationFlows: t.procedure
    .input(
      z.object({
        realm: z.string(),
        alias: z.string().exactOptional(),
        authenticationExecutions: z
          .array(AuthenticationExecutionExportRepresentationSchema)
          .exactOptional(),
        builtIn: z.boolean().exactOptional(),
        description: z.string().exactOptional(),
        id: z.string().exactOptional(),
        providerId: z.string().exactOptional(),
        topLevel: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationFlowsFlowAliasCopy: t.procedure
    .input(z.object({ realm: z.string(), flowAlias: z.string(), body: z.any() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationFlowsFlowAliasExecutions: t.procedure
    .input(z.object({ realm: z.string(), flowAlias: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmAuthenticationFlowsFlowAliasExecutions: t.procedure
    .input(
      z.object({
        realm: z.string(),
        flowAlias: z.string(),
        alias: z.string().exactOptional(),
        authenticationConfig: z.string().exactOptional(),
        authenticationFlow: z.boolean().exactOptional(),
        configurable: z.boolean().exactOptional(),
        displayName: z.string().exactOptional(),
        flowId: z.string().exactOptional(),
        id: z.string().exactOptional(),
        index: z.int32().exactOptional(),
        level: z.int32().exactOptional(),
        providerId: z.string().exactOptional(),
        requirement: z.string().exactOptional(),
        requirementChoices: z.array(z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationFlowsFlowAliasExecutionsExecution: t.procedure
    .input(z.object({ realm: z.string(), flowAlias: z.string(), body: z.any() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationFlowsFlowAliasExecutionsFlow: t.procedure
    .input(z.object({ realm: z.string(), flowAlias: z.string(), body: z.any() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationFlowsId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(AuthenticationFlowRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmAuthenticationFlowsId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        alias: z.string().exactOptional(),
        authenticationExecutions: z
          .array(AuthenticationExecutionExportRepresentationSchema)
          .exactOptional(),
        builtIn: z.boolean().exactOptional(),
        description: z.string().exactOptional(),
        providerId: z.string().exactOptional(),
        topLevel: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmAuthenticationFlowsId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationFormActionProviders: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationFormProviders: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationPerClientConfigDescription: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationRegisterRequiredAction: t.procedure
    .input(z.object({ realm: z.string(), body: z.any() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationRequiredActions: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(RequiredActionProviderRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationRequiredActionsAlias: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string() }))
    .output(RequiredActionProviderRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmAuthenticationRequiredActionsAlias: t.procedure
    .input(
      z.object({
        realm: z.string(),
        alias: z.string(),
        config: z.any().exactOptional(),
        defaultAction: z.boolean().exactOptional(),
        enabled: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        priority: z.int32().exactOptional(),
        providerId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmAuthenticationRequiredActionsAlias: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationRequiredActionsAliasLowerPriority: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationRequiredActionsAliasRaisePriority: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationUnregisteredRequiredActions: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClearKeysCache: t.procedure.input(z.object({ realm: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRealmClearRealmCache: t.procedure.input(z.object({ realm: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRealmClearUserCache: t.procedure.input(z.object({ realm: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRealmClientDescriptionConverter: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(ClientRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientRegistrationPolicyProviders: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(ComponentTypeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopes: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientScopes: t.procedure
    .input(
      z.object({
        realm: z.string(),
        attributes: z.any().exactOptional(),
        description: z.string().exactOptional(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        protocolMappers: z.array(ProtocolMapperRepresentationSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesId1ProtocolMappersModelsId2: t.procedure
    .input(z.object({ realm: z.string(), id1: z.string(), id2: z.string() }))
    .output(ProtocolMapperRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientScopesId1ProtocolMappersModelsId2: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id1: z.string(),
        id2: z.string(),
        config: z.any().exactOptional(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        protocolMapper: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientScopesId1ProtocolMappersModelsId2: t.procedure
    .input(z.object({ realm: z.string(), id1: z.string(), id2: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(ClientScopeRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientScopesId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        attributes: z.any().exactOptional(),
        description: z.string().exactOptional(),
        name: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        protocolMappers: z.array(ProtocolMapperRepresentationSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientScopesId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientScopesIdProtocolMappersAddModels: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        body: z.array(ProtocolMapperRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdProtocolMappersModels: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.array(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientScopesIdProtocolMappersModels: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        config: z.any().exactOptional(),
        name: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        protocolMapper: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdProtocolMappersProtocolProtocol: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), protocol: z.string() }))
    .output(z.array(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappings: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappingsClientsClient: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientScopesIdScopeMappingsClientsClient: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        client: z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientScopesIdScopeMappingsClientsClient: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        client: z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappingsClientsClientAvailable: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappingsClientsClientComposite: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappingsRealm: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientScopesIdScopeMappingsRealm: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), body: z.array(RoleRepresentationSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientScopesIdScopeMappingsRealm: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), body: z.array(RoleRepresentationSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappingsRealmAvailable: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappingsRealmComposite: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientSessionStats: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClients: t.procedure
    .input(
      z.object({
        realm: z.string(),
        clientId: z.string().exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
        search: z.boolean().exactOptional(),
        viewableOnly: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(ClientRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClients: t.procedure
    .input(
      z.object({
        realm: z.string(),
        access: z.any().exactOptional(),
        adminUrl: z.string().exactOptional(),
        alwaysDisplayInConsole: z.boolean().exactOptional(),
        attributes: z.any().exactOptional(),
        authenticationFlowBindingOverrides: z.any().exactOptional(),
        authorizationServicesEnabled: z.boolean().exactOptional(),
        authorizationSettings: ResourceServerRepresentationSchema.exactOptional(),
        baseUrl: z.string().exactOptional(),
        bearerOnly: z.boolean().exactOptional(),
        clientAuthenticatorType: z.string().exactOptional(),
        clientId: z.string().exactOptional(),
        consentRequired: z.boolean().exactOptional(),
        defaultClientScopes: z.array(z.string()).exactOptional(),
        defaultRoles: z.array(z.string()).exactOptional(),
        description: z.string().exactOptional(),
        directAccessGrantsEnabled: z.boolean().exactOptional(),
        enabled: z.boolean().exactOptional(),
        frontchannelLogout: z.boolean().exactOptional(),
        fullScopeAllowed: z.boolean().exactOptional(),
        id: z.string().exactOptional(),
        implicitFlowEnabled: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        nodeReRegistrationTimeout: z.int32().exactOptional(),
        notBefore: z.int32().exactOptional(),
        optionalClientScopes: z.array(z.string()).exactOptional(),
        origin: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        protocolMappers: z.array(ProtocolMapperRepresentationSchema).exactOptional(),
        publicClient: z.boolean().exactOptional(),
        redirectUris: z.array(z.string()).exactOptional(),
        registeredNodes: z.any().exactOptional(),
        registrationAccessToken: z.string().exactOptional(),
        rootUrl: z.string().exactOptional(),
        secret: z.string().exactOptional(),
        serviceAccountsEnabled: z.boolean().exactOptional(),
        standardFlowEnabled: z.boolean().exactOptional(),
        surrogateAuthRequired: z.boolean().exactOptional(),
        webOrigins: z.array(z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsInitialAccess: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(ClientInitialAccessPresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsInitialAccess: t.procedure
    .input(
      z.object({
        realm: z.string(),
        count: z.int32().exactOptional(),
        expiration: z.int32().exactOptional(),
      }),
    )
    .output(ClientInitialAccessPresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsInitialAccessId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsId1ProtocolMappersModelsId2: t.procedure
    .input(z.object({ realm: z.string(), id1: z.string(), id2: z.string() }))
    .output(ProtocolMapperRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsId1ProtocolMappersModelsId2: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id1: z.string(),
        id2: z.string(),
        config: z.any().exactOptional(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        protocolMapper: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsId1ProtocolMappersModelsId2: t.procedure
    .input(z.object({ realm: z.string(), id1: z.string(), id2: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(ClientRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        access: z.any().exactOptional(),
        adminUrl: z.string().exactOptional(),
        alwaysDisplayInConsole: z.boolean().exactOptional(),
        attributes: z.any().exactOptional(),
        authenticationFlowBindingOverrides: z.any().exactOptional(),
        authorizationServicesEnabled: z.boolean().exactOptional(),
        authorizationSettings: ResourceServerRepresentationSchema.exactOptional(),
        baseUrl: z.string().exactOptional(),
        bearerOnly: z.boolean().exactOptional(),
        clientAuthenticatorType: z.string().exactOptional(),
        clientId: z.string().exactOptional(),
        consentRequired: z.boolean().exactOptional(),
        defaultClientScopes: z.array(z.string()).exactOptional(),
        defaultRoles: z.array(z.string()).exactOptional(),
        description: z.string().exactOptional(),
        directAccessGrantsEnabled: z.boolean().exactOptional(),
        enabled: z.boolean().exactOptional(),
        frontchannelLogout: z.boolean().exactOptional(),
        fullScopeAllowed: z.boolean().exactOptional(),
        implicitFlowEnabled: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        nodeReRegistrationTimeout: z.int32().exactOptional(),
        notBefore: z.int32().exactOptional(),
        optionalClientScopes: z.array(z.string()).exactOptional(),
        origin: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        protocolMappers: z.array(ProtocolMapperRepresentationSchema).exactOptional(),
        publicClient: z.boolean().exactOptional(),
        redirectUris: z.array(z.string()).exactOptional(),
        registeredNodes: z.any().exactOptional(),
        registrationAccessToken: z.string().exactOptional(),
        rootUrl: z.string().exactOptional(),
        secret: z.string().exactOptional(),
        serviceAccountsEnabled: z.boolean().exactOptional(),
        standardFlowEnabled: z.boolean().exactOptional(),
        surrogateAuthRequired: z.boolean().exactOptional(),
        webOrigins: z.array(z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdCertificatesAttr: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), attr: z.string() }))
    .output(CertificateRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdCertificatesAttrDownload: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        attr: z.string(),
        format: z.string().exactOptional(),
        keyAlias: z.string().exactOptional(),
        keyPassword: z.string().exactOptional(),
        realmAlias: z.string().exactOptional(),
        realmCertificate: z.boolean().exactOptional(),
        storePassword: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdCertificatesAttrGenerate: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), attr: z.string() }))
    .output(CertificateRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdCertificatesAttrGenerateAndDownload: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        attr: z.string(),
        format: z.string().exactOptional(),
        keyAlias: z.string().exactOptional(),
        keyPassword: z.string().exactOptional(),
        realmAlias: z.string().exactOptional(),
        realmCertificate: z.boolean().exactOptional(),
        storePassword: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdCertificatesAttrUpload: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), attr: z.string() }))
    .output(CertificateRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdCertificatesAttrUploadCertificate: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), attr: z.string() }))
    .output(CertificateRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdClientSecret: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(CredentialRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdClientSecret: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(CredentialRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdDefaultClientScopes: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.array(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsIdDefaultClientScopesClientScopeId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), clientScopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdDefaultClientScopesClientScopeId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), clientScopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdEvaluateScopesGenerateExampleAccessToken: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        scope: z.string().exactOptional(),
        userId: z.string().exactOptional(),
      }),
    )
    .output(AccessTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdEvaluateScopesProtocolMappers: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), scope: z.string().exactOptional() }))
    .output(z.array(ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGranted: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        roleContainerId: z.string(),
        scope: z.string().exactOptional(),
      }),
    )
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGranted: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        roleContainerId: z.string(),
        scope: z.string().exactOptional(),
      }),
    )
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdInstallationProvidersProviderId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), providerId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdManagementPermissions: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsIdManagementPermissions: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        enabled: z.boolean().exactOptional(),
        resource: z.string().exactOptional(),
        scopePermissions: z.any().exactOptional(),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdNodes: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), body: z.any() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdNodesNode: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), node: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdOfflineSessionCount: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdOfflineSessions: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
      }),
    )
    .output(z.array(UserSessionRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdOptionalClientScopes: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.array(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsIdOptionalClientScopesClientScopeId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), clientScopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdOptionalClientScopesClientScopeId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), clientScopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdProtocolMappersAddModels: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        body: z.array(ProtocolMapperRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdProtocolMappersModels: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.array(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdProtocolMappersModels: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        config: z.any().exactOptional(),
        name: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        protocolMapper: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdProtocolMappersProtocolProtocol: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), protocol: z.string() }))
    .output(z.array(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdPushRevocation: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(GlobalRequestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdRegistrationAccessToken: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(ClientRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRoles: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        briefRepresentation: z.boolean().exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdRoles: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        attributes: z.any().exactOptional(),
        clientRole: z.boolean().exactOptional(),
        composite: z.boolean().exactOptional(),
        composites: RoleRepresentationCompositesSchema.exactOptional(),
        containerId: z.string().exactOptional(),
        description: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleName: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), 'role-name': z.string() }))
    .output(RoleRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsIdRolesRoleName: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        'role-name': z.string(),
        attributes: z.any().exactOptional(),
        clientRole: z.boolean().exactOptional(),
        composite: z.boolean().exactOptional(),
        composites: RoleRepresentationCompositesSchema.exactOptional(),
        containerId: z.string().exactOptional(),
        description: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdRolesRoleName: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), 'role-name': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleNameComposites: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), 'role-name': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdRolesRoleNameComposites: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        'role-name': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdRolesRoleNameComposites: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        'role-name': z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleNameCompositesClientsClient: t.procedure
    .input(
      z.object({ realm: z.string(), id: z.string(), 'role-name': z.string(), client: z.string() }),
    )
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleNameCompositesRealm: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), 'role-name': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleNameGroups: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        'role-name': z.string(),
        briefRepresentation: z.boolean().exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
      }),
    )
    .output(z.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleNameManagementPermissions: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), 'role-name': z.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsIdRolesRoleNameManagementPermissions: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        'role-name': z.string(),
        enabled: z.boolean().exactOptional(),
        resource: z.string().exactOptional(),
        scopePermissions: z.any().exactOptional(),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleNameUsers: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        'role-name': z.string(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
      }),
    )
    .output(z.array(UserRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappings: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappingsClientsClient: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdScopeMappingsClientsClient: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        client: z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdScopeMappingsClientsClient: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        client: z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappingsClientsClientAvailable: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappingsClientsClientComposite: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappingsRealm: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdScopeMappingsRealm: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), body: z.array(RoleRepresentationSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdScopeMappingsRealm: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), body: z.array(RoleRepresentationSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappingsRealmAvailable: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappingsRealmComposite: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdServiceAccountUser: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(UserRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdSessionCount: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdTestNodesAvailable: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(GlobalRequestResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdUserSessions: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
      }),
    )
    .output(z.array(UserSessionRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmComponents: t.procedure
    .input(
      z.object({
        realm: z.string(),
        name: z.string().exactOptional(),
        parent: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(z.array(ComponentRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmComponents: t.procedure
    .input(
      z.object({
        realm: z.string(),
        config: MultivaluedHashMapSchema.exactOptional(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        parentId: z.string().exactOptional(),
        providerId: z.string().exactOptional(),
        providerType: z.string().exactOptional(),
        subType: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmComponentsId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(ComponentRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmComponentsId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        config: MultivaluedHashMapSchema.exactOptional(),
        name: z.string().exactOptional(),
        parentId: z.string().exactOptional(),
        providerId: z.string().exactOptional(),
        providerType: z.string().exactOptional(),
        subType: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmComponentsId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmComponentsIdSubComponentTypes: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), type: z.string().exactOptional() }))
    .output(z.array(ComponentTypeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmCredentialRegistrators: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmDefaultDefaultClientScopes: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmDefaultDefaultClientScopesClientScopeId: t.procedure
    .input(z.object({ realm: z.string(), clientScopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmDefaultDefaultClientScopesClientScopeId: t.procedure
    .input(z.object({ realm: z.string(), clientScopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmDefaultGroups: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmDefaultGroupsGroupId: t.procedure
    .input(z.object({ realm: z.string(), groupId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmDefaultGroupsGroupId: t.procedure
    .input(z.object({ realm: z.string(), groupId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmDefaultOptionalClientScopes: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmDefaultOptionalClientScopesClientScopeId: t.procedure
    .input(z.object({ realm: z.string(), clientScopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmDefaultOptionalClientScopesClientScopeId: t.procedure
    .input(z.object({ realm: z.string(), clientScopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmEvents: t.procedure
    .input(
      z.object({
        realm: z.string(),
        client: z.string().exactOptional(),
        dateFrom: z.string().exactOptional(),
        dateTo: z.string().exactOptional(),
        first: z.int32().exactOptional(),
        ipAddress: z.string().exactOptional(),
        max: z.int32().exactOptional(),
        type: z.array(z.string()).exactOptional(),
        user: z.string().exactOptional(),
      }),
    )
    .output(z.array(EventRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmEvents: t.procedure.input(z.object({ realm: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRealmEventsConfig: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(RealmEventsConfigRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmEventsConfig: t.procedure
    .input(
      z.object({
        realm: z.string(),
        adminEventsDetailsEnabled: z.boolean().exactOptional(),
        adminEventsEnabled: z.boolean().exactOptional(),
        enabledEventTypes: z.array(z.string()).exactOptional(),
        eventsEnabled: z.boolean().exactOptional(),
        eventsExpiration: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        eventsListeners: z.array(z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupByPathPath: t.procedure
    .input(z.object({ realm: z.string(), path: z.string() }))
    .output(GroupRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroups: t.procedure
    .input(
      z.object({
        realm: z.string(),
        briefRepresentation: z.boolean().exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(z.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmGroups: t.procedure
    .input(
      z.object({
        realm: z.string(),
        access: z.any().exactOptional(),
        attributes: z.any().exactOptional(),
        clientRoles: z.any().exactOptional(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        path: z.string().exactOptional(),
        realmRoles: z.array(z.string()).exactOptional(),
        subGroups: z.array(GroupRepresentationSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsCount: t.procedure
    .input(
      z.object({
        realm: z.string(),
        search: z.string().exactOptional(),
        top: z.boolean().exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(GroupRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmGroupsId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        access: z.any().exactOptional(),
        attributes: z.any().exactOptional(),
        clientRoles: z.any().exactOptional(),
        name: z.string().exactOptional(),
        path: z.string().exactOptional(),
        realmRoles: z.array(z.string()).exactOptional(),
        subGroups: z.array(GroupRepresentationSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmGroupsId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmGroupsIdChildren: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        access: z.any().exactOptional(),
        attributes: z.any().exactOptional(),
        clientRoles: z.any().exactOptional(),
        name: z.string().exactOptional(),
        path: z.string().exactOptional(),
        realmRoles: z.array(z.string()).exactOptional(),
        subGroups: z.array(GroupRepresentationSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdManagementPermissions: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmGroupsIdManagementPermissions: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        enabled: z.boolean().exactOptional(),
        resource: z.string().exactOptional(),
        scopePermissions: z.any().exactOptional(),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdMembers: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        briefRepresentation: z.boolean().exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
      }),
    )
    .output(z.array(UserRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappings: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappingsClientsClient: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmGroupsIdRoleMappingsClientsClient: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        client: z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmGroupsIdRoleMappingsClientsClient: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        client: z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappingsClientsClientAvailable: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappingsClientsClientComposite: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappingsRealm: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmGroupsIdRoleMappingsRealm: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), body: z.array(RoleRepresentationSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmGroupsIdRoleMappingsRealm: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), body: z.array(RoleRepresentationSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappingsRealmAvailable: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappingsRealmComposite: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmIdentityProviderImportConfig: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstances: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(z.array(IdentityProviderRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmIdentityProviderInstances: t.procedure
    .input(
      z.object({
        realm: z.string(),
        addReadTokenRoleOnCreate: z.boolean().exactOptional(),
        alias: z.string().exactOptional(),
        config: z.any().exactOptional(),
        displayName: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        firstBrokerLoginFlowAlias: z.string().exactOptional(),
        internalId: z.string().exactOptional(),
        linkOnly: z.boolean().exactOptional(),
        postBrokerLoginFlowAlias: z.string().exactOptional(),
        providerId: z.string().exactOptional(),
        storeToken: z.boolean().exactOptional(),
        trustEmail: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstancesAlias: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string() }))
    .output(IdentityProviderRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmIdentityProviderInstancesAlias: t.procedure
    .input(
      z.object({
        realm: z.string(),
        alias: z.string(),
        addReadTokenRoleOnCreate: z.boolean().exactOptional(),
        config: z.any().exactOptional(),
        displayName: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        firstBrokerLoginFlowAlias: z.string().exactOptional(),
        internalId: z.string().exactOptional(),
        linkOnly: z.boolean().exactOptional(),
        postBrokerLoginFlowAlias: z.string().exactOptional(),
        providerId: z.string().exactOptional(),
        storeToken: z.boolean().exactOptional(),
        trustEmail: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmIdentityProviderInstancesAlias: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstancesAliasExport: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string(), format: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstancesAliasManagementPermissions: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmIdentityProviderInstancesAliasManagementPermissions: t.procedure
    .input(
      z.object({
        realm: z.string(),
        alias: z.string(),
        enabled: z.boolean().exactOptional(),
        resource: z.string().exactOptional(),
        scopePermissions: z.any().exactOptional(),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstancesAliasMapperTypes: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstancesAliasMappers: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string() }))
    .output(z.array(IdentityProviderMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmIdentityProviderInstancesAliasMappers: t.procedure
    .input(
      z.object({
        realm: z.string(),
        alias: z.string(),
        config: z.any().exactOptional(),
        id: z.string().exactOptional(),
        identityProviderAlias: z.string().exactOptional(),
        identityProviderMapper: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstancesAliasMappersId: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string(), id: z.string() }))
    .output(IdentityProviderMapperRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmIdentityProviderInstancesAliasMappersId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        alias: z.string(),
        id: z.string(),
        config: z.any().exactOptional(),
        identityProviderAlias: z.string().exactOptional(),
        identityProviderMapper: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmIdentityProviderInstancesAliasMappersId: t.procedure
    .input(z.object({ realm: z.string(), alias: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderProvidersProviderId: t.procedure
    .input(z.object({ realm: z.string(), provider_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmKeys: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(KeysMetadataRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmLogoutAll: t.procedure.input(z.object({ realm: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRealmPartialExport: t.procedure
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
  postRealmPartialImport: t.procedure
    .input(
      z.object({
        realm: z.string(),
        clients: z.array(ClientRepresentationSchema).exactOptional(),
        groups: z.array(GroupRepresentationSchema).exactOptional(),
        identityProviders: z.array(IdentityProviderRepresentationSchema).exactOptional(),
        ifResourceExists: z.string().exactOptional(),
        policy: z.enum(['SKIP', 'OVERWRITE', 'FAIL']).exactOptional(),
        roles: RolesRepresentationSchema.exactOptional(),
        users: z.array(UserRepresentationSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmPushRevocation: t.procedure.input(z.object({ realm: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRealmRoles: t.procedure
    .input(
      z.object({
        realm: z.string(),
        briefRepresentation: z.boolean().exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmRoles: t.procedure
    .input(
      z.object({
        realm: z.string(),
        attributes: z.any().exactOptional(),
        clientRole: z.boolean().exactOptional(),
        composite: z.boolean().exactOptional(),
        composites: RoleRepresentationCompositesSchema.exactOptional(),
        containerId: z.string().exactOptional(),
        description: z.string().exactOptional(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesByIdRoleId: t.procedure
    .input(z.object({ realm: z.string(), 'role-id': z.string() }))
    .output(RoleRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmRolesByIdRoleId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'role-id': z.string(),
        attributes: z.any().exactOptional(),
        clientRole: z.boolean().exactOptional(),
        composite: z.boolean().exactOptional(),
        composites: RoleRepresentationCompositesSchema.exactOptional(),
        containerId: z.string().exactOptional(),
        description: z.string().exactOptional(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmRolesByIdRoleId: t.procedure
    .input(z.object({ realm: z.string(), 'role-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesByIdRoleIdComposites: t.procedure
    .input(z.object({ realm: z.string(), 'role-id': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmRolesByIdRoleIdComposites: t.procedure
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
  deleteRealmRolesByIdRoleIdComposites: t.procedure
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
  getRealmRolesByIdRoleIdCompositesClientsClient: t.procedure
    .input(z.object({ realm: z.string(), 'role-id': z.string(), client: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesByIdRoleIdCompositesRealm: t.procedure
    .input(z.object({ realm: z.string(), 'role-id': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesByIdRoleIdManagementPermissions: t.procedure
    .input(z.object({ realm: z.string(), 'role-id': z.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmRolesByIdRoleIdManagementPermissions: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'role-id': z.string(),
        enabled: z.boolean().exactOptional(),
        resource: z.string().exactOptional(),
        scopePermissions: z.any().exactOptional(),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesRoleName: t.procedure
    .input(z.object({ realm: z.string(), 'role-name': z.string() }))
    .output(RoleRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmRolesRoleName: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'role-name': z.string(),
        attributes: z.any().exactOptional(),
        clientRole: z.boolean().exactOptional(),
        composite: z.boolean().exactOptional(),
        composites: RoleRepresentationCompositesSchema.exactOptional(),
        containerId: z.string().exactOptional(),
        description: z.string().exactOptional(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmRolesRoleName: t.procedure
    .input(z.object({ realm: z.string(), 'role-name': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesRoleNameComposites: t.procedure
    .input(z.object({ realm: z.string(), 'role-name': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmRolesRoleNameComposites: t.procedure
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
  deleteRealmRolesRoleNameComposites: t.procedure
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
  getRealmRolesRoleNameCompositesClientsClient: t.procedure
    .input(z.object({ realm: z.string(), 'role-name': z.string(), client: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesRoleNameCompositesRealm: t.procedure
    .input(z.object({ realm: z.string(), 'role-name': z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesRoleNameGroups: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'role-name': z.string(),
        briefRepresentation: z.boolean().exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
      }),
    )
    .output(z.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesRoleNameManagementPermissions: t.procedure
    .input(z.object({ realm: z.string(), 'role-name': z.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmRolesRoleNameManagementPermissions: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'role-name': z.string(),
        enabled: z.boolean().exactOptional(),
        resource: z.string().exactOptional(),
        scopePermissions: z.any().exactOptional(),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesRoleNameUsers: t.procedure
    .input(
      z.object({
        realm: z.string(),
        'role-name': z.string(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
      }),
    )
    .output(z.array(UserRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmSessionsSession: t.procedure
    .input(z.object({ realm: z.string(), session: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmTestLDAPConnection: t.procedure
    .input(
      z.object({
        realm: z.string(),
        action: z.string().exactOptional(),
        bindCredential: z.string().exactOptional(),
        bindDn: z.string().exactOptional(),
        componentId: z.string().exactOptional(),
        connectionTimeout: z.string().exactOptional(),
        connectionUrl: z.string().exactOptional(),
        startTls: z.string().exactOptional(),
        useTruststoreSpi: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmTestSMTPConnection: t.procedure
    .input(z.object({ realm: z.string(), body: z.any() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUserStorageIdName: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUserStorageIdRemoveImportedUsers: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUserStorageIdSync: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), action: z.string().exactOptional() }))
    .output(SynchronizationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUserStorageIdUnlinkUsers: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUserStorageParentIdMappersIdSync: t.procedure
    .input(
      z.object({
        realm: z.string(),
        parentId: z.string(),
        id: z.string(),
        direction: z.string().exactOptional(),
      }),
    )
    .output(SynchronizationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsers: t.procedure
    .input(
      z.object({
        realm: z.string(),
        briefRepresentation: z.boolean().exactOptional(),
        email: z.string().exactOptional(),
        first: z.int32().exactOptional(),
        firstName: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
        max: z.int32().exactOptional(),
        search: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .output(z.array(UserRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsers: t.procedure
    .input(
      z.object({
        realm: z.string(),
        access: z.any().exactOptional(),
        attributes: z.any().exactOptional(),
        clientConsents: z.array(UserConsentRepresentationSchema).exactOptional(),
        clientRoles: z.any().exactOptional(),
        createdTimestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        credentials: z.array(CredentialRepresentationSchema).exactOptional(),
        disableableCredentialTypes: z.array(z.string()).exactOptional(),
        email: z.string().exactOptional(),
        emailVerified: z.boolean().exactOptional(),
        enabled: z.boolean().exactOptional(),
        federatedIdentities: z.array(FederatedIdentityRepresentationSchema).exactOptional(),
        federationLink: z.string().exactOptional(),
        firstName: z.string().exactOptional(),
        groups: z.array(z.string()).exactOptional(),
        id: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
        notBefore: z.int32().exactOptional(),
        origin: z.string().exactOptional(),
        realmRoles: z.array(z.string()).exactOptional(),
        requiredActions: z.array(z.string()).exactOptional(),
        self: z.string().exactOptional(),
        serviceAccountClientId: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersManagementPermissions: t.procedure
    .input(z.object({ realm: z.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersManagementPermissions: t.procedure
    .input(
      z.object({
        realm: z.string(),
        enabled: z.boolean().exactOptional(),
        resource: z.string().exactOptional(),
        scopePermissions: z.any().exactOptional(),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersCount: t.procedure
    .input(
      z.object({
        realm: z.string(),
        email: z.string().exactOptional(),
        firstName: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
        search: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .output(z.int32())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(UserRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        access: z.any().exactOptional(),
        attributes: z.any().exactOptional(),
        clientConsents: z.array(UserConsentRepresentationSchema).exactOptional(),
        clientRoles: z.any().exactOptional(),
        createdTimestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        credentials: z.array(CredentialRepresentationSchema).exactOptional(),
        disableableCredentialTypes: z.array(z.string()).exactOptional(),
        email: z.string().exactOptional(),
        emailVerified: z.boolean().exactOptional(),
        enabled: z.boolean().exactOptional(),
        federatedIdentities: z.array(FederatedIdentityRepresentationSchema).exactOptional(),
        federationLink: z.string().exactOptional(),
        firstName: z.string().exactOptional(),
        groups: z.array(z.string()).exactOptional(),
        lastName: z.string().exactOptional(),
        notBefore: z.int32().exactOptional(),
        origin: z.string().exactOptional(),
        realmRoles: z.array(z.string()).exactOptional(),
        requiredActions: z.array(z.string()).exactOptional(),
        self: z.string().exactOptional(),
        serviceAccountClientId: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdConfiguredUserStorageCredentialTypes: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdConsents: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.array(z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersIdConsentsClient: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdCredentials: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.array(CredentialRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersIdCredentialsCredentialId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), credentialId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdCredentialsCredentialIdMoveAfterNewPreviousCredentialId: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        credentialId: z.string(),
        newPreviousCredentialId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdCredentialsCredentialIdMoveToFirst: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), credentialId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersIdCredentialsCredentialIdUserLabel: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), credentialId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersIdDisableCredentialTypes: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), body: z.array(z.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersIdExecuteActionsEmail: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        client_id: z.string().exactOptional(),
        lifespan: z.int32().exactOptional(),
        redirect_uri: z.string().exactOptional(),
        body: z.array(z.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdFederatedIdentity: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.array(FederatedIdentityRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdFederatedIdentityProvider: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        provider: z.string(),
        identityProvider: z.string().exactOptional(),
        userId: z.string().exactOptional(),
        userName: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersIdFederatedIdentityProvider: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), provider: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdGroups: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        briefRepresentation: z.boolean().exactOptional(),
        first: z.int32().exactOptional(),
        max: z.int32().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(z.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdGroupsCount: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), search: z.string().exactOptional() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersIdGroupsGroupId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), groupId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersIdGroupsGroupId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), groupId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdImpersonation: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdLogout: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdOfflineSessionsClientId: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), clientId: z.string() }))
    .output(z.array(UserSessionRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersIdResetPassword: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        createdDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        credentialData: z.string().exactOptional(),
        priority: z.int32().exactOptional(),
        secretData: z.string().exactOptional(),
        temporary: z.boolean().exactOptional(),
        type: z.string().exactOptional(),
        userLabel: z.string().exactOptional(),
        value: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappings: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappingsClientsClient: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdRoleMappingsClientsClient: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        client: z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersIdRoleMappingsClientsClient: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        client: z.string(),
        body: z.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappingsClientsClientAvailable: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappingsClientsClientComposite: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappingsRealm: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdRoleMappingsRealm: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), body: z.array(RoleRepresentationSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersIdRoleMappingsRealm: t.procedure
    .input(z.object({ realm: z.string(), id: z.string(), body: z.array(RoleRepresentationSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappingsRealmAvailable: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappingsRealmComposite: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersIdSendVerifyEmail: t.procedure
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        client_id: z.string().exactOptional(),
        redirect_uri: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdSessions: t.procedure
    .input(z.object({ realm: z.string(), id: z.string() }))
    .output(z.array(UserSessionRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
