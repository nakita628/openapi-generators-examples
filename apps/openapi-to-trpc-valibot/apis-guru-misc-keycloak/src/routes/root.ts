import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ id: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealm: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(RealmRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealm: t.procedure
    .input(
      v.object({
        realm: v.string(),
        accessCodeLifespan: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        accessCodeLifespanLogin: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        accessCodeLifespanUserAction: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        accessTokenLifespan: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        accessTokenLifespanForImplicitFlow: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        accountTheme: v.optional(v.string()),
        actionTokenGeneratedByAdminLifespan: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        actionTokenGeneratedByUserLifespan: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        adminEventsDetailsEnabled: v.optional(v.boolean()),
        adminEventsEnabled: v.optional(v.boolean()),
        adminTheme: v.optional(v.string()),
        attributes: v.optional(v.any()),
        authenticationFlows: v.optional(v.array(AuthenticationFlowRepresentationSchema)),
        authenticatorConfig: v.optional(v.array(AuthenticatorConfigRepresentationSchema)),
        browserFlow: v.optional(v.string()),
        browserSecurityHeaders: v.optional(v.any()),
        bruteForceProtected: v.optional(v.boolean()),
        clientAuthenticationFlow: v.optional(v.string()),
        clientScopeMappings: v.optional(v.any()),
        clientScopes: v.optional(v.array(ClientScopeRepresentationSchema)),
        clientSessionIdleTimeout: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        clientSessionMaxLifespan: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        clients: v.optional(v.array(ClientRepresentationSchema)),
        components: v.optional(MultivaluedHashMapSchema),
        defaultDefaultClientScopes: v.optional(v.array(v.string())),
        defaultGroups: v.optional(v.array(v.string())),
        defaultLocale: v.optional(v.string()),
        defaultOptionalClientScopes: v.optional(v.array(v.string())),
        defaultRoles: v.optional(v.array(v.string())),
        defaultSignatureAlgorithm: v.optional(v.string()),
        directGrantFlow: v.optional(v.string()),
        displayName: v.optional(v.string()),
        displayNameHtml: v.optional(v.string()),
        dockerAuthenticationFlow: v.optional(v.string()),
        duplicateEmailsAllowed: v.optional(v.boolean()),
        editUsernameAllowed: v.optional(v.boolean()),
        emailTheme: v.optional(v.string()),
        enabled: v.optional(v.boolean()),
        enabledEventTypes: v.optional(v.array(v.string())),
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
        failureFactor: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        federatedUsers: v.optional(v.array(UserRepresentationSchema)),
        groups: v.optional(v.array(GroupRepresentationSchema)),
        id: v.optional(v.string()),
        identityProviderMappers: v.optional(v.array(IdentityProviderMapperRepresentationSchema)),
        identityProviders: v.optional(v.array(IdentityProviderRepresentationSchema)),
        internationalizationEnabled: v.optional(v.boolean()),
        keycloakVersion: v.optional(v.string()),
        loginTheme: v.optional(v.string()),
        loginWithEmailAllowed: v.optional(v.boolean()),
        maxDeltaTimeSeconds: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        maxFailureWaitSeconds: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        minimumQuickLoginWaitSeconds: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        notBefore: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        offlineSessionIdleTimeout: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        offlineSessionMaxLifespan: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        offlineSessionMaxLifespanEnabled: v.optional(v.boolean()),
        otpPolicyAlgorithm: v.optional(v.string()),
        otpPolicyDigits: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        otpPolicyInitialCounter: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        otpPolicyLookAheadWindow: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        otpPolicyPeriod: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        otpPolicyType: v.optional(v.string()),
        otpSupportedApplications: v.optional(v.array(v.string())),
        passwordPolicy: v.optional(v.string()),
        permanentLockout: v.optional(v.boolean()),
        protocolMappers: v.optional(v.array(ProtocolMapperRepresentationSchema)),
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
        refreshTokenMaxReuse: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        registrationAllowed: v.optional(v.boolean()),
        registrationEmailAsUsername: v.optional(v.boolean()),
        registrationFlow: v.optional(v.string()),
        rememberMe: v.optional(v.boolean()),
        requiredActions: v.optional(v.array(RequiredActionProviderRepresentationSchema)),
        resetCredentialsFlow: v.optional(v.string()),
        resetPasswordAllowed: v.optional(v.boolean()),
        revokeRefreshToken: v.optional(v.boolean()),
        roles: v.optional(RolesRepresentationSchema),
        scopeMappings: v.optional(v.array(ScopeMappingRepresentationSchema)),
        smtpServer: v.optional(v.any()),
        sslRequired: v.optional(v.string()),
        ssoSessionIdleTimeout: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        ssoSessionIdleTimeoutRememberMe: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        ssoSessionMaxLifespan: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        ssoSessionMaxLifespanRememberMe: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        supportedLocales: v.optional(v.array(v.string())),
        userFederationMappers: v.optional(v.array(UserFederationMapperRepresentationSchema)),
        userFederationProviders: v.optional(v.array(UserFederationProviderRepresentationSchema)),
        userManagedAccessAllowed: v.optional(v.boolean()),
        users: v.optional(v.array(UserRepresentationSchema)),
        verifyEmail: v.optional(v.boolean()),
        waitIncrementSeconds: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        webAuthnPolicyAcceptableAaguids: v.optional(v.array(v.string())),
        webAuthnPolicyAttestationConveyancePreference: v.optional(v.string()),
        webAuthnPolicyAuthenticatorAttachment: v.optional(v.string()),
        webAuthnPolicyAvoidSameAuthenticatorRegister: v.optional(v.boolean()),
        webAuthnPolicyCreateTimeout: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        webAuthnPolicyPasswordlessAcceptableAaguids: v.optional(v.array(v.string())),
        webAuthnPolicyPasswordlessAttestationConveyancePreference: v.optional(v.string()),
        webAuthnPolicyPasswordlessAuthenticatorAttachment: v.optional(v.string()),
        webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister: v.optional(v.boolean()),
        webAuthnPolicyPasswordlessCreateTimeout: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        webAuthnPolicyPasswordlessRequireResidentKey: v.optional(v.string()),
        webAuthnPolicyPasswordlessRpEntityName: v.optional(v.string()),
        webAuthnPolicyPasswordlessRpId: v.optional(v.string()),
        webAuthnPolicyPasswordlessSignatureAlgorithms: v.optional(v.array(v.string())),
        webAuthnPolicyPasswordlessUserVerificationRequirement: v.optional(v.string()),
        webAuthnPolicyRequireResidentKey: v.optional(v.string()),
        webAuthnPolicyRpEntityName: v.optional(v.string()),
        webAuthnPolicyRpId: v.optional(v.string()),
        webAuthnPolicySignatureAlgorithms: v.optional(v.array(v.string())),
        webAuthnPolicyUserVerificationRequirement: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealm: t.procedure.input(v.object({ realm: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRealmAdminEvents: t.procedure
    .input(
      v.object({
        realm: v.string(),
        authClient: v.optional(v.string()),
        authIpAddress: v.optional(v.string()),
        authRealm: v.optional(v.string()),
        authUser: v.optional(v.string()),
        dateFrom: v.optional(v.string()),
        dateTo: v.optional(v.string()),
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
  deleteRealmAdminEvents: t.procedure.input(v.object({ realm: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteRealmAttackDetectionBruteForceUsers: t.procedure
    .input(v.object({ realm: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAttackDetectionBruteForceUsersUserId: t.procedure
    .input(v.object({ realm: v.string(), userId: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmAttackDetectionBruteForceUsersUserId: t.procedure
    .input(v.object({ realm: v.string(), userId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationAuthenticatorProviders: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationClientAuthenticatorProviders: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationConfigDescriptionProviderId: t.procedure
    .input(v.object({ realm: v.string(), providerId: v.string() }))
    .output(AuthenticatorConfigInfoRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationConfigId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(AuthenticatorConfigRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmAuthenticationConfigId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        alias: v.optional(v.string()),
        config: v.optional(v.any()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmAuthenticationConfigId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationExecutions: t.procedure
    .input(
      v.object({
        realm: v.string(),
        authenticator: v.optional(v.string()),
        authenticatorConfig: v.optional(v.string()),
        authenticatorFlow: v.optional(v.boolean()),
        autheticatorFlow: v.optional(v.boolean()),
        flowId: v.optional(v.string()),
        id: v.optional(v.string()),
        parentFlow: v.optional(v.string()),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        requirement: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationExecutionsExecutionId: t.procedure
    .input(v.object({ realm: v.string(), executionId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmAuthenticationExecutionsExecutionId: t.procedure
    .input(v.object({ realm: v.string(), executionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationExecutionsExecutionIdConfig: t.procedure
    .input(
      v.object({
        realm: v.string(),
        executionId: v.string(),
        alias: v.optional(v.string()),
        config: v.optional(v.any()),
        id: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationExecutionsExecutionIdLowerPriority: t.procedure
    .input(v.object({ realm: v.string(), executionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationExecutionsExecutionIdRaisePriority: t.procedure
    .input(v.object({ realm: v.string(), executionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationFlows: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(AuthenticationFlowRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationFlows: t.procedure
    .input(
      v.object({
        realm: v.string(),
        alias: v.optional(v.string()),
        authenticationExecutions: v.optional(
          v.array(AuthenticationExecutionExportRepresentationSchema),
        ),
        builtIn: v.optional(v.boolean()),
        description: v.optional(v.string()),
        id: v.optional(v.string()),
        providerId: v.optional(v.string()),
        topLevel: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationFlowsFlowAliasCopy: t.procedure
    .input(v.object({ realm: v.string(), flowAlias: v.string(), body: v.any() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationFlowsFlowAliasExecutions: t.procedure
    .input(v.object({ realm: v.string(), flowAlias: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmAuthenticationFlowsFlowAliasExecutions: t.procedure
    .input(
      v.object({
        realm: v.string(),
        flowAlias: v.string(),
        alias: v.optional(v.string()),
        authenticationConfig: v.optional(v.string()),
        authenticationFlow: v.optional(v.boolean()),
        configurable: v.optional(v.boolean()),
        displayName: v.optional(v.string()),
        flowId: v.optional(v.string()),
        id: v.optional(v.string()),
        index: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        level: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        providerId: v.optional(v.string()),
        requirement: v.optional(v.string()),
        requirementChoices: v.optional(v.array(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationFlowsFlowAliasExecutionsExecution: t.procedure
    .input(v.object({ realm: v.string(), flowAlias: v.string(), body: v.any() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationFlowsFlowAliasExecutionsFlow: t.procedure
    .input(v.object({ realm: v.string(), flowAlias: v.string(), body: v.any() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationFlowsId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(AuthenticationFlowRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmAuthenticationFlowsId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        alias: v.optional(v.string()),
        authenticationExecutions: v.optional(
          v.array(AuthenticationExecutionExportRepresentationSchema),
        ),
        builtIn: v.optional(v.boolean()),
        description: v.optional(v.string()),
        providerId: v.optional(v.string()),
        topLevel: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmAuthenticationFlowsId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationFormActionProviders: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationFormProviders: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationPerClientConfigDescription: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationRegisterRequiredAction: t.procedure
    .input(v.object({ realm: v.string(), body: v.any() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationRequiredActions: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(RequiredActionProviderRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationRequiredActionsAlias: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string() }))
    .output(RequiredActionProviderRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmAuthenticationRequiredActionsAlias: t.procedure
    .input(
      v.object({
        realm: v.string(),
        alias: v.string(),
        config: v.optional(v.any()),
        defaultAction: v.optional(v.boolean()),
        enabled: v.optional(v.boolean()),
        name: v.optional(v.string()),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        providerId: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmAuthenticationRequiredActionsAlias: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationRequiredActionsAliasLowerPriority: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationRequiredActionsAliasRaisePriority: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationUnregisteredRequiredActions: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClearKeysCache: t.procedure.input(v.object({ realm: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRealmClearRealmCache: t.procedure.input(v.object({ realm: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRealmClearUserCache: t.procedure.input(v.object({ realm: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRealmClientDescriptionConverter: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(ClientRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientRegistrationPolicyProviders: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(ComponentTypeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopes: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientScopes: t.procedure
    .input(
      v.object({
        realm: v.string(),
        attributes: v.optional(v.any()),
        description: v.optional(v.string()),
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        protocol: v.optional(v.string()),
        protocolMappers: v.optional(v.array(ProtocolMapperRepresentationSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesId1ProtocolMappersModelsId2: t.procedure
    .input(v.object({ realm: v.string(), id1: v.string(), id2: v.string() }))
    .output(ProtocolMapperRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientScopesId1ProtocolMappersModelsId2: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id1: v.string(),
        id2: v.string(),
        config: v.optional(v.any()),
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        protocol: v.optional(v.string()),
        protocolMapper: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientScopesId1ProtocolMappersModelsId2: t.procedure
    .input(v.object({ realm: v.string(), id1: v.string(), id2: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(ClientScopeRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientScopesId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        attributes: v.optional(v.any()),
        description: v.optional(v.string()),
        name: v.optional(v.string()),
        protocol: v.optional(v.string()),
        protocolMappers: v.optional(v.array(ProtocolMapperRepresentationSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientScopesId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientScopesIdProtocolMappersAddModels: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        body: v.array(ProtocolMapperRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdProtocolMappersModels: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.array(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientScopesIdProtocolMappersModels: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        config: v.optional(v.any()),
        name: v.optional(v.string()),
        protocol: v.optional(v.string()),
        protocolMapper: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdProtocolMappersProtocolProtocol: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), protocol: v.string() }))
    .output(v.array(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappings: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappingsClientsClient: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientScopesIdScopeMappingsClientsClient: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        client: v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientScopesIdScopeMappingsClientsClient: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        client: v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappingsClientsClientAvailable: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappingsClientsClientComposite: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappingsRealm: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientScopesIdScopeMappingsRealm: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), body: v.array(RoleRepresentationSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientScopesIdScopeMappingsRealm: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), body: v.array(RoleRepresentationSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappingsRealmAvailable: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappingsRealmComposite: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientSessionStats: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClients: t.procedure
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
        search: v.optional(v.boolean()),
        viewableOnly: v.optional(v.boolean()),
      }),
    )
    .output(v.array(ClientRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClients: t.procedure
    .input(
      v.object({
        realm: v.string(),
        access: v.optional(v.any()),
        adminUrl: v.optional(v.string()),
        alwaysDisplayInConsole: v.optional(v.boolean()),
        attributes: v.optional(v.any()),
        authenticationFlowBindingOverrides: v.optional(v.any()),
        authorizationServicesEnabled: v.optional(v.boolean()),
        authorizationSettings: v.optional(ResourceServerRepresentationSchema),
        baseUrl: v.optional(v.string()),
        bearerOnly: v.optional(v.boolean()),
        clientAuthenticatorType: v.optional(v.string()),
        clientId: v.optional(v.string()),
        consentRequired: v.optional(v.boolean()),
        defaultClientScopes: v.optional(v.array(v.string())),
        defaultRoles: v.optional(v.array(v.string())),
        description: v.optional(v.string()),
        directAccessGrantsEnabled: v.optional(v.boolean()),
        enabled: v.optional(v.boolean()),
        frontchannelLogout: v.optional(v.boolean()),
        fullScopeAllowed: v.optional(v.boolean()),
        id: v.optional(v.string()),
        implicitFlowEnabled: v.optional(v.boolean()),
        name: v.optional(v.string()),
        nodeReRegistrationTimeout: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        notBefore: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        optionalClientScopes: v.optional(v.array(v.string())),
        origin: v.optional(v.string()),
        protocol: v.optional(v.string()),
        protocolMappers: v.optional(v.array(ProtocolMapperRepresentationSchema)),
        publicClient: v.optional(v.boolean()),
        redirectUris: v.optional(v.array(v.string())),
        registeredNodes: v.optional(v.any()),
        registrationAccessToken: v.optional(v.string()),
        rootUrl: v.optional(v.string()),
        secret: v.optional(v.string()),
        serviceAccountsEnabled: v.optional(v.boolean()),
        standardFlowEnabled: v.optional(v.boolean()),
        surrogateAuthRequired: v.optional(v.boolean()),
        webOrigins: v.optional(v.array(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsInitialAccess: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(ClientInitialAccessPresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsInitialAccess: t.procedure
    .input(
      v.object({
        realm: v.string(),
        count: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        expiration: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(ClientInitialAccessPresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsInitialAccessId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsId1ProtocolMappersModelsId2: t.procedure
    .input(v.object({ realm: v.string(), id1: v.string(), id2: v.string() }))
    .output(ProtocolMapperRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsId1ProtocolMappersModelsId2: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id1: v.string(),
        id2: v.string(),
        config: v.optional(v.any()),
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        protocol: v.optional(v.string()),
        protocolMapper: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsId1ProtocolMappersModelsId2: t.procedure
    .input(v.object({ realm: v.string(), id1: v.string(), id2: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(ClientRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        access: v.optional(v.any()),
        adminUrl: v.optional(v.string()),
        alwaysDisplayInConsole: v.optional(v.boolean()),
        attributes: v.optional(v.any()),
        authenticationFlowBindingOverrides: v.optional(v.any()),
        authorizationServicesEnabled: v.optional(v.boolean()),
        authorizationSettings: v.optional(ResourceServerRepresentationSchema),
        baseUrl: v.optional(v.string()),
        bearerOnly: v.optional(v.boolean()),
        clientAuthenticatorType: v.optional(v.string()),
        clientId: v.optional(v.string()),
        consentRequired: v.optional(v.boolean()),
        defaultClientScopes: v.optional(v.array(v.string())),
        defaultRoles: v.optional(v.array(v.string())),
        description: v.optional(v.string()),
        directAccessGrantsEnabled: v.optional(v.boolean()),
        enabled: v.optional(v.boolean()),
        frontchannelLogout: v.optional(v.boolean()),
        fullScopeAllowed: v.optional(v.boolean()),
        implicitFlowEnabled: v.optional(v.boolean()),
        name: v.optional(v.string()),
        nodeReRegistrationTimeout: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        notBefore: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        optionalClientScopes: v.optional(v.array(v.string())),
        origin: v.optional(v.string()),
        protocol: v.optional(v.string()),
        protocolMappers: v.optional(v.array(ProtocolMapperRepresentationSchema)),
        publicClient: v.optional(v.boolean()),
        redirectUris: v.optional(v.array(v.string())),
        registeredNodes: v.optional(v.any()),
        registrationAccessToken: v.optional(v.string()),
        rootUrl: v.optional(v.string()),
        secret: v.optional(v.string()),
        serviceAccountsEnabled: v.optional(v.boolean()),
        standardFlowEnabled: v.optional(v.boolean()),
        surrogateAuthRequired: v.optional(v.boolean()),
        webOrigins: v.optional(v.array(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdCertificatesAttr: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), attr: v.string() }))
    .output(CertificateRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdCertificatesAttrDownload: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        attr: v.string(),
        format: v.optional(v.string()),
        keyAlias: v.optional(v.string()),
        keyPassword: v.optional(v.string()),
        realmAlias: v.optional(v.string()),
        realmCertificate: v.optional(v.boolean()),
        storePassword: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdCertificatesAttrGenerate: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), attr: v.string() }))
    .output(CertificateRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdCertificatesAttrGenerateAndDownload: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        attr: v.string(),
        format: v.optional(v.string()),
        keyAlias: v.optional(v.string()),
        keyPassword: v.optional(v.string()),
        realmAlias: v.optional(v.string()),
        realmCertificate: v.optional(v.boolean()),
        storePassword: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdCertificatesAttrUpload: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), attr: v.string() }))
    .output(CertificateRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdCertificatesAttrUploadCertificate: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), attr: v.string() }))
    .output(CertificateRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdClientSecret: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(CredentialRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdClientSecret: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(CredentialRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdDefaultClientScopes: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.array(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsIdDefaultClientScopesClientScopeId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), clientScopeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdDefaultClientScopesClientScopeId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), clientScopeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdEvaluateScopesGenerateExampleAccessToken: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        scope: v.optional(v.string()),
        userId: v.optional(v.string()),
      }),
    )
    .output(AccessTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdEvaluateScopesProtocolMappers: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), scope: v.optional(v.string()) }))
    .output(v.array(ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGranted: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        roleContainerId: v.string(),
        scope: v.optional(v.string()),
      }),
    )
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGranted: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        roleContainerId: v.string(),
        scope: v.optional(v.string()),
      }),
    )
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdInstallationProvidersProviderId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), providerId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdManagementPermissions: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsIdManagementPermissions: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        enabled: v.optional(v.boolean()),
        resource: v.optional(v.string()),
        scopePermissions: v.optional(v.any()),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdNodes: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), body: v.any() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdNodesNode: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), node: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdOfflineSessionCount: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdOfflineSessions: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(UserSessionRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdOptionalClientScopes: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.array(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsIdOptionalClientScopesClientScopeId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), clientScopeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdOptionalClientScopesClientScopeId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), clientScopeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdProtocolMappersAddModels: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        body: v.array(ProtocolMapperRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdProtocolMappersModels: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.array(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdProtocolMappersModels: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        config: v.optional(v.any()),
        name: v.optional(v.string()),
        protocol: v.optional(v.string()),
        protocolMapper: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdProtocolMappersProtocolProtocol: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), protocol: v.string() }))
    .output(v.array(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdPushRevocation: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(GlobalRequestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdRegistrationAccessToken: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(ClientRepresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRoles: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        briefRepresentation: v.optional(v.boolean()),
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
  postRealmClientsIdRoles: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        attributes: v.optional(v.any()),
        clientRole: v.optional(v.boolean()),
        composite: v.optional(v.boolean()),
        composites: v.optional(RoleRepresentationCompositesSchema),
        containerId: v.optional(v.string()),
        description: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleName: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() }))
    .output(RoleRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsIdRolesRoleName: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        'role-name': v.string(),
        attributes: v.optional(v.any()),
        clientRole: v.optional(v.boolean()),
        composite: v.optional(v.boolean()),
        composites: v.optional(RoleRepresentationCompositesSchema),
        containerId: v.optional(v.string()),
        description: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdRolesRoleName: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleNameComposites: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdRolesRoleNameComposites: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        'role-name': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdRolesRoleNameComposites: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        'role-name': v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleNameCompositesClientsClient: t.procedure
    .input(
      v.object({ realm: v.string(), id: v.string(), 'role-name': v.string(), client: v.string() }),
    )
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleNameCompositesRealm: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleNameGroups: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        'role-name': v.string(),
        briefRepresentation: v.optional(v.boolean()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleNameManagementPermissions: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsIdRolesRoleNameManagementPermissions: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        'role-name': v.string(),
        enabled: v.optional(v.boolean()),
        resource: v.optional(v.string()),
        scopePermissions: v.optional(v.any()),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleNameUsers: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        'role-name': v.string(),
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
  getRealmClientsIdScopeMappings: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappingsClientsClient: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdScopeMappingsClientsClient: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        client: v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdScopeMappingsClientsClient: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        client: v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappingsClientsClientAvailable: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappingsClientsClientComposite: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappingsRealm: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdScopeMappingsRealm: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), body: v.array(RoleRepresentationSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdScopeMappingsRealm: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), body: v.array(RoleRepresentationSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappingsRealmAvailable: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappingsRealmComposite: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdServiceAccountUser: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(UserRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdSessionCount: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdTestNodesAvailable: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(GlobalRequestResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdUserSessions: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(UserSessionRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmComponents: t.procedure
    .input(
      v.object({
        realm: v.string(),
        name: v.optional(v.string()),
        parent: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    )
    .output(v.array(ComponentRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmComponents: t.procedure
    .input(
      v.object({
        realm: v.string(),
        config: v.optional(MultivaluedHashMapSchema),
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        parentId: v.optional(v.string()),
        providerId: v.optional(v.string()),
        providerType: v.optional(v.string()),
        subType: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmComponentsId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(ComponentRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmComponentsId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        config: v.optional(MultivaluedHashMapSchema),
        name: v.optional(v.string()),
        parentId: v.optional(v.string()),
        providerId: v.optional(v.string()),
        providerType: v.optional(v.string()),
        subType: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmComponentsId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmComponentsIdSubComponentTypes: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), type: v.optional(v.string()) }))
    .output(v.array(ComponentTypeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmCredentialRegistrators: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmDefaultDefaultClientScopes: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmDefaultDefaultClientScopesClientScopeId: t.procedure
    .input(v.object({ realm: v.string(), clientScopeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmDefaultDefaultClientScopesClientScopeId: t.procedure
    .input(v.object({ realm: v.string(), clientScopeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmDefaultGroups: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmDefaultGroupsGroupId: t.procedure
    .input(v.object({ realm: v.string(), groupId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmDefaultGroupsGroupId: t.procedure
    .input(v.object({ realm: v.string(), groupId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmDefaultOptionalClientScopes: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmDefaultOptionalClientScopesClientScopeId: t.procedure
    .input(v.object({ realm: v.string(), clientScopeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmDefaultOptionalClientScopesClientScopeId: t.procedure
    .input(v.object({ realm: v.string(), clientScopeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmEvents: t.procedure
    .input(
      v.object({
        realm: v.string(),
        client: v.optional(v.string()),
        dateFrom: v.optional(v.string()),
        dateTo: v.optional(v.string()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        ipAddress: v.optional(v.string()),
        max: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        type: v.optional(v.array(v.string())),
        user: v.optional(v.string()),
      }),
    )
    .output(v.array(EventRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmEvents: t.procedure.input(v.object({ realm: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRealmEventsConfig: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(RealmEventsConfigRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmEventsConfig: t.procedure
    .input(
      v.object({
        realm: v.string(),
        adminEventsDetailsEnabled: v.optional(v.boolean()),
        adminEventsEnabled: v.optional(v.boolean()),
        enabledEventTypes: v.optional(v.array(v.string())),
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupByPathPath: t.procedure
    .input(v.object({ realm: v.string(), path: v.string() }))
    .output(GroupRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroups: t.procedure
    .input(
      v.object({
        realm: v.string(),
        briefRepresentation: v.optional(v.boolean()),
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
  postRealmGroups: t.procedure
    .input(
      v.object({
        realm: v.string(),
        access: v.optional(v.any()),
        attributes: v.optional(v.any()),
        clientRoles: v.optional(v.any()),
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        path: v.optional(v.string()),
        realmRoles: v.optional(v.array(v.string())),
        subGroups: v.optional(v.array(GroupRepresentationSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsCount: t.procedure
    .input(
      v.object({ realm: v.string(), search: v.optional(v.string()), top: v.optional(v.boolean()) }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(GroupRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmGroupsId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        access: v.optional(v.any()),
        attributes: v.optional(v.any()),
        clientRoles: v.optional(v.any()),
        name: v.optional(v.string()),
        path: v.optional(v.string()),
        realmRoles: v.optional(v.array(v.string())),
        subGroups: v.optional(v.array(GroupRepresentationSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmGroupsId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmGroupsIdChildren: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        access: v.optional(v.any()),
        attributes: v.optional(v.any()),
        clientRoles: v.optional(v.any()),
        name: v.optional(v.string()),
        path: v.optional(v.string()),
        realmRoles: v.optional(v.array(v.string())),
        subGroups: v.optional(v.array(GroupRepresentationSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdManagementPermissions: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmGroupsIdManagementPermissions: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        enabled: v.optional(v.boolean()),
        resource: v.optional(v.string()),
        scopePermissions: v.optional(v.any()),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdMembers: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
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
  getRealmGroupsIdRoleMappings: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappingsClientsClient: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmGroupsIdRoleMappingsClientsClient: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        client: v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmGroupsIdRoleMappingsClientsClient: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        client: v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappingsClientsClientAvailable: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappingsClientsClientComposite: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappingsRealm: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmGroupsIdRoleMappingsRealm: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), body: v.array(RoleRepresentationSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmGroupsIdRoleMappingsRealm: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), body: v.array(RoleRepresentationSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappingsRealmAvailable: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappingsRealmComposite: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmIdentityProviderImportConfig: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstances: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(v.array(IdentityProviderRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmIdentityProviderInstances: t.procedure
    .input(
      v.object({
        realm: v.string(),
        addReadTokenRoleOnCreate: v.optional(v.boolean()),
        alias: v.optional(v.string()),
        config: v.optional(v.any()),
        displayName: v.optional(v.string()),
        enabled: v.optional(v.boolean()),
        firstBrokerLoginFlowAlias: v.optional(v.string()),
        internalId: v.optional(v.string()),
        linkOnly: v.optional(v.boolean()),
        postBrokerLoginFlowAlias: v.optional(v.string()),
        providerId: v.optional(v.string()),
        storeToken: v.optional(v.boolean()),
        trustEmail: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstancesAlias: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string() }))
    .output(IdentityProviderRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmIdentityProviderInstancesAlias: t.procedure
    .input(
      v.object({
        realm: v.string(),
        alias: v.string(),
        addReadTokenRoleOnCreate: v.optional(v.boolean()),
        config: v.optional(v.any()),
        displayName: v.optional(v.string()),
        enabled: v.optional(v.boolean()),
        firstBrokerLoginFlowAlias: v.optional(v.string()),
        internalId: v.optional(v.string()),
        linkOnly: v.optional(v.boolean()),
        postBrokerLoginFlowAlias: v.optional(v.string()),
        providerId: v.optional(v.string()),
        storeToken: v.optional(v.boolean()),
        trustEmail: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmIdentityProviderInstancesAlias: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstancesAliasExport: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string(), format: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstancesAliasManagementPermissions: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmIdentityProviderInstancesAliasManagementPermissions: t.procedure
    .input(
      v.object({
        realm: v.string(),
        alias: v.string(),
        enabled: v.optional(v.boolean()),
        resource: v.optional(v.string()),
        scopePermissions: v.optional(v.any()),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstancesAliasMapperTypes: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstancesAliasMappers: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string() }))
    .output(v.array(IdentityProviderMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmIdentityProviderInstancesAliasMappers: t.procedure
    .input(
      v.object({
        realm: v.string(),
        alias: v.string(),
        config: v.optional(v.any()),
        id: v.optional(v.string()),
        identityProviderAlias: v.optional(v.string()),
        identityProviderMapper: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstancesAliasMappersId: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string(), id: v.string() }))
    .output(IdentityProviderMapperRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmIdentityProviderInstancesAliasMappersId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        alias: v.string(),
        id: v.string(),
        config: v.optional(v.any()),
        identityProviderAlias: v.optional(v.string()),
        identityProviderMapper: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmIdentityProviderInstancesAliasMappersId: t.procedure
    .input(v.object({ realm: v.string(), alias: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderProvidersProviderId: t.procedure
    .input(v.object({ realm: v.string(), provider_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmKeys: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(KeysMetadataRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmLogoutAll: t.procedure.input(v.object({ realm: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRealmPartialExport: t.procedure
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
  postRealmPartialImport: t.procedure
    .input(
      v.object({
        realm: v.string(),
        clients: v.optional(v.array(ClientRepresentationSchema)),
        groups: v.optional(v.array(GroupRepresentationSchema)),
        identityProviders: v.optional(v.array(IdentityProviderRepresentationSchema)),
        ifResourceExists: v.optional(v.string()),
        policy: v.optional(v.picklist(['SKIP', 'OVERWRITE', 'FAIL'])),
        roles: v.optional(RolesRepresentationSchema),
        users: v.optional(v.array(UserRepresentationSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmPushRevocation: t.procedure.input(v.object({ realm: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRealmRoles: t.procedure
    .input(
      v.object({
        realm: v.string(),
        briefRepresentation: v.optional(v.boolean()),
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
  postRealmRoles: t.procedure
    .input(
      v.object({
        realm: v.string(),
        attributes: v.optional(v.any()),
        clientRole: v.optional(v.boolean()),
        composite: v.optional(v.boolean()),
        composites: v.optional(RoleRepresentationCompositesSchema),
        containerId: v.optional(v.string()),
        description: v.optional(v.string()),
        id: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesByIdRoleId: t.procedure
    .input(v.object({ realm: v.string(), 'role-id': v.string() }))
    .output(RoleRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmRolesByIdRoleId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'role-id': v.string(),
        attributes: v.optional(v.any()),
        clientRole: v.optional(v.boolean()),
        composite: v.optional(v.boolean()),
        composites: v.optional(RoleRepresentationCompositesSchema),
        containerId: v.optional(v.string()),
        description: v.optional(v.string()),
        id: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmRolesByIdRoleId: t.procedure
    .input(v.object({ realm: v.string(), 'role-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesByIdRoleIdComposites: t.procedure
    .input(v.object({ realm: v.string(), 'role-id': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmRolesByIdRoleIdComposites: t.procedure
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
  deleteRealmRolesByIdRoleIdComposites: t.procedure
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
  getRealmRolesByIdRoleIdCompositesClientsClient: t.procedure
    .input(v.object({ realm: v.string(), 'role-id': v.string(), client: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesByIdRoleIdCompositesRealm: t.procedure
    .input(v.object({ realm: v.string(), 'role-id': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesByIdRoleIdManagementPermissions: t.procedure
    .input(v.object({ realm: v.string(), 'role-id': v.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmRolesByIdRoleIdManagementPermissions: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'role-id': v.string(),
        enabled: v.optional(v.boolean()),
        resource: v.optional(v.string()),
        scopePermissions: v.optional(v.any()),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesRoleName: t.procedure
    .input(v.object({ realm: v.string(), 'role-name': v.string() }))
    .output(RoleRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmRolesRoleName: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'role-name': v.string(),
        attributes: v.optional(v.any()),
        clientRole: v.optional(v.boolean()),
        composite: v.optional(v.boolean()),
        composites: v.optional(RoleRepresentationCompositesSchema),
        containerId: v.optional(v.string()),
        description: v.optional(v.string()),
        id: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmRolesRoleName: t.procedure
    .input(v.object({ realm: v.string(), 'role-name': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesRoleNameComposites: t.procedure
    .input(v.object({ realm: v.string(), 'role-name': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmRolesRoleNameComposites: t.procedure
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
  deleteRealmRolesRoleNameComposites: t.procedure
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
  getRealmRolesRoleNameCompositesClientsClient: t.procedure
    .input(v.object({ realm: v.string(), 'role-name': v.string(), client: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesRoleNameCompositesRealm: t.procedure
    .input(v.object({ realm: v.string(), 'role-name': v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesRoleNameGroups: t.procedure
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
        ),
      }),
    )
    .output(v.array(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesRoleNameManagementPermissions: t.procedure
    .input(v.object({ realm: v.string(), 'role-name': v.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmRolesRoleNameManagementPermissions: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'role-name': v.string(),
        enabled: v.optional(v.boolean()),
        resource: v.optional(v.string()),
        scopePermissions: v.optional(v.any()),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesRoleNameUsers: t.procedure
    .input(
      v.object({
        realm: v.string(),
        'role-name': v.string(),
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
  deleteRealmSessionsSession: t.procedure
    .input(v.object({ realm: v.string(), session: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmTestLDAPConnection: t.procedure
    .input(
      v.object({
        realm: v.string(),
        action: v.optional(v.string()),
        bindCredential: v.optional(v.string()),
        bindDn: v.optional(v.string()),
        componentId: v.optional(v.string()),
        connectionTimeout: v.optional(v.string()),
        connectionUrl: v.optional(v.string()),
        startTls: v.optional(v.string()),
        useTruststoreSpi: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmTestSMTPConnection: t.procedure
    .input(v.object({ realm: v.string(), body: v.any() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUserStorageIdName: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUserStorageIdRemoveImportedUsers: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUserStorageIdSync: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), action: v.optional(v.string()) }))
    .output(SynchronizationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUserStorageIdUnlinkUsers: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUserStorageParentIdMappersIdSync: t.procedure
    .input(
      v.object({
        realm: v.string(),
        parentId: v.string(),
        id: v.string(),
        direction: v.optional(v.string()),
      }),
    )
    .output(SynchronizationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsers: t.procedure
    .input(
      v.object({
        realm: v.string(),
        briefRepresentation: v.optional(v.boolean()),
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
        username: v.optional(v.string()),
      }),
    )
    .output(v.array(UserRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsers: t.procedure
    .input(
      v.object({
        realm: v.string(),
        access: v.optional(v.any()),
        attributes: v.optional(v.any()),
        clientConsents: v.optional(v.array(UserConsentRepresentationSchema)),
        clientRoles: v.optional(v.any()),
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
        credentials: v.optional(v.array(CredentialRepresentationSchema)),
        disableableCredentialTypes: v.optional(v.array(v.string())),
        email: v.optional(v.string()),
        emailVerified: v.optional(v.boolean()),
        enabled: v.optional(v.boolean()),
        federatedIdentities: v.optional(v.array(FederatedIdentityRepresentationSchema)),
        federationLink: v.optional(v.string()),
        firstName: v.optional(v.string()),
        groups: v.optional(v.array(v.string())),
        id: v.optional(v.string()),
        lastName: v.optional(v.string()),
        notBefore: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        origin: v.optional(v.string()),
        realmRoles: v.optional(v.array(v.string())),
        requiredActions: v.optional(v.array(v.string())),
        self: v.optional(v.string()),
        serviceAccountClientId: v.optional(v.string()),
        username: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersManagementPermissions: t.procedure
    .input(v.object({ realm: v.string() }))
    .output(ManagementPermissionReferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersManagementPermissions: t.procedure
    .input(
      v.object({
        realm: v.string(),
        enabled: v.optional(v.boolean()),
        resource: v.optional(v.string()),
        scopePermissions: v.optional(v.any()),
      }),
    )
    .output(ManagementPermissionReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersCount: t.procedure
    .input(
      v.object({
        realm: v.string(),
        email: v.optional(v.string()),
        firstName: v.optional(v.string()),
        lastName: v.optional(v.string()),
        search: v.optional(v.string()),
        username: v.optional(v.string()),
      }),
    )
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(UserRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        access: v.optional(v.any()),
        attributes: v.optional(v.any()),
        clientConsents: v.optional(v.array(UserConsentRepresentationSchema)),
        clientRoles: v.optional(v.any()),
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
        credentials: v.optional(v.array(CredentialRepresentationSchema)),
        disableableCredentialTypes: v.optional(v.array(v.string())),
        email: v.optional(v.string()),
        emailVerified: v.optional(v.boolean()),
        enabled: v.optional(v.boolean()),
        federatedIdentities: v.optional(v.array(FederatedIdentityRepresentationSchema)),
        federationLink: v.optional(v.string()),
        firstName: v.optional(v.string()),
        groups: v.optional(v.array(v.string())),
        lastName: v.optional(v.string()),
        notBefore: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        origin: v.optional(v.string()),
        realmRoles: v.optional(v.array(v.string())),
        requiredActions: v.optional(v.array(v.string())),
        self: v.optional(v.string()),
        serviceAccountClientId: v.optional(v.string()),
        username: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdConfiguredUserStorageCredentialTypes: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdConsents: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.array(v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersIdConsentsClient: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdCredentials: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.array(CredentialRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersIdCredentialsCredentialId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), credentialId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdCredentialsCredentialIdMoveAfterNewPreviousCredentialId: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        credentialId: v.string(),
        newPreviousCredentialId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdCredentialsCredentialIdMoveToFirst: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), credentialId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersIdCredentialsCredentialIdUserLabel: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), credentialId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersIdDisableCredentialTypes: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), body: v.array(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersIdExecuteActionsEmail: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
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
  getRealmUsersIdFederatedIdentity: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.array(FederatedIdentityRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdFederatedIdentityProvider: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        provider: v.string(),
        identityProvider: v.optional(v.string()),
        userId: v.optional(v.string()),
        userName: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersIdFederatedIdentityProvider: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), provider: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdGroups: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        briefRepresentation: v.optional(v.boolean()),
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
  getRealmUsersIdGroupsCount: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), search: v.optional(v.string()) }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersIdGroupsGroupId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), groupId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersIdGroupsGroupId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), groupId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdImpersonation: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdLogout: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdOfflineSessionsClientId: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), clientId: v.string() }))
    .output(v.array(UserSessionRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersIdResetPassword: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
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
        credentialData: v.optional(v.string()),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        secretData: v.optional(v.string()),
        temporary: v.optional(v.boolean()),
        type: v.optional(v.string()),
        userLabel: v.optional(v.string()),
        value: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappings: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(MappingsRepresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappingsClientsClient: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdRoleMappingsClientsClient: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        client: v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersIdRoleMappingsClientsClient: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        client: v.string(),
        body: v.array(RoleRepresentationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappingsClientsClientAvailable: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappingsClientsClientComposite: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappingsRealm: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdRoleMappingsRealm: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), body: v.array(RoleRepresentationSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersIdRoleMappingsRealm: t.procedure
    .input(v.object({ realm: v.string(), id: v.string(), body: v.array(RoleRepresentationSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappingsRealmAvailable: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappingsRealmComposite: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.array(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersIdSendVerifyEmail: t.procedure
    .input(
      v.object({
        realm: v.string(),
        id: v.string(),
        client_id: v.optional(v.string()),
        redirect_uri: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdSessions: t.procedure
    .input(v.object({ realm: v.string(), id: v.string() }))
    .output(v.array(UserSessionRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
