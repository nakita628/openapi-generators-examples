import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AuthenticationExecutionExportRepresentationSchema,
  AuthenticationFlowRepresentationSchema,
  AuthenticatorConfigRepresentationSchema,
  ClientRepresentationSchema,
  ClientScopeRepresentationSchema,
  CredentialRepresentationSchema,
  FederatedIdentityRepresentationSchema,
  GroupRepresentationSchema,
  IdentityProviderMapperRepresentationSchema,
  IdentityProviderRepresentationSchema,
  MultivaluedHashMapSchema,
  ProtocolMapperRepresentationSchema,
  RealmRepresentationSchema,
  RequiredActionProviderRepresentationSchema,
  ResourceServerRepresentationSchema,
  RoleRepresentationCompositesSchema,
  RolesRepresentationSchema,
  ScopeMappingRepresentationSchema,
  UserConsentRepresentationSchema,
  UserFederationMapperRepresentationSchema,
  UserFederationProviderRepresentationSchema,
  UserRepresentationSchema,
} from '../components'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['Root'],
    summary:
      'Get themes, social providers, auth providers, and event listeners available on this server',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post = os
  .route({
    method: 'POST',
    path: '/',
    tags: ['Realms Admin'],
    summary: 'Import a realm   Imports a realm from a full representation of that realm.',
    successStatus: 201,
  })
  .input(RealmRepresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdName = os
  .route({
    method: 'GET',
    path: '/{id}/name',
    tags: ['User Storage Provider'],
    summary:
      'Need this for admin console to display simple name of provider when displaying client detail   KEYCLOAK-4328',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealm = os
  .route({
    method: 'GET',
    path: '/{realm}',
    tags: ['Realms Admin'],
    summary:
      'Get the top-level representation of the realm   It will not include nested information like User and Client representations.',
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealm = os
  .route({
    method: 'PUT',
    path: '/{realm}',
    tags: ['Realms Admin'],
    summary:
      'Update the top-level information of the realm   Any user, roles or client information in the representation  will be ignored.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealm = os
  .route({
    method: 'DELETE',
    path: '/{realm}',
    tags: ['Realms Admin'],
    summary: 'Delete the realm',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAdminEvents = os
  .route({
    method: 'GET',
    path: '/{realm}/admin-events',
    tags: ['Realms Admin'],
    summary:
      'Get admin events   Returns all admin events, or filters events based on URL query parameters listed here',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmAdminEvents = os
  .route({
    method: 'DELETE',
    path: '/{realm}/admin-events',
    tags: ['Realms Admin'],
    summary: 'Delete all admin events',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmAttackDetectionBruteForceUsers = os
  .route({
    method: 'DELETE',
    path: '/{realm}/attack-detection/brute-force/users',
    tags: ['Attack Detection'],
    summary:
      'Clear any user login failures for all users   This can release temporary disabled users',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAttackDetectionBruteForceUsersUserId = os
  .route({
    method: 'GET',
    path: '/{realm}/attack-detection/brute-force/users/{userId}',
    tags: ['Attack Detection'],
    summary: 'Get status of a username in brute force detection',
  })
  .input(v.object({ realm: v.string(), userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmAttackDetectionBruteForceUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/attack-detection/brute-force/users/{userId}',
    tags: ['Attack Detection'],
    summary:
      'Clear any user login failures for the user   This can release temporary disabled user',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationAuthenticatorProviders = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/authenticator-providers',
    tags: ['Authentication Management'],
    summary: 'Get authenticator providers   Returns a list of authenticator providers.',
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationClientAuthenticatorProviders = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/client-authenticator-providers',
    tags: ['Authentication Management'],
    summary:
      'Get client authenticator providers   Returns a list of client authenticator providers.',
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationConfigDescriptionProviderId = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/config-description/{providerId}',
    tags: ['Authentication Management'],
    summary: 'Get authenticator provider’s configuration description',
  })
  .input(v.object({ realm: v.string(), providerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationConfigId = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/config/{id}',
    tags: ['Authentication Management'],
    summary: 'Get authenticator configuration',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmAuthenticationConfigId = os
  .route({
    method: 'PUT',
    path: '/{realm}/authentication/config/{id}',
    tags: ['Authentication Management'],
    summary: 'Update authenticator configuration',
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.string(),
      alias: v.optional(v.string()),
      config: v.optional(v.any()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmAuthenticationConfigId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/authentication/config/{id}',
    tags: ['Authentication Management'],
    summary: 'Delete authenticator configuration',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmAuthenticationExecutions = os
  .route({
    method: 'POST',
    path: '/{realm}/authentication/executions',
    tags: ['Authentication Management'],
    summary: 'Add new authentication execution',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationExecutionsExecutionId = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/executions/{executionId}',
    tags: ['Authentication Management'],
    summary: 'Get Single Execution',
  })
  .input(v.object({ realm: v.string(), executionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmAuthenticationExecutionsExecutionId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/authentication/executions/{executionId}',
    tags: ['Authentication Management'],
    summary: 'Delete execution',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), executionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmAuthenticationExecutionsExecutionIdConfig = os
  .route({
    method: 'POST',
    path: '/{realm}/authentication/executions/{executionId}/config',
    tags: ['Authentication Management'],
    summary: 'Update execution with new configuration',
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      executionId: v.string(),
      alias: v.optional(v.string()),
      config: v.optional(v.any()),
      id: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmAuthenticationExecutionsExecutionIdLowerPriority = os
  .route({
    method: 'POST',
    path: '/{realm}/authentication/executions/{executionId}/lower-priority',
    tags: ['Authentication Management'],
    summary: 'Lower execution’s priority',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), executionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmAuthenticationExecutionsExecutionIdRaisePriority = os
  .route({
    method: 'POST',
    path: '/{realm}/authentication/executions/{executionId}/raise-priority',
    tags: ['Authentication Management'],
    summary: 'Raise execution’s priority',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), executionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationFlows = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/flows',
    tags: ['Authentication Management'],
    summary: 'Get authentication flows   Returns a list of authentication flows.',
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmAuthenticationFlows = os
  .route({
    method: 'POST',
    path: '/{realm}/authentication/flows',
    tags: ['Authentication Management'],
    summary: 'Create a new authentication flow',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmAuthenticationFlowsFlowAliasCopy = os
  .route({
    method: 'POST',
    path: '/{realm}/authentication/flows/{flowAlias}/copy',
    tags: ['Authentication Management'],
    summary:
      "Copy existing authentication flow under a new name   The new name is given as 'newName' attribute of the passed JSON object",
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), flowAlias: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationFlowsFlowAliasExecutions = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/flows/{flowAlias}/executions',
    tags: ['Authentication Management'],
    summary: 'Get authentication executions for a flow',
  })
  .input(v.object({ realm: v.string(), flowAlias: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmAuthenticationFlowsFlowAliasExecutions = os
  .route({
    method: 'PUT',
    path: '/{realm}/authentication/flows/{flowAlias}/executions',
    tags: ['Authentication Management'],
    summary: 'Update authentication executions of a flow',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmAuthenticationFlowsFlowAliasExecutionsExecution = os
  .route({
    method: 'POST',
    path: '/{realm}/authentication/flows/{flowAlias}/executions/execution',
    tags: ['Authentication Management'],
    summary: 'Add new authentication execution to a flow',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), flowAlias: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmAuthenticationFlowsFlowAliasExecutionsFlow = os
  .route({
    method: 'POST',
    path: '/{realm}/authentication/flows/{flowAlias}/executions/flow',
    tags: ['Authentication Management'],
    summary: 'Add new flow with new execution to existing flow',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), flowAlias: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationFlowsId = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/flows/{id}',
    tags: ['Authentication Management'],
    summary: 'Get authentication flow for id',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmAuthenticationFlowsId = os
  .route({
    method: 'PUT',
    path: '/{realm}/authentication/flows/{id}',
    tags: ['Authentication Management'],
    summary: 'Update an authentication flow',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmAuthenticationFlowsId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/authentication/flows/{id}',
    tags: ['Authentication Management'],
    summary: 'Delete an authentication flow',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationFormActionProviders = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/form-action-providers',
    tags: ['Authentication Management'],
    summary: 'Get form action providers   Returns a list of form action providers.',
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationFormProviders = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/form-providers',
    tags: ['Authentication Management'],
    summary: 'Get form providers   Returns a list of form providers.',
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationPerClientConfigDescription = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/per-client-config-description',
    tags: ['Authentication Management'],
    summary: 'Get configuration descriptions for all clients',
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmAuthenticationRegisterRequiredAction = os
  .route({
    method: 'POST',
    path: '/{realm}/authentication/register-required-action',
    tags: ['Authentication Management'],
    summary: 'Register a new required actions',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationRequiredActions = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/required-actions',
    tags: ['Authentication Management'],
    summary: 'Get required actions   Returns a list of required actions.',
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationRequiredActionsAlias = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/required-actions/{alias}',
    tags: ['Authentication Management'],
    summary: 'Get required action for alias',
  })
  .input(v.object({ realm: v.string(), alias: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmAuthenticationRequiredActionsAlias = os
  .route({
    method: 'PUT',
    path: '/{realm}/authentication/required-actions/{alias}',
    tags: ['Authentication Management'],
    summary: 'Update required action',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmAuthenticationRequiredActionsAlias = os
  .route({
    method: 'DELETE',
    path: '/{realm}/authentication/required-actions/{alias}',
    tags: ['Authentication Management'],
    summary: 'Delete required action',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), alias: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmAuthenticationRequiredActionsAliasLowerPriority = os
  .route({
    method: 'POST',
    path: '/{realm}/authentication/required-actions/{alias}/lower-priority',
    tags: ['Authentication Management'],
    summary: 'Lower required action’s priority',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), alias: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmAuthenticationRequiredActionsAliasRaisePriority = os
  .route({
    method: 'POST',
    path: '/{realm}/authentication/required-actions/{alias}/raise-priority',
    tags: ['Authentication Management'],
    summary: 'Raise required action’s priority',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), alias: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationUnregisteredRequiredActions = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/unregistered-required-actions',
    tags: ['Authentication Management'],
    summary: 'Get unregistered required actions   Returns a list of unregistered required actions.',
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClearKeysCache = os
  .route({
    method: 'POST',
    path: '/{realm}/clear-keys-cache',
    tags: ['Realms Admin'],
    summary: 'Clear cache of external public keys (Public keys of clients or Identity providers)',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClearRealmCache = os
  .route({
    method: 'POST',
    path: '/{realm}/clear-realm-cache',
    tags: ['Realms Admin'],
    summary: 'Clear realm cache',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClearUserCache = os
  .route({
    method: 'POST',
    path: '/{realm}/clear-user-cache',
    tags: ['Realms Admin'],
    summary: 'Clear user cache',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientDescriptionConverter = os
  .route({
    method: 'POST',
    path: '/{realm}/client-description-converter',
    tags: ['Realms Admin'],
    summary: 'Base path for importing clients under this realm.',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientRegistrationPolicyProviders = os
  .route({
    method: 'GET',
    path: '/{realm}/client-registration-policy/providers',
    tags: ['Client Registration Policy'],
    summary: 'Base path for retrieve providers with the configProperties properly filled',
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientScopes = os
  .route({
    method: 'GET',
    path: '/{realm}/client-scopes',
    tags: ['Client Scopes'],
    summary:
      'Get client scopes belonging to the realm   Returns a list of client scopes belonging to the realm',
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientScopes = os
  .route({
    method: 'POST',
    path: '/{realm}/client-scopes',
    tags: ['Client Scopes'],
    summary: 'Create a new client scope   Client Scope’s name must be unique!',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientScopesId1ProtocolMappersModelsId2 = os
  .route({
    method: 'GET',
    path: '/{realm}/client-scopes/{id1}/protocol-mappers/models/{id2}',
    tags: ['Protocol Mappers'],
    summary: 'Get mapper by id',
  })
  .input(v.object({ realm: v.string(), id1: v.string(), id2: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmClientScopesId1ProtocolMappersModelsId2 = os
  .route({
    method: 'PUT',
    path: '/{realm}/client-scopes/{id1}/protocol-mappers/models/{id2}',
    tags: ['Protocol Mappers'],
    summary: 'Update the mapper',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmClientScopesId1ProtocolMappersModelsId2 = os
  .route({
    method: 'DELETE',
    path: '/{realm}/client-scopes/{id1}/protocol-mappers/models/{id2}',
    tags: ['Protocol Mappers'],
    summary: 'Delete the mapper',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id1: v.string(), id2: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientScopesId = os
  .route({
    method: 'GET',
    path: '/{realm}/client-scopes/{id}',
    tags: ['Client Scopes'],
    summary: 'Get representation of the client scope',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmClientScopesId = os
  .route({
    method: 'PUT',
    path: '/{realm}/client-scopes/{id}',
    tags: ['Client Scopes'],
    summary: 'Update the client scope',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmClientScopesId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/client-scopes/{id}',
    tags: ['Client Scopes'],
    summary: 'Delete the client scope',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientScopesIdProtocolMappersAddModels = os
  .route({
    method: 'POST',
    path: '/{realm}/client-scopes/{id}/protocol-mappers/add-models',
    tags: ['Protocol Mappers'],
    summary: 'Create multiple mappers',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientScopesIdProtocolMappersModels = os
  .route({
    method: 'GET',
    path: '/{realm}/client-scopes/{id}/protocol-mappers/models',
    tags: ['Protocol Mappers'],
    summary: 'Get mappers',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientScopesIdProtocolMappersModels = os
  .route({
    method: 'POST',
    path: '/{realm}/client-scopes/{id}/protocol-mappers/models',
    tags: ['Protocol Mappers'],
    summary: 'Create a mapper',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientScopesIdProtocolMappersProtocolProtocol = os
  .route({
    method: 'GET',
    path: '/{realm}/client-scopes/{id}/protocol-mappers/protocol/{protocol}',
    tags: ['Protocol Mappers'],
    summary: 'Get mappers by name for a specific protocol',
  })
  .input(v.object({ realm: v.string(), id: v.string(), protocol: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientScopesIdScopeMappings = os
  .route({
    method: 'GET',
    path: '/{realm}/client-scopes/{id}/scope-mappings',
    tags: ['Scope Mappings'],
    summary: 'Get all scope mappings for the client',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientScopesIdScopeMappingsClientsClient = os
  .route({
    method: 'GET',
    path: '/{realm}/client-scopes/{id}/scope-mappings/clients/{client}',
    tags: ['Scope Mappings'],
    summary: 'Get the roles associated with a client’s scope   Returns roles for the client.',
  })
  .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientScopesIdScopeMappingsClientsClient = os
  .route({
    method: 'POST',
    path: '/{realm}/client-scopes/{id}/scope-mappings/clients/{client}',
    tags: ['Scope Mappings'],
    summary: 'Add client-level roles to the client’s scope',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmClientScopesIdScopeMappingsClientsClient = os
  .route({
    method: 'DELETE',
    path: '/{realm}/client-scopes/{id}/scope-mappings/clients/{client}',
    tags: ['Scope Mappings'],
    summary: 'Remove client-level roles from the client’s scope.',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientScopesIdScopeMappingsClientsClientAvailable = os
  .route({
    method: 'GET',
    path: '/{realm}/client-scopes/{id}/scope-mappings/clients/{client}/available',
    tags: ['Scope Mappings'],
    summary:
      'The available client-level roles   Returns the roles for the client that can be associated with the client’s scope',
  })
  .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientScopesIdScopeMappingsClientsClientComposite = os
  .route({
    method: 'GET',
    path: '/{realm}/client-scopes/{id}/scope-mappings/clients/{client}/composite',
    tags: ['Scope Mappings'],
    summary:
      'Get effective client roles   Returns the roles for the client that are associated with the client’s scope.',
  })
  .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientScopesIdScopeMappingsRealm = os
  .route({
    method: 'GET',
    path: '/{realm}/client-scopes/{id}/scope-mappings/realm',
    tags: ['Scope Mappings'],
    summary: 'Get realm-level roles associated with the client’s scope',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientScopesIdScopeMappingsRealm = os
  .route({
    method: 'POST',
    path: '/{realm}/client-scopes/{id}/scope-mappings/realm',
    tags: ['Scope Mappings'],
    summary: 'Add a set of realm-level roles to the client’s scope',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmClientScopesIdScopeMappingsRealm = os
  .route({
    method: 'DELETE',
    path: '/{realm}/client-scopes/{id}/scope-mappings/realm',
    tags: ['Scope Mappings'],
    summary: 'Remove a set of realm-level roles from the client’s scope',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientScopesIdScopeMappingsRealmAvailable = os
  .route({
    method: 'GET',
    path: '/{realm}/client-scopes/{id}/scope-mappings/realm/available',
    tags: ['Scope Mappings'],
    summary: 'Get realm-level roles that are available to attach to this client’s scope',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientScopesIdScopeMappingsRealmComposite = os
  .route({
    method: 'GET',
    path: '/{realm}/client-scopes/{id}/scope-mappings/realm/composite',
    tags: ['Scope Mappings'],
    summary:
      'Get effective realm-level roles associated with the client’s scope   What this does is recurse  any composite roles associated with the client’s scope and adds the roles to this lists.',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientSessionStats = os
  .route({
    method: 'GET',
    path: '/{realm}/client-session-stats',
    tags: ['Realms Admin'],
    summary: 'Get client session stats   Returns a JSON map.',
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClients = os
  .route({
    method: 'GET',
    path: '/{realm}/clients',
    tags: ['Clients'],
    summary:
      'Get clients belonging to the realm   Returns a list of clients belonging to the realm',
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
      search: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      viewableOnly: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClients = os
  .route({
    method: 'POST',
    path: '/{realm}/clients',
    tags: ['Clients'],
    summary: 'Create a new client   Client’s client_id must be unique!',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsInitialAccess = os
  .route({
    method: 'GET',
    path: '/{realm}/clients-initial-access',
    tags: ['Client Initial Access'],
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientsInitialAccess = os
  .route({
    method: 'POST',
    path: '/{realm}/clients-initial-access',
    tags: ['Client Initial Access'],
    summary: 'Create a new initial access token.',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmClientsInitialAccessId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/clients-initial-access/{id}',
    tags: ['Client Initial Access'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsId1ProtocolMappersModelsId2 = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id1}/protocol-mappers/models/{id2}',
    tags: ['Protocol Mappers'],
    summary: 'Get mapper by id',
  })
  .input(v.object({ realm: v.string(), id1: v.string(), id2: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmClientsId1ProtocolMappersModelsId2 = os
  .route({
    method: 'PUT',
    path: '/{realm}/clients/{id1}/protocol-mappers/models/{id2}',
    tags: ['Protocol Mappers'],
    summary: 'Update the mapper',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmClientsId1ProtocolMappersModelsId2 = os
  .route({
    method: 'DELETE',
    path: '/{realm}/clients/{id1}/protocol-mappers/models/{id2}',
    tags: ['Protocol Mappers'],
    summary: 'Delete the mapper',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id1: v.string(), id2: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsId = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}',
    tags: ['Clients'],
    summary: 'Get representation of the client',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmClientsId = os
  .route({
    method: 'PUT',
    path: '/{realm}/clients/{id}',
    tags: ['Clients'],
    summary: 'Update the client',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmClientsId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/clients/{id}',
    tags: ['Clients'],
    summary: 'Delete the client',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdCertificatesAttr = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/certificates/{attr}',
    tags: ['Client Attribute Certificate'],
    summary: 'Get key info',
  })
  .input(v.object({ realm: v.string(), id: v.string(), attr: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientsIdCertificatesAttrDownload = os
  .route({
    method: 'POST',
    path: '/{realm}/clients/{id}/certificates/{attr}/download',
    tags: ['Client Attribute Certificate'],
    summary: 'Get a keystore file for the client, containing private key and public certificate',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientsIdCertificatesAttrGenerate = os
  .route({
    method: 'POST',
    path: '/{realm}/clients/{id}/certificates/{attr}/generate',
    tags: ['Client Attribute Certificate'],
    summary: 'Generate a new certificate with new key pair',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), id: v.string(), attr: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientsIdCertificatesAttrGenerateAndDownload = os
  .route({
    method: 'POST',
    path: '/{realm}/clients/{id}/certificates/{attr}/generate-and-download',
    tags: ['Client Attribute Certificate'],
    summary:
      'Generate a new keypair and certificate, and get the private key file   Generates a keypair and certificate and serves the private key in a specified keystore format.',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientsIdCertificatesAttrUpload = os
  .route({
    method: 'POST',
    path: '/{realm}/clients/{id}/certificates/{attr}/upload',
    tags: ['Client Attribute Certificate'],
    summary: 'Upload certificate and eventually private key',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), id: v.string(), attr: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientsIdCertificatesAttrUploadCertificate = os
  .route({
    method: 'POST',
    path: '/{realm}/clients/{id}/certificates/{attr}/upload-certificate',
    tags: ['Client Attribute Certificate'],
    summary: 'Upload only certificate, not private key',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), id: v.string(), attr: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdClientSecret = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/client-secret',
    tags: ['Clients'],
    summary: 'Get the client secret',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientsIdClientSecret = os
  .route({
    method: 'POST',
    path: '/{realm}/clients/{id}/client-secret',
    tags: ['Clients'],
    summary: 'Generate a new secret for the client',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdDefaultClientScopes = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/default-client-scopes',
    tags: ['Clients'],
    summary: 'Get default client scopes.',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmClientsIdDefaultClientScopesClientScopeId = os
  .route({
    method: 'PUT',
    path: '/{realm}/clients/{id}/default-client-scopes/{clientScopeId}',
    tags: ['Clients'],
  })
  .input(v.object({ realm: v.string(), id: v.string(), clientScopeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmClientsIdDefaultClientScopesClientScopeId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/clients/{id}/default-client-scopes/{clientScopeId}',
    tags: ['Clients'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string(), clientScopeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdEvaluateScopesGenerateExampleAccessToken = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/evaluate-scopes/generate-example-access-token',
    tags: ['Clients'],
    summary: 'Create JSON with payload of example access token',
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.string(),
      scope: v.optional(v.string()),
      userId: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdEvaluateScopesProtocolMappers = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/evaluate-scopes/protocol-mappers',
    tags: ['Clients'],
    summary:
      'Return list of all protocol mappers, which will be used when generating tokens issued for particular client.',
  })
  .input(v.object({ realm: v.string(), id: v.string(), scope: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGranted = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/evaluate-scopes/scope-mappings/{roleContainerId}/granted',
    tags: ['Clients'],
    summary:
      'Get effective scope mapping of all roles of particular role container, which this client is defacto allowed to have in the accessToken issued for him.',
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.string(),
      roleContainerId: v.string(),
      scope: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGranted = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/evaluate-scopes/scope-mappings/{roleContainerId}/not-granted',
    tags: ['Clients'],
    summary:
      'Get roles, which this client doesn’t have scope for and can’t have them in the accessToken issued for him.',
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.string(),
      roleContainerId: v.string(),
      scope: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdInstallationProvidersProviderId = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/installation/providers/{providerId}',
    tags: ['Clients'],
  })
  .input(v.object({ realm: v.string(), id: v.string(), providerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdManagementPermissions = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/management/permissions',
    tags: ['Clients'],
    summary:
      'Return object stating whether client Authorization permissions have been initialized or not and a reference',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmClientsIdManagementPermissions = os
  .route({
    method: 'PUT',
    path: '/{realm}/clients/{id}/management/permissions',
    tags: ['Clients'],
    summary:
      'Return object stating whether client Authorization permissions have been initialized or not and a reference',
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.string(),
      enabled: v.optional(v.boolean()),
      resource: v.optional(v.string()),
      scopePermissions: v.optional(v.any()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientsIdNodes = os
  .route({
    method: 'POST',
    path: '/{realm}/clients/{id}/nodes',
    tags: ['Clients'],
    summary:
      'Register a cluster node with the client   Manually register cluster node to this client - usually it’s not needed to call this directly as adapter should handle  by sending registration request to Keycloak',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmClientsIdNodesNode = os
  .route({
    method: 'DELETE',
    path: '/{realm}/clients/{id}/nodes/{node}',
    tags: ['Clients'],
    summary: 'Unregister a cluster node from the client',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string(), node: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdOfflineSessionCount = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/offline-session-count',
    tags: ['Clients'],
    summary:
      'Get application offline session count   Returns a number of offline user sessions associated with this client   {      "count": number  }',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdOfflineSessions = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/offline-sessions',
    tags: ['Clients'],
    summary:
      'Get offline sessions for client   Returns a list of offline user sessions associated with this client',
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.string(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdOptionalClientScopes = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/optional-client-scopes',
    tags: ['Clients'],
    summary: 'Get optional client scopes.',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmClientsIdOptionalClientScopesClientScopeId = os
  .route({
    method: 'PUT',
    path: '/{realm}/clients/{id}/optional-client-scopes/{clientScopeId}',
    tags: ['Clients'],
  })
  .input(v.object({ realm: v.string(), id: v.string(), clientScopeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmClientsIdOptionalClientScopesClientScopeId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/clients/{id}/optional-client-scopes/{clientScopeId}',
    tags: ['Clients'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string(), clientScopeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientsIdProtocolMappersAddModels = os
  .route({
    method: 'POST',
    path: '/{realm}/clients/{id}/protocol-mappers/add-models',
    tags: ['Protocol Mappers'],
    summary: 'Create multiple mappers',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdProtocolMappersModels = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/protocol-mappers/models',
    tags: ['Protocol Mappers'],
    summary: 'Get mappers',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientsIdProtocolMappersModels = os
  .route({
    method: 'POST',
    path: '/{realm}/clients/{id}/protocol-mappers/models',
    tags: ['Protocol Mappers'],
    summary: 'Create a mapper',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdProtocolMappersProtocolProtocol = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/protocol-mappers/protocol/{protocol}',
    tags: ['Protocol Mappers'],
    summary: 'Get mappers by name for a specific protocol',
  })
  .input(v.object({ realm: v.string(), id: v.string(), protocol: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientsIdPushRevocation = os
  .route({
    method: 'POST',
    path: '/{realm}/clients/{id}/push-revocation',
    tags: ['Clients'],
    summary:
      'Push the client’s revocation policy to its admin URL   If the client has an admin URL, push revocation policy to it.',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientsIdRegistrationAccessToken = os
  .route({
    method: 'POST',
    path: '/{realm}/clients/{id}/registration-access-token',
    tags: ['Clients'],
    summary: 'Generate a new registration access token for the client',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdRoles = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/roles',
    tags: ['Roles'],
    summary: 'Get all roles for the realm or client',
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.string(),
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
      search: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientsIdRoles = os
  .route({
    method: 'POST',
    path: '/{realm}/clients/{id}/roles',
    tags: ['Roles'],
    summary: 'Create a new role for the realm or client',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdRolesRoleName = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/roles/{role-name}',
    tags: ['Roles'],
    summary: 'Get a role by name',
  })
  .input(v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmClientsIdRolesRoleName = os
  .route({
    method: 'PUT',
    path: '/{realm}/clients/{id}/roles/{role-name}',
    tags: ['Roles'],
    summary: 'Update a role by name',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmClientsIdRolesRoleName = os
  .route({
    method: 'DELETE',
    path: '/{realm}/clients/{id}/roles/{role-name}',
    tags: ['Roles'],
    summary: 'Delete a role by name',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdRolesRoleNameComposites = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/roles/{role-name}/composites',
    tags: ['Roles'],
    summary: 'Get composites of the role',
  })
  .input(v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientsIdRolesRoleNameComposites = os
  .route({
    method: 'POST',
    path: '/{realm}/clients/{id}/roles/{role-name}/composites',
    tags: ['Roles'],
    summary: 'Add a composite to the role',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmClientsIdRolesRoleNameComposites = os
  .route({
    method: 'DELETE',
    path: '/{realm}/clients/{id}/roles/{role-name}/composites',
    tags: ['Roles'],
    summary: 'Remove roles from the role’s composite',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdRolesRoleNameCompositesClientsClient = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/roles/{role-name}/composites/clients/{client}',
    tags: ['Roles'],
    summary: 'An app-level roles for the specified app for the role’s composite',
  })
  .input(
    v.object({ realm: v.string(), id: v.string(), 'role-name': v.string(), client: v.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdRolesRoleNameCompositesRealm = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/roles/{role-name}/composites/realm',
    tags: ['Roles'],
    summary: 'Get realm-level roles of the role’s composite',
  })
  .input(v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdRolesRoleNameGroups = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/roles/{role-name}/groups',
    tags: ['Roles'],
    summary: 'Return List of Groups that have the specified role name',
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.string(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdRolesRoleNameManagementPermissions = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/roles/{role-name}/management/permissions',
    tags: ['Roles'],
    summary:
      'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
  })
  .input(v.object({ realm: v.string(), id: v.string(), 'role-name': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmClientsIdRolesRoleNameManagementPermissions = os
  .route({
    method: 'PUT',
    path: '/{realm}/clients/{id}/roles/{role-name}/management/permissions',
    tags: ['Roles'],
    summary:
      'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdRolesRoleNameUsers = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/roles/{role-name}/users',
    tags: ['Roles'],
    summary: 'Return List of Users that have the specified role name',
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.string(),
      'role-name': v.string(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdScopeMappings = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/scope-mappings',
    tags: ['Scope Mappings'],
    summary: 'Get all scope mappings for the client',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdScopeMappingsClientsClient = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/scope-mappings/clients/{client}',
    tags: ['Scope Mappings'],
    summary: 'Get the roles associated with a client’s scope   Returns roles for the client.',
  })
  .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientsIdScopeMappingsClientsClient = os
  .route({
    method: 'POST',
    path: '/{realm}/clients/{id}/scope-mappings/clients/{client}',
    tags: ['Scope Mappings'],
    summary: 'Add client-level roles to the client’s scope',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmClientsIdScopeMappingsClientsClient = os
  .route({
    method: 'DELETE',
    path: '/{realm}/clients/{id}/scope-mappings/clients/{client}',
    tags: ['Scope Mappings'],
    summary: 'Remove client-level roles from the client’s scope.',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdScopeMappingsClientsClientAvailable = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/scope-mappings/clients/{client}/available',
    tags: ['Scope Mappings'],
    summary:
      'The available client-level roles   Returns the roles for the client that can be associated with the client’s scope',
  })
  .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdScopeMappingsClientsClientComposite = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/scope-mappings/clients/{client}/composite',
    tags: ['Scope Mappings'],
    summary:
      'Get effective client roles   Returns the roles for the client that are associated with the client’s scope.',
  })
  .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdScopeMappingsRealm = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/scope-mappings/realm',
    tags: ['Scope Mappings'],
    summary: 'Get realm-level roles associated with the client’s scope',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientsIdScopeMappingsRealm = os
  .route({
    method: 'POST',
    path: '/{realm}/clients/{id}/scope-mappings/realm',
    tags: ['Scope Mappings'],
    summary: 'Add a set of realm-level roles to the client’s scope',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmClientsIdScopeMappingsRealm = os
  .route({
    method: 'DELETE',
    path: '/{realm}/clients/{id}/scope-mappings/realm',
    tags: ['Scope Mappings'],
    summary: 'Remove a set of realm-level roles from the client’s scope',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdScopeMappingsRealmAvailable = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/scope-mappings/realm/available',
    tags: ['Scope Mappings'],
    summary: 'Get realm-level roles that are available to attach to this client’s scope',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdScopeMappingsRealmComposite = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/scope-mappings/realm/composite',
    tags: ['Scope Mappings'],
    summary:
      'Get effective realm-level roles associated with the client’s scope   What this does is recurse  any composite roles associated with the client’s scope and adds the roles to this lists.',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdServiceAccountUser = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/service-account-user',
    tags: ['Clients'],
    summary: 'Get a user dedicated to the service account',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdSessionCount = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/session-count',
    tags: ['Clients'],
    summary:
      'Get application session count   Returns a number of user sessions associated with this client   {      "count": number  }',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdTestNodesAvailable = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/test-nodes-available',
    tags: ['Clients'],
    summary:
      "Test if registered cluster nodes are available   Tests availability by sending 'ping' request to all cluster nodes.",
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdUserSessions = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/user-sessions',
    tags: ['Clients'],
    summary:
      'Get user sessions for client   Returns a list of user sessions associated with this client',
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.string(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmComponents = os
  .route({ method: 'GET', path: '/{realm}/components', tags: ['Component'] })
  .input(
    v.object({
      realm: v.string(),
      name: v.optional(v.string()),
      parent: v.optional(v.string()),
      type: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmComponents = os
  .route({ method: 'POST', path: '/{realm}/components', tags: ['Component'], successStatus: 201 })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmComponentsId = os
  .route({ method: 'GET', path: '/{realm}/components/{id}', tags: ['Component'] })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmComponentsId = os
  .route({ method: 'PUT', path: '/{realm}/components/{id}', tags: ['Component'] })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmComponentsId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/components/{id}',
    tags: ['Component'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmComponentsIdSubComponentTypes = os
  .route({
    method: 'GET',
    path: '/{realm}/components/{id}/sub-component-types',
    tags: ['Component'],
    summary:
      'List of subcomponent types that are available to configure for a particular parent component.',
  })
  .input(v.object({ realm: v.string(), id: v.string(), type: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmCredentialRegistrators = os
  .route({ method: 'GET', path: '/{realm}/credential-registrators', tags: ['Realms Admin'] })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmDefaultDefaultClientScopes = os
  .route({
    method: 'GET',
    path: '/{realm}/default-default-client-scopes',
    tags: ['Realms Admin'],
    summary: 'Get realm default client scopes.',
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmDefaultDefaultClientScopesClientScopeId = os
  .route({
    method: 'PUT',
    path: '/{realm}/default-default-client-scopes/{clientScopeId}',
    tags: ['Realms Admin'],
  })
  .input(v.object({ realm: v.string(), clientScopeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmDefaultDefaultClientScopesClientScopeId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/default-default-client-scopes/{clientScopeId}',
    tags: ['Realms Admin'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), clientScopeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmDefaultGroups = os
  .route({
    method: 'GET',
    path: '/{realm}/default-groups',
    tags: ['Realms Admin'],
    summary: 'Get group hierarchy.',
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmDefaultGroupsGroupId = os
  .route({ method: 'PUT', path: '/{realm}/default-groups/{groupId}', tags: ['Realms Admin'] })
  .input(v.object({ realm: v.string(), groupId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmDefaultGroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/default-groups/{groupId}',
    tags: ['Realms Admin'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), groupId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmDefaultOptionalClientScopes = os
  .route({
    method: 'GET',
    path: '/{realm}/default-optional-client-scopes',
    tags: ['Realms Admin'],
    summary: 'Get realm optional client scopes.',
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmDefaultOptionalClientScopesClientScopeId = os
  .route({
    method: 'PUT',
    path: '/{realm}/default-optional-client-scopes/{clientScopeId}',
    tags: ['Realms Admin'],
  })
  .input(v.object({ realm: v.string(), clientScopeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmDefaultOptionalClientScopesClientScopeId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/default-optional-client-scopes/{clientScopeId}',
    tags: ['Realms Admin'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), clientScopeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmEvents = os
  .route({
    method: 'GET',
    path: '/{realm}/events',
    tags: ['Realms Admin'],
    summary:
      'Get events   Returns all events, or filters them based on URL query parameters listed here',
  })
  .input(
    v.object({
      realm: v.string(),
      client: v.optional(v.string()),
      dateFrom: v.optional(v.string()),
      dateTo: v.optional(v.string()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmEvents = os
  .route({
    method: 'DELETE',
    path: '/{realm}/events',
    tags: ['Realms Admin'],
    summary: 'Delete all events',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmEventsConfig = os
  .route({
    method: 'GET',
    path: '/{realm}/events/config',
    tags: ['Realms Admin'],
    summary:
      'Get the events provider configuration   Returns JSON object with events provider configuration',
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmEventsConfig = os
  .route({
    method: 'PUT',
    path: '/{realm}/events/config',
    tags: ['Realms Admin'],
    summary: 'Update the events provider   Change the events provider and/or its configuration',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmGroupByPathPath = os
  .route({ method: 'GET', path: '/{realm}/group-by-path/{path}', tags: ['Realms Admin'] })
  .input(v.object({ realm: v.string(), path: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmGroups = os
  .route({
    method: 'GET',
    path: '/{realm}/groups',
    tags: ['Groups'],
    summary: 'Get group hierarchy.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmGroups = os
  .route({
    method: 'POST',
    path: '/{realm}/groups',
    tags: ['Groups'],
    summary: 'create or add a top level realm groupSet or create child.',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmGroupsCount = os
  .route({
    method: 'GET',
    path: '/{realm}/groups/count',
    tags: ['Groups'],
    summary: 'Returns the groups counts.',
  })
  .input(
    v.object({
      realm: v.string(),
      search: v.optional(v.string()),
      top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmGroupsId = os
  .route({ method: 'GET', path: '/{realm}/groups/{id}', tags: ['Groups'] })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmGroupsId = os
  .route({
    method: 'PUT',
    path: '/{realm}/groups/{id}',
    tags: ['Groups'],
    summary: 'Update group, ignores subgroups.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmGroupsId = os
  .route({ method: 'DELETE', path: '/{realm}/groups/{id}', tags: ['Groups'], successStatus: 204 })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmGroupsIdChildren = os
  .route({
    method: 'POST',
    path: '/{realm}/groups/{id}/children',
    tags: ['Groups'],
    summary: 'Set or create child.',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmGroupsIdManagementPermissions = os
  .route({
    method: 'GET',
    path: '/{realm}/groups/{id}/management/permissions',
    tags: ['Groups'],
    summary:
      'Return object stating whether client Authorization permissions have been initialized or not and a reference',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmGroupsIdManagementPermissions = os
  .route({
    method: 'PUT',
    path: '/{realm}/groups/{id}/management/permissions',
    tags: ['Groups'],
    summary:
      'Return object stating whether client Authorization permissions have been initialized or not and a reference',
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.string(),
      enabled: v.optional(v.boolean()),
      resource: v.optional(v.string()),
      scopePermissions: v.optional(v.any()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmGroupsIdMembers = os
  .route({
    method: 'GET',
    path: '/{realm}/groups/{id}/members',
    tags: ['Groups'],
    summary: 'Get users   Returns a list of users, filtered according to query parameters',
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.string(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmGroupsIdRoleMappings = os
  .route({
    method: 'GET',
    path: '/{realm}/groups/{id}/role-mappings',
    tags: ['Role Mapper'],
    summary: 'Get role mappings',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmGroupsIdRoleMappingsClientsClient = os
  .route({
    method: 'GET',
    path: '/{realm}/groups/{id}/role-mappings/clients/{client}',
    tags: ['Client Role Mappings'],
    summary: 'Get client-level role mappings for the user, and the app',
  })
  .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmGroupsIdRoleMappingsClientsClient = os
  .route({
    method: 'POST',
    path: '/{realm}/groups/{id}/role-mappings/clients/{client}',
    tags: ['Client Role Mappings'],
    summary: 'Add client-level roles to the user role mapping',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmGroupsIdRoleMappingsClientsClient = os
  .route({
    method: 'DELETE',
    path: '/{realm}/groups/{id}/role-mappings/clients/{client}',
    tags: ['Client Role Mappings'],
    summary: 'Delete client-level roles from user role mapping',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmGroupsIdRoleMappingsClientsClientAvailable = os
  .route({
    method: 'GET',
    path: '/{realm}/groups/{id}/role-mappings/clients/{client}/available',
    tags: ['Client Role Mappings'],
    summary: 'Get available client-level roles that can be mapped to the user',
  })
  .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmGroupsIdRoleMappingsClientsClientComposite = os
  .route({
    method: 'GET',
    path: '/{realm}/groups/{id}/role-mappings/clients/{client}/composite',
    tags: ['Client Role Mappings'],
    summary: 'Get effective client-level role mappings   This recurses any composite roles',
  })
  .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmGroupsIdRoleMappingsRealm = os
  .route({
    method: 'GET',
    path: '/{realm}/groups/{id}/role-mappings/realm',
    tags: ['Role Mapper'],
    summary: 'Get realm-level role mappings',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmGroupsIdRoleMappingsRealm = os
  .route({
    method: 'POST',
    path: '/{realm}/groups/{id}/role-mappings/realm',
    tags: ['Role Mapper'],
    summary: 'Add realm-level role mappings to the user',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmGroupsIdRoleMappingsRealm = os
  .route({
    method: 'DELETE',
    path: '/{realm}/groups/{id}/role-mappings/realm',
    tags: ['Role Mapper'],
    summary: 'Delete realm-level role mappings',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmGroupsIdRoleMappingsRealmAvailable = os
  .route({
    method: 'GET',
    path: '/{realm}/groups/{id}/role-mappings/realm/available',
    tags: ['Role Mapper'],
    summary: 'Get realm-level roles that can be mapped',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmGroupsIdRoleMappingsRealmComposite = os
  .route({
    method: 'GET',
    path: '/{realm}/groups/{id}/role-mappings/realm/composite',
    tags: ['Role Mapper'],
    summary:
      'Get effective realm-level role mappings   This will recurse all composite roles to get the result.',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmIdentityProviderImportConfig = os
  .route({
    method: 'POST',
    path: '/{realm}/identity-provider/import-config',
    tags: ['Identity Providers'],
    summary: 'Import identity provider from uploaded JSON file',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmIdentityProviderInstances = os
  .route({
    method: 'GET',
    path: '/{realm}/identity-provider/instances',
    tags: ['Identity Providers'],
    summary: 'Get identity providers',
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmIdentityProviderInstances = os
  .route({
    method: 'POST',
    path: '/{realm}/identity-provider/instances',
    tags: ['Identity Providers'],
    summary: 'Create a new identity provider',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmIdentityProviderInstancesAlias = os
  .route({
    method: 'GET',
    path: '/{realm}/identity-provider/instances/{alias}',
    tags: ['Identity Providers'],
    summary: 'Get the identity provider',
  })
  .input(v.object({ realm: v.string(), alias: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmIdentityProviderInstancesAlias = os
  .route({
    method: 'PUT',
    path: '/{realm}/identity-provider/instances/{alias}',
    tags: ['Identity Providers'],
    summary: 'Update the identity provider',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmIdentityProviderInstancesAlias = os
  .route({
    method: 'DELETE',
    path: '/{realm}/identity-provider/instances/{alias}',
    tags: ['Identity Providers'],
    summary: 'Delete the identity provider',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), alias: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmIdentityProviderInstancesAliasExport = os
  .route({
    method: 'GET',
    path: '/{realm}/identity-provider/instances/{alias}/export',
    tags: ['Identity Providers'],
    summary: 'Export public broker configuration for identity provider',
  })
  .input(v.object({ realm: v.string(), alias: v.string(), format: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmIdentityProviderInstancesAliasManagementPermissions = os
  .route({
    method: 'GET',
    path: '/{realm}/identity-provider/instances/{alias}/management/permissions',
    tags: ['Identity Providers'],
    summary:
      'Return object stating whether client Authorization permissions have been initialized or not and a reference',
  })
  .input(v.object({ realm: v.string(), alias: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmIdentityProviderInstancesAliasManagementPermissions = os
  .route({
    method: 'PUT',
    path: '/{realm}/identity-provider/instances/{alias}/management/permissions',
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
      scopePermissions: v.optional(v.any()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmIdentityProviderInstancesAliasMapperTypes = os
  .route({
    method: 'GET',
    path: '/{realm}/identity-provider/instances/{alias}/mapper-types',
    tags: ['Identity Providers'],
    summary: 'Get mapper types for identity provider',
  })
  .input(v.object({ realm: v.string(), alias: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmIdentityProviderInstancesAliasMappers = os
  .route({
    method: 'GET',
    path: '/{realm}/identity-provider/instances/{alias}/mappers',
    tags: ['Identity Providers'],
    summary: 'Get mappers for identity provider',
  })
  .input(v.object({ realm: v.string(), alias: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmIdentityProviderInstancesAliasMappers = os
  .route({
    method: 'POST',
    path: '/{realm}/identity-provider/instances/{alias}/mappers',
    tags: ['Identity Providers'],
    summary: 'Add a mapper to identity provider',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmIdentityProviderInstancesAliasMappersId = os
  .route({
    method: 'GET',
    path: '/{realm}/identity-provider/instances/{alias}/mappers/{id}',
    tags: ['Identity Providers'],
    summary: 'Get mapper by id for the identity provider',
  })
  .input(v.object({ realm: v.string(), alias: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmIdentityProviderInstancesAliasMappersId = os
  .route({
    method: 'PUT',
    path: '/{realm}/identity-provider/instances/{alias}/mappers/{id}',
    tags: ['Identity Providers'],
    summary: 'Update a mapper for the identity provider',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmIdentityProviderInstancesAliasMappersId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/identity-provider/instances/{alias}/mappers/{id}',
    tags: ['Identity Providers'],
    summary: 'Delete a mapper for the identity provider',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), alias: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmIdentityProviderProvidersProviderId = os
  .route({
    method: 'GET',
    path: '/{realm}/identity-provider/providers/{provider_id}',
    tags: ['Identity Providers'],
    summary: 'Get identity providers',
  })
  .input(v.object({ realm: v.string(), provider_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmKeys = os
  .route({ method: 'GET', path: '/{realm}/keys', tags: ['Key'] })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmLogoutAll = os
  .route({
    method: 'POST',
    path: '/{realm}/logout-all',
    tags: ['Realms Admin'],
    summary: 'Removes all user sessions.',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmPartialExport = os
  .route({
    method: 'POST',
    path: '/{realm}/partial-export',
    tags: ['Realms Admin'],
    summary: 'Partial export of existing realm into a JSON file.',
    successStatus: 201,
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmPartialImport = os
  .route({
    method: 'POST',
    path: '/{realm}/partialImport',
    tags: ['Realms Admin'],
    summary: 'Partial import from a JSON file to an existing realm.',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmPushRevocation = os
  .route({
    method: 'POST',
    path: '/{realm}/push-revocation',
    tags: ['Realms Admin'],
    summary:
      'Push the realm’s revocation policy to any client that has an admin url associated with it.',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmRoles = os
  .route({
    method: 'GET',
    path: '/{realm}/roles',
    tags: ['Roles'],
    summary: 'Get all roles for the realm or client',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmRoles = os
  .route({
    method: 'POST',
    path: '/{realm}/roles',
    tags: ['Roles'],
    summary: 'Create a new role for the realm or client',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmRolesByIdRoleId = os
  .route({
    method: 'GET',
    path: '/{realm}/roles-by-id/{role-id}',
    tags: ['Roles (by ID)'],
    summary: 'Get a specific role’s representation',
  })
  .input(v.object({ realm: v.string(), 'role-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmRolesByIdRoleId = os
  .route({
    method: 'PUT',
    path: '/{realm}/roles-by-id/{role-id}',
    tags: ['Roles (by ID)'],
    summary: 'Update the role',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmRolesByIdRoleId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/roles-by-id/{role-id}',
    tags: ['Roles (by ID)'],
    summary: 'Delete the role',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'role-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmRolesByIdRoleIdComposites = os
  .route({
    method: 'GET',
    path: '/{realm}/roles-by-id/{role-id}/composites',
    tags: ['Roles (by ID)'],
    summary:
      'Get role’s children   Returns a set of role’s children provided the role is a composite.',
  })
  .input(v.object({ realm: v.string(), 'role-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmRolesByIdRoleIdComposites = os
  .route({
    method: 'POST',
    path: '/{realm}/roles-by-id/{role-id}/composites',
    tags: ['Roles (by ID)'],
    summary: 'Make the role a composite role by associating some child roles',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), 'role-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmRolesByIdRoleIdComposites = os
  .route({
    method: 'DELETE',
    path: '/{realm}/roles-by-id/{role-id}/composites',
    tags: ['Roles (by ID)'],
    summary: 'Remove a set of roles from the role’s composite',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'role-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmRolesByIdRoleIdCompositesClientsClient = os
  .route({
    method: 'GET',
    path: '/{realm}/roles-by-id/{role-id}/composites/clients/{client}',
    tags: ['Roles (by ID)'],
    summary: 'Get client-level roles for the client that are in the role’s composite',
  })
  .input(v.object({ realm: v.string(), 'role-id': v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmRolesByIdRoleIdCompositesRealm = os
  .route({
    method: 'GET',
    path: '/{realm}/roles-by-id/{role-id}/composites/realm',
    tags: ['Roles (by ID)'],
    summary: 'Get realm-level roles that are in the role’s composite',
  })
  .input(v.object({ realm: v.string(), 'role-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmRolesByIdRoleIdManagementPermissions = os
  .route({
    method: 'GET',
    path: '/{realm}/roles-by-id/{role-id}/management/permissions',
    tags: ['Roles (by ID)'],
    summary:
      'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
  })
  .input(v.object({ realm: v.string(), 'role-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmRolesByIdRoleIdManagementPermissions = os
  .route({
    method: 'PUT',
    path: '/{realm}/roles-by-id/{role-id}/management/permissions',
    tags: ['Roles (by ID)'],
    summary:
      'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
  })
  .input(
    v.object({
      realm: v.string(),
      'role-id': v.string(),
      enabled: v.optional(v.boolean()),
      resource: v.optional(v.string()),
      scopePermissions: v.optional(v.any()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmRolesRoleName = os
  .route({
    method: 'GET',
    path: '/{realm}/roles/{role-name}',
    tags: ['Roles'],
    summary: 'Get a role by name',
  })
  .input(v.object({ realm: v.string(), 'role-name': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmRolesRoleName = os
  .route({
    method: 'PUT',
    path: '/{realm}/roles/{role-name}',
    tags: ['Roles'],
    summary: 'Update a role by name',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmRolesRoleName = os
  .route({
    method: 'DELETE',
    path: '/{realm}/roles/{role-name}',
    tags: ['Roles'],
    summary: 'Delete a role by name',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'role-name': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmRolesRoleNameComposites = os
  .route({
    method: 'GET',
    path: '/{realm}/roles/{role-name}/composites',
    tags: ['Roles'],
    summary: 'Get composites of the role',
  })
  .input(v.object({ realm: v.string(), 'role-name': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmRolesRoleNameComposites = os
  .route({
    method: 'POST',
    path: '/{realm}/roles/{role-name}/composites',
    tags: ['Roles'],
    summary: 'Add a composite to the role',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), 'role-name': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmRolesRoleNameComposites = os
  .route({
    method: 'DELETE',
    path: '/{realm}/roles/{role-name}/composites',
    tags: ['Roles'],
    summary: 'Remove roles from the role’s composite',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), 'role-name': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmRolesRoleNameCompositesClientsClient = os
  .route({
    method: 'GET',
    path: '/{realm}/roles/{role-name}/composites/clients/{client}',
    tags: ['Roles'],
    summary: 'An app-level roles for the specified app for the role’s composite',
  })
  .input(v.object({ realm: v.string(), 'role-name': v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmRolesRoleNameCompositesRealm = os
  .route({
    method: 'GET',
    path: '/{realm}/roles/{role-name}/composites/realm',
    tags: ['Roles'],
    summary: 'Get realm-level roles of the role’s composite',
  })
  .input(v.object({ realm: v.string(), 'role-name': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmRolesRoleNameGroups = os
  .route({
    method: 'GET',
    path: '/{realm}/roles/{role-name}/groups',
    tags: ['Roles'],
    summary: 'Return List of Groups that have the specified role name',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmRolesRoleNameManagementPermissions = os
  .route({
    method: 'GET',
    path: '/{realm}/roles/{role-name}/management/permissions',
    tags: ['Roles'],
    summary:
      'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
  })
  .input(v.object({ realm: v.string(), 'role-name': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmRolesRoleNameManagementPermissions = os
  .route({
    method: 'PUT',
    path: '/{realm}/roles/{role-name}/management/permissions',
    tags: ['Roles'],
    summary:
      'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
  })
  .input(
    v.object({
      realm: v.string(),
      'role-name': v.string(),
      enabled: v.optional(v.boolean()),
      resource: v.optional(v.string()),
      scopePermissions: v.optional(v.any()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmRolesRoleNameUsers = os
  .route({
    method: 'GET',
    path: '/{realm}/roles/{role-name}/users',
    tags: ['Roles'],
    summary: 'Return List of Users that have the specified role name',
  })
  .input(
    v.object({
      realm: v.string(),
      'role-name': v.string(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmSessionsSession = os
  .route({
    method: 'DELETE',
    path: '/{realm}/sessions/{session}',
    tags: ['Realms Admin'],
    summary: 'Remove a specific user session.',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), session: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmTestLDAPConnection = os
  .route({
    method: 'POST',
    path: '/{realm}/testLDAPConnection',
    tags: ['Realms Admin'],
    summary: 'Test LDAP connection',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmTestSMTPConnection = os
  .route({
    method: 'POST',
    path: '/{realm}/testSMTPConnection',
    tags: ['Realms Admin'],
    successStatus: 201,
  })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUserStorageIdName = os
  .route({
    method: 'GET',
    path: '/{realm}/user-storage/{id}/name',
    tags: ['User Storage Provider'],
    summary:
      'Need this for admin console to display simple name of provider when displaying user detail   KEYCLOAK-4328',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmUserStorageIdRemoveImportedUsers = os
  .route({
    method: 'POST',
    path: '/{realm}/user-storage/{id}/remove-imported-users',
    tags: ['User Storage Provider'],
    summary: 'Remove imported users',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmUserStorageIdSync = os
  .route({
    method: 'POST',
    path: '/{realm}/user-storage/{id}/sync',
    tags: ['User Storage Provider'],
    summary: 'Trigger sync of users   Action can be "triggerFullSync" or "triggerChangedUsersSync"',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), id: v.string(), action: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmUserStorageIdUnlinkUsers = os
  .route({
    method: 'POST',
    path: '/{realm}/user-storage/{id}/unlink-users',
    tags: ['User Storage Provider'],
    summary: 'Unlink imported users from a storage provider',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmUserStorageParentIdMappersIdSync = os
  .route({
    method: 'POST',
    path: '/{realm}/user-storage/{parentId}/mappers/{id}/sync',
    tags: ['User Storage Provider'],
    summary:
      'Trigger sync of mapper data related to ldap mapper (roles, groups, …​)   direction is "fedToKeycloak" or "keycloakToFed"',
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      parentId: v.string(),
      id: v.string(),
      direction: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsers = os
  .route({
    method: 'GET',
    path: '/{realm}/users',
    tags: ['Users'],
    summary: 'Get users   Returns a list of users, filtered according to query parameters',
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
      username: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmUsers = os
  .route({
    method: 'POST',
    path: '/{realm}/users',
    tags: ['Users'],
    summary: 'Create a new user   Username must be unique.',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersManagementPermissions = os
  .route({ method: 'GET', path: '/{realm}/users-management-permissions', tags: ['Realms Admin'] })
  .input(v.object({ realm: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmUsersManagementPermissions = os
  .route({ method: 'PUT', path: '/{realm}/users-management-permissions', tags: ['Realms Admin'] })
  .input(
    v.object({
      realm: v.string(),
      enabled: v.optional(v.boolean()),
      resource: v.optional(v.string()),
      scopePermissions: v.optional(v.any()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersCount = os
  .route({
    method: 'GET',
    path: '/{realm}/users/count',
    tags: ['Users'],
    summary: 'Returns the number of users that match the given criteria.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersId = os
  .route({
    method: 'GET',
    path: '/{realm}/users/{id}',
    tags: ['Users'],
    summary: 'Get representation of the user',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmUsersId = os
  .route({
    method: 'PUT',
    path: '/{realm}/users/{id}',
    tags: ['Users'],
    summary: 'Update the user',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmUsersId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/users/{id}',
    tags: ['Users'],
    summary: 'Delete the user',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdConfiguredUserStorageCredentialTypes = os
  .route({
    method: 'GET',
    path: '/{realm}/users/{id}/configured-user-storage-credential-types',
    tags: ['Users'],
    summary:
      'Return credential types, which are provided by the user storage where user is stored.',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdConsents = os
  .route({
    method: 'GET',
    path: '/{realm}/users/{id}/consents',
    tags: ['Users'],
    summary: 'Get consents granted by the user',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmUsersIdConsentsClient = os
  .route({
    method: 'DELETE',
    path: '/{realm}/users/{id}/consents/{client}',
    tags: ['Users'],
    summary: 'Revoke consent and offline tokens for particular client from user',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdCredentials = os
  .route({ method: 'GET', path: '/{realm}/users/{id}/credentials', tags: ['Users'] })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmUsersIdCredentialsCredentialId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/users/{id}/credentials/{credentialId}',
    tags: ['Users'],
    summary: 'Remove a credential for a user',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string(), credentialId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmUsersIdCredentialsCredentialIdMoveAfterNewPreviousCredentialId = os
  .route({
    method: 'POST',
    path: '/{realm}/users/{id}/credentials/{credentialId}/moveAfter/{newPreviousCredentialId}',
    tags: ['Users'],
    summary: 'Move a credential to a position behind another credential',
    successStatus: 201,
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.string(),
      credentialId: v.string(),
      newPreviousCredentialId: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmUsersIdCredentialsCredentialIdMoveToFirst = os
  .route({
    method: 'POST',
    path: '/{realm}/users/{id}/credentials/{credentialId}/moveToFirst',
    tags: ['Users'],
    summary: 'Move a credential to a first position in the credentials list of the user',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), id: v.string(), credentialId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmUsersIdCredentialsCredentialIdUserLabel = os
  .route({
    method: 'PUT',
    path: '/{realm}/users/{id}/credentials/{credentialId}/userLabel',
    tags: ['Users'],
    summary: 'Update a credential label for a user',
  })
  .input(v.object({ realm: v.string(), id: v.string(), credentialId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmUsersIdDisableCredentialTypes = os
  .route({
    method: 'PUT',
    path: '/{realm}/users/{id}/disable-credential-types',
    tags: ['Users'],
    summary: 'Disable all credentials for a user of a specific type',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmUsersIdExecuteActionsEmail = os
  .route({
    method: 'PUT',
    path: '/{realm}/users/{id}/execute-actions-email',
    tags: ['Users'],
    summary:
      'Send a update account email to the user   An email contains a link the user can click to perform a set of required actions.',
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.string(),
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

export const getRealmUsersIdFederatedIdentity = os
  .route({
    method: 'GET',
    path: '/{realm}/users/{id}/federated-identity',
    tags: ['Users'],
    summary: 'Get social logins associated with the user',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmUsersIdFederatedIdentityProvider = os
  .route({
    method: 'POST',
    path: '/{realm}/users/{id}/federated-identity/{provider}',
    tags: ['Users'],
    summary: 'Add a social login provider to the user',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmUsersIdFederatedIdentityProvider = os
  .route({
    method: 'DELETE',
    path: '/{realm}/users/{id}/federated-identity/{provider}',
    tags: ['Users'],
    summary: 'Remove a social login provider from user',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string(), provider: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdGroups = os
  .route({ method: 'GET', path: '/{realm}/users/{id}/groups', tags: ['Users'] })
  .input(
    v.object({
      realm: v.string(),
      id: v.string(),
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
      search: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdGroupsCount = os
  .route({ method: 'GET', path: '/{realm}/users/{id}/groups/count', tags: ['Users'] })
  .input(v.object({ realm: v.string(), id: v.string(), search: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmUsersIdGroupsGroupId = os
  .route({ method: 'PUT', path: '/{realm}/users/{id}/groups/{groupId}', tags: ['Users'] })
  .input(v.object({ realm: v.string(), id: v.string(), groupId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmUsersIdGroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/users/{id}/groups/{groupId}',
    tags: ['Users'],
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string(), groupId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmUsersIdImpersonation = os
  .route({
    method: 'POST',
    path: '/{realm}/users/{id}/impersonation',
    tags: ['Users'],
    summary: 'Impersonate the user',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmUsersIdLogout = os
  .route({
    method: 'POST',
    path: '/{realm}/users/{id}/logout',
    tags: ['Users'],
    summary:
      'Remove all user sessions associated with the user   Also send notification to all clients that have an admin URL to invalidate the sessions for the particular user.',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdOfflineSessionsClientId = os
  .route({
    method: 'GET',
    path: '/{realm}/users/{id}/offline-sessions/{clientId}',
    tags: ['Users'],
    summary: 'Get offline sessions associated with the user and client',
  })
  .input(v.object({ realm: v.string(), id: v.string(), clientId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmUsersIdResetPassword = os
  .route({
    method: 'PUT',
    path: '/{realm}/users/{id}/reset-password',
    tags: ['Users'],
    summary: 'Set up a new password for the user.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdRoleMappings = os
  .route({
    method: 'GET',
    path: '/{realm}/users/{id}/role-mappings',
    tags: ['Role Mapper'],
    summary: 'Get role mappings',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdRoleMappingsClientsClient = os
  .route({
    method: 'GET',
    path: '/{realm}/users/{id}/role-mappings/clients/{client}',
    tags: ['Client Role Mappings'],
    summary: 'Get client-level role mappings for the user, and the app',
  })
  .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmUsersIdRoleMappingsClientsClient = os
  .route({
    method: 'POST',
    path: '/{realm}/users/{id}/role-mappings/clients/{client}',
    tags: ['Client Role Mappings'],
    summary: 'Add client-level roles to the user role mapping',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmUsersIdRoleMappingsClientsClient = os
  .route({
    method: 'DELETE',
    path: '/{realm}/users/{id}/role-mappings/clients/{client}',
    tags: ['Client Role Mappings'],
    summary: 'Delete client-level roles from user role mapping',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdRoleMappingsClientsClientAvailable = os
  .route({
    method: 'GET',
    path: '/{realm}/users/{id}/role-mappings/clients/{client}/available',
    tags: ['Client Role Mappings'],
    summary: 'Get available client-level roles that can be mapped to the user',
  })
  .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdRoleMappingsClientsClientComposite = os
  .route({
    method: 'GET',
    path: '/{realm}/users/{id}/role-mappings/clients/{client}/composite',
    tags: ['Client Role Mappings'],
    summary: 'Get effective client-level role mappings   This recurses any composite roles',
  })
  .input(v.object({ realm: v.string(), id: v.string(), client: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdRoleMappingsRealm = os
  .route({
    method: 'GET',
    path: '/{realm}/users/{id}/role-mappings/realm',
    tags: ['Role Mapper'],
    summary: 'Get realm-level role mappings',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmUsersIdRoleMappingsRealm = os
  .route({
    method: 'POST',
    path: '/{realm}/users/{id}/role-mappings/realm',
    tags: ['Role Mapper'],
    summary: 'Add realm-level role mappings to the user',
    successStatus: 201,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmUsersIdRoleMappingsRealm = os
  .route({
    method: 'DELETE',
    path: '/{realm}/users/{id}/role-mappings/realm',
    tags: ['Role Mapper'],
    summary: 'Delete realm-level role mappings',
    successStatus: 204,
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdRoleMappingsRealmAvailable = os
  .route({
    method: 'GET',
    path: '/{realm}/users/{id}/role-mappings/realm/available',
    tags: ['Role Mapper'],
    summary: 'Get realm-level roles that can be mapped',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdRoleMappingsRealmComposite = os
  .route({
    method: 'GET',
    path: '/{realm}/users/{id}/role-mappings/realm/composite',
    tags: ['Role Mapper'],
    summary:
      'Get effective realm-level role mappings   This will recurse all composite roles to get the result.',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmUsersIdSendVerifyEmail = os
  .route({
    method: 'PUT',
    path: '/{realm}/users/{id}/send-verify-email',
    tags: ['Users'],
    summary:
      'Send an email-verification email to the user   An email contains a link the user can click to verify their email address.',
  })
  .input(
    v.object({
      realm: v.string(),
      id: v.string(),
      client_id: v.optional(v.string()),
      redirect_uri: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdSessions = os
  .route({
    method: 'GET',
    path: '/{realm}/users/{id}/sessions',
    tags: ['Users'],
    summary: 'Get sessions associated with the user',
  })
  .input(v.object({ realm: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
