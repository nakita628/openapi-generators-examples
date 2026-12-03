import { oc } from '@orpc/contract'
import * as z from 'zod'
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
} from './components'

export const contract = {
  get: oc.route({
    method: 'GET',
    path: '/',
    tags: ['Root'],
    summary:
      'Get themes, social providers, auth providers, and event listeners available on this server',
  }),
  post: oc
    .route({
      method: 'POST',
      path: '/',
      tags: ['Realms Admin'],
      summary: 'Import a realm   Imports a realm from a full representation of that realm.',
      successStatus: 201,
    })
    .input(RealmRepresentationSchema),
  getIdName: oc
    .route({
      method: 'GET',
      path: '/{id}/name',
      tags: ['User Storage Provider'],
      summary:
        'Need this for admin console to display simple name of provider when displaying client detail   KEYCLOAK-4328',
    })
    .input(z.object({ id: z.string() })),
  getRealm: oc
    .route({
      method: 'GET',
      path: '/{realm}',
      tags: ['Realms Admin'],
      summary:
        'Get the top-level representation of the realm   It will not include nested information like User and Client representations.',
    })
    .input(z.object({ realm: z.string() })),
  putRealm: oc
    .route({
      method: 'PUT',
      path: '/{realm}',
      tags: ['Realms Admin'],
      summary:
        'Update the top-level information of the realm   Any user, roles or client information in the representation  will be ignored.',
    })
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
    ),
  deleteRealm: oc
    .route({
      method: 'DELETE',
      path: '/{realm}',
      tags: ['Realms Admin'],
      summary: 'Delete the realm',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string() })),
  getRealmAdminEvents: oc
    .route({
      method: 'GET',
      path: '/{realm}/admin-events',
      tags: ['Realms Admin'],
      summary:
        'Get admin events   Returns all admin events, or filters events based on URL query parameters listed here',
    })
    .input(
      z.object({
        realm: z.string(),
        authClient: z.string().exactOptional(),
        authIpAddress: z.string().exactOptional(),
        authRealm: z.string().exactOptional(),
        authUser: z.string().exactOptional(),
        dateFrom: z.string().exactOptional(),
        dateTo: z.string().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        operationTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        resourcePath: z.string().exactOptional(),
        resourceTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
  deleteRealmAdminEvents: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/admin-events',
      tags: ['Realms Admin'],
      summary: 'Delete all admin events',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string() })),
  deleteRealmAttackDetectionBruteForceUsers: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/attack-detection/brute-force/users',
      tags: ['Attack Detection'],
      summary:
        'Clear any user login failures for all users   This can release temporary disabled users',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string() })),
  getRealmAttackDetectionBruteForceUsersUserId: oc
    .route({
      method: 'GET',
      path: '/{realm}/attack-detection/brute-force/users/{userId}',
      tags: ['Attack Detection'],
      summary: 'Get status of a username in brute force detection',
    })
    .input(z.object({ realm: z.string(), userId: z.string() })),
  deleteRealmAttackDetectionBruteForceUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/attack-detection/brute-force/users/{userId}',
      tags: ['Attack Detection'],
      summary:
        'Clear any user login failures for the user   This can release temporary disabled user',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), userId: z.string() })),
  getRealmAuthenticationAuthenticatorProviders: oc
    .route({
      method: 'GET',
      path: '/{realm}/authentication/authenticator-providers',
      tags: ['Authentication Management'],
      summary: 'Get authenticator providers   Returns a list of authenticator providers.',
    })
    .input(z.object({ realm: z.string() })),
  getRealmAuthenticationClientAuthenticatorProviders: oc
    .route({
      method: 'GET',
      path: '/{realm}/authentication/client-authenticator-providers',
      tags: ['Authentication Management'],
      summary:
        'Get client authenticator providers   Returns a list of client authenticator providers.',
    })
    .input(z.object({ realm: z.string() })),
  getRealmAuthenticationConfigDescriptionProviderId: oc
    .route({
      method: 'GET',
      path: '/{realm}/authentication/config-description/{providerId}',
      tags: ['Authentication Management'],
      summary: 'Get authenticator provider’s configuration description',
    })
    .input(z.object({ realm: z.string(), providerId: z.string() })),
  getRealmAuthenticationConfigId: oc
    .route({
      method: 'GET',
      path: '/{realm}/authentication/config/{id}',
      tags: ['Authentication Management'],
      summary: 'Get authenticator configuration',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  putRealmAuthenticationConfigId: oc
    .route({
      method: 'PUT',
      path: '/{realm}/authentication/config/{id}',
      tags: ['Authentication Management'],
      summary: 'Update authenticator configuration',
    })
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        alias: z.string().exactOptional(),
        config: z.any().exactOptional(),
      }),
    ),
  deleteRealmAuthenticationConfigId: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/authentication/config/{id}',
      tags: ['Authentication Management'],
      summary: 'Delete authenticator configuration',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  postRealmAuthenticationExecutions: oc
    .route({
      method: 'POST',
      path: '/{realm}/authentication/executions',
      tags: ['Authentication Management'],
      summary: 'Add new authentication execution',
      successStatus: 201,
    })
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
    ),
  getRealmAuthenticationExecutionsExecutionId: oc
    .route({
      method: 'GET',
      path: '/{realm}/authentication/executions/{executionId}',
      tags: ['Authentication Management'],
      summary: 'Get Single Execution',
    })
    .input(z.object({ realm: z.string(), executionId: z.string() })),
  deleteRealmAuthenticationExecutionsExecutionId: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/authentication/executions/{executionId}',
      tags: ['Authentication Management'],
      summary: 'Delete execution',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), executionId: z.string() })),
  postRealmAuthenticationExecutionsExecutionIdConfig: oc
    .route({
      method: 'POST',
      path: '/{realm}/authentication/executions/{executionId}/config',
      tags: ['Authentication Management'],
      summary: 'Update execution with new configuration',
      successStatus: 201,
    })
    .input(
      z.object({
        realm: z.string(),
        executionId: z.string(),
        alias: z.string().exactOptional(),
        config: z.any().exactOptional(),
        id: z.string().exactOptional(),
      }),
    ),
  postRealmAuthenticationExecutionsExecutionIdLowerPriority: oc
    .route({
      method: 'POST',
      path: '/{realm}/authentication/executions/{executionId}/lower-priority',
      tags: ['Authentication Management'],
      summary: 'Lower execution’s priority',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), executionId: z.string() })),
  postRealmAuthenticationExecutionsExecutionIdRaisePriority: oc
    .route({
      method: 'POST',
      path: '/{realm}/authentication/executions/{executionId}/raise-priority',
      tags: ['Authentication Management'],
      summary: 'Raise execution’s priority',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), executionId: z.string() })),
  getRealmAuthenticationFlows: oc
    .route({
      method: 'GET',
      path: '/{realm}/authentication/flows',
      tags: ['Authentication Management'],
      summary: 'Get authentication flows   Returns a list of authentication flows.',
    })
    .input(z.object({ realm: z.string() })),
  postRealmAuthenticationFlows: oc
    .route({
      method: 'POST',
      path: '/{realm}/authentication/flows',
      tags: ['Authentication Management'],
      summary: 'Create a new authentication flow',
      successStatus: 201,
    })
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
    ),
  postRealmAuthenticationFlowsFlowAliasCopy: oc
    .route({
      method: 'POST',
      path: '/{realm}/authentication/flows/{flowAlias}/copy',
      tags: ['Authentication Management'],
      summary:
        "Copy existing authentication flow under a new name   The new name is given as 'newName' attribute of the passed JSON object",
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), flowAlias: z.string() })),
  getRealmAuthenticationFlowsFlowAliasExecutions: oc
    .route({
      method: 'GET',
      path: '/{realm}/authentication/flows/{flowAlias}/executions',
      tags: ['Authentication Management'],
      summary: 'Get authentication executions for a flow',
    })
    .input(z.object({ realm: z.string(), flowAlias: z.string() })),
  putRealmAuthenticationFlowsFlowAliasExecutions: oc
    .route({
      method: 'PUT',
      path: '/{realm}/authentication/flows/{flowAlias}/executions',
      tags: ['Authentication Management'],
      summary: 'Update authentication executions of a flow',
    })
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
    ),
  postRealmAuthenticationFlowsFlowAliasExecutionsExecution: oc
    .route({
      method: 'POST',
      path: '/{realm}/authentication/flows/{flowAlias}/executions/execution',
      tags: ['Authentication Management'],
      summary: 'Add new authentication execution to a flow',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), flowAlias: z.string() })),
  postRealmAuthenticationFlowsFlowAliasExecutionsFlow: oc
    .route({
      method: 'POST',
      path: '/{realm}/authentication/flows/{flowAlias}/executions/flow',
      tags: ['Authentication Management'],
      summary: 'Add new flow with new execution to existing flow',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), flowAlias: z.string() })),
  getRealmAuthenticationFlowsId: oc
    .route({
      method: 'GET',
      path: '/{realm}/authentication/flows/{id}',
      tags: ['Authentication Management'],
      summary: 'Get authentication flow for id',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  putRealmAuthenticationFlowsId: oc
    .route({
      method: 'PUT',
      path: '/{realm}/authentication/flows/{id}',
      tags: ['Authentication Management'],
      summary: 'Update an authentication flow',
    })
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
    ),
  deleteRealmAuthenticationFlowsId: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/authentication/flows/{id}',
      tags: ['Authentication Management'],
      summary: 'Delete an authentication flow',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmAuthenticationFormActionProviders: oc
    .route({
      method: 'GET',
      path: '/{realm}/authentication/form-action-providers',
      tags: ['Authentication Management'],
      summary: 'Get form action providers   Returns a list of form action providers.',
    })
    .input(z.object({ realm: z.string() })),
  getRealmAuthenticationFormProviders: oc
    .route({
      method: 'GET',
      path: '/{realm}/authentication/form-providers',
      tags: ['Authentication Management'],
      summary: 'Get form providers   Returns a list of form providers.',
    })
    .input(z.object({ realm: z.string() })),
  getRealmAuthenticationPerClientConfigDescription: oc
    .route({
      method: 'GET',
      path: '/{realm}/authentication/per-client-config-description',
      tags: ['Authentication Management'],
      summary: 'Get configuration descriptions for all clients',
    })
    .input(z.object({ realm: z.string() })),
  postRealmAuthenticationRegisterRequiredAction: oc
    .route({
      method: 'POST',
      path: '/{realm}/authentication/register-required-action',
      tags: ['Authentication Management'],
      summary: 'Register a new required actions',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string() })),
  getRealmAuthenticationRequiredActions: oc
    .route({
      method: 'GET',
      path: '/{realm}/authentication/required-actions',
      tags: ['Authentication Management'],
      summary: 'Get required actions   Returns a list of required actions.',
    })
    .input(z.object({ realm: z.string() })),
  getRealmAuthenticationRequiredActionsAlias: oc
    .route({
      method: 'GET',
      path: '/{realm}/authentication/required-actions/{alias}',
      tags: ['Authentication Management'],
      summary: 'Get required action for alias',
    })
    .input(z.object({ realm: z.string(), alias: z.string() })),
  putRealmAuthenticationRequiredActionsAlias: oc
    .route({
      method: 'PUT',
      path: '/{realm}/authentication/required-actions/{alias}',
      tags: ['Authentication Management'],
      summary: 'Update required action',
    })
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
    ),
  deleteRealmAuthenticationRequiredActionsAlias: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/authentication/required-actions/{alias}',
      tags: ['Authentication Management'],
      summary: 'Delete required action',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), alias: z.string() })),
  postRealmAuthenticationRequiredActionsAliasLowerPriority: oc
    .route({
      method: 'POST',
      path: '/{realm}/authentication/required-actions/{alias}/lower-priority',
      tags: ['Authentication Management'],
      summary: 'Lower required action’s priority',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), alias: z.string() })),
  postRealmAuthenticationRequiredActionsAliasRaisePriority: oc
    .route({
      method: 'POST',
      path: '/{realm}/authentication/required-actions/{alias}/raise-priority',
      tags: ['Authentication Management'],
      summary: 'Raise required action’s priority',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), alias: z.string() })),
  getRealmAuthenticationUnregisteredRequiredActions: oc
    .route({
      method: 'GET',
      path: '/{realm}/authentication/unregistered-required-actions',
      tags: ['Authentication Management'],
      summary:
        'Get unregistered required actions   Returns a list of unregistered required actions.',
    })
    .input(z.object({ realm: z.string() })),
  postRealmClearKeysCache: oc
    .route({
      method: 'POST',
      path: '/{realm}/clear-keys-cache',
      tags: ['Realms Admin'],
      summary: 'Clear cache of external public keys (Public keys of clients or Identity providers)',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string() })),
  postRealmClearRealmCache: oc
    .route({
      method: 'POST',
      path: '/{realm}/clear-realm-cache',
      tags: ['Realms Admin'],
      summary: 'Clear realm cache',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string() })),
  postRealmClearUserCache: oc
    .route({
      method: 'POST',
      path: '/{realm}/clear-user-cache',
      tags: ['Realms Admin'],
      summary: 'Clear user cache',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string() })),
  postRealmClientDescriptionConverter: oc
    .route({
      method: 'POST',
      path: '/{realm}/client-description-converter',
      tags: ['Realms Admin'],
      summary: 'Base path for importing clients under this realm.',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string() })),
  getRealmClientRegistrationPolicyProviders: oc
    .route({
      method: 'GET',
      path: '/{realm}/client-registration-policy/providers',
      tags: ['Client Registration Policy'],
      summary: 'Base path for retrieve providers with the configProperties properly filled',
    })
    .input(z.object({ realm: z.string() })),
  getRealmClientScopes: oc
    .route({
      method: 'GET',
      path: '/{realm}/client-scopes',
      tags: ['Client Scopes'],
      summary:
        'Get client scopes belonging to the realm   Returns a list of client scopes belonging to the realm',
    })
    .input(z.object({ realm: z.string() })),
  postRealmClientScopes: oc
    .route({
      method: 'POST',
      path: '/{realm}/client-scopes',
      tags: ['Client Scopes'],
      summary: 'Create a new client scope   Client Scope’s name must be unique!',
      successStatus: 201,
    })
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
    ),
  getRealmClientScopesId1ProtocolMappersModelsId2: oc
    .route({
      method: 'GET',
      path: '/{realm}/client-scopes/{id1}/protocol-mappers/models/{id2}',
      tags: ['Protocol Mappers'],
      summary: 'Get mapper by id',
    })
    .input(z.object({ realm: z.string(), id1: z.string(), id2: z.string() })),
  putRealmClientScopesId1ProtocolMappersModelsId2: oc
    .route({
      method: 'PUT',
      path: '/{realm}/client-scopes/{id1}/protocol-mappers/models/{id2}',
      tags: ['Protocol Mappers'],
      summary: 'Update the mapper',
    })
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
    ),
  deleteRealmClientScopesId1ProtocolMappersModelsId2: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/client-scopes/{id1}/protocol-mappers/models/{id2}',
      tags: ['Protocol Mappers'],
      summary: 'Delete the mapper',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id1: z.string(), id2: z.string() })),
  getRealmClientScopesId: oc
    .route({
      method: 'GET',
      path: '/{realm}/client-scopes/{id}',
      tags: ['Client Scopes'],
      summary: 'Get representation of the client scope',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  putRealmClientScopesId: oc
    .route({
      method: 'PUT',
      path: '/{realm}/client-scopes/{id}',
      tags: ['Client Scopes'],
      summary: 'Update the client scope',
    })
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
    ),
  deleteRealmClientScopesId: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/client-scopes/{id}',
      tags: ['Client Scopes'],
      summary: 'Delete the client scope',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  postRealmClientScopesIdProtocolMappersAddModels: oc
    .route({
      method: 'POST',
      path: '/{realm}/client-scopes/{id}/protocol-mappers/add-models',
      tags: ['Protocol Mappers'],
      summary: 'Create multiple mappers',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmClientScopesIdProtocolMappersModels: oc
    .route({
      method: 'GET',
      path: '/{realm}/client-scopes/{id}/protocol-mappers/models',
      tags: ['Protocol Mappers'],
      summary: 'Get mappers',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  postRealmClientScopesIdProtocolMappersModels: oc
    .route({
      method: 'POST',
      path: '/{realm}/client-scopes/{id}/protocol-mappers/models',
      tags: ['Protocol Mappers'],
      summary: 'Create a mapper',
      successStatus: 201,
    })
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        config: z.any().exactOptional(),
        name: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        protocolMapper: z.string().exactOptional(),
      }),
    ),
  getRealmClientScopesIdProtocolMappersProtocolProtocol: oc
    .route({
      method: 'GET',
      path: '/{realm}/client-scopes/{id}/protocol-mappers/protocol/{protocol}',
      tags: ['Protocol Mappers'],
      summary: 'Get mappers by name for a specific protocol',
    })
    .input(z.object({ realm: z.string(), id: z.string(), protocol: z.string() })),
  getRealmClientScopesIdScopeMappings: oc
    .route({
      method: 'GET',
      path: '/{realm}/client-scopes/{id}/scope-mappings',
      tags: ['Scope Mappings'],
      summary: 'Get all scope mappings for the client',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmClientScopesIdScopeMappingsClientsClient: oc
    .route({
      method: 'GET',
      path: '/{realm}/client-scopes/{id}/scope-mappings/clients/{client}',
      tags: ['Scope Mappings'],
      summary: 'Get the roles associated with a client’s scope   Returns roles for the client.',
    })
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() })),
  postRealmClientScopesIdScopeMappingsClientsClient: oc
    .route({
      method: 'POST',
      path: '/{realm}/client-scopes/{id}/scope-mappings/clients/{client}',
      tags: ['Scope Mappings'],
      summary: 'Add client-level roles to the client’s scope',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() })),
  deleteRealmClientScopesIdScopeMappingsClientsClient: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/client-scopes/{id}/scope-mappings/clients/{client}',
      tags: ['Scope Mappings'],
      summary: 'Remove client-level roles from the client’s scope.',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() })),
  getRealmClientScopesIdScopeMappingsClientsClientAvailable: oc
    .route({
      method: 'GET',
      path: '/{realm}/client-scopes/{id}/scope-mappings/clients/{client}/available',
      tags: ['Scope Mappings'],
      summary:
        'The available client-level roles   Returns the roles for the client that can be associated with the client’s scope',
    })
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() })),
  getRealmClientScopesIdScopeMappingsClientsClientComposite: oc
    .route({
      method: 'GET',
      path: '/{realm}/client-scopes/{id}/scope-mappings/clients/{client}/composite',
      tags: ['Scope Mappings'],
      summary:
        'Get effective client roles   Returns the roles for the client that are associated with the client’s scope.',
    })
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() })),
  getRealmClientScopesIdScopeMappingsRealm: oc
    .route({
      method: 'GET',
      path: '/{realm}/client-scopes/{id}/scope-mappings/realm',
      tags: ['Scope Mappings'],
      summary: 'Get realm-level roles associated with the client’s scope',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  postRealmClientScopesIdScopeMappingsRealm: oc
    .route({
      method: 'POST',
      path: '/{realm}/client-scopes/{id}/scope-mappings/realm',
      tags: ['Scope Mappings'],
      summary: 'Add a set of realm-level roles to the client’s scope',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  deleteRealmClientScopesIdScopeMappingsRealm: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/client-scopes/{id}/scope-mappings/realm',
      tags: ['Scope Mappings'],
      summary: 'Remove a set of realm-level roles from the client’s scope',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmClientScopesIdScopeMappingsRealmAvailable: oc
    .route({
      method: 'GET',
      path: '/{realm}/client-scopes/{id}/scope-mappings/realm/available',
      tags: ['Scope Mappings'],
      summary: 'Get realm-level roles that are available to attach to this client’s scope',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmClientScopesIdScopeMappingsRealmComposite: oc
    .route({
      method: 'GET',
      path: '/{realm}/client-scopes/{id}/scope-mappings/realm/composite',
      tags: ['Scope Mappings'],
      summary:
        'Get effective realm-level roles associated with the client’s scope   What this does is recurse  any composite roles associated with the client’s scope and adds the roles to this lists.',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmClientSessionStats: oc
    .route({
      method: 'GET',
      path: '/{realm}/client-session-stats',
      tags: ['Realms Admin'],
      summary: 'Get client session stats   Returns a JSON map.',
    })
    .input(z.object({ realm: z.string() })),
  getRealmClients: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients',
      tags: ['Clients'],
      summary:
        'Get clients belonging to the realm   Returns a list of clients belonging to the realm',
    })
    .input(
      z.object({
        realm: z.string(),
        clientId: z.string().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        search: z.stringbool().exactOptional(),
        viewableOnly: z.stringbool().exactOptional(),
      }),
    ),
  postRealmClients: oc
    .route({
      method: 'POST',
      path: '/{realm}/clients',
      tags: ['Clients'],
      summary: 'Create a new client   Client’s client_id must be unique!',
      successStatus: 201,
    })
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
    ),
  getRealmClientsInitialAccess: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients-initial-access',
      tags: ['Client Initial Access'],
    })
    .input(z.object({ realm: z.string() })),
  postRealmClientsInitialAccess: oc
    .route({
      method: 'POST',
      path: '/{realm}/clients-initial-access',
      tags: ['Client Initial Access'],
      summary: 'Create a new initial access token.',
      successStatus: 201,
    })
    .input(
      z.object({
        realm: z.string(),
        count: z.int32().exactOptional(),
        expiration: z.int32().exactOptional(),
      }),
    ),
  deleteRealmClientsInitialAccessId: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/clients-initial-access/{id}',
      tags: ['Client Initial Access'],
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmClientsId1ProtocolMappersModelsId2: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id1}/protocol-mappers/models/{id2}',
      tags: ['Protocol Mappers'],
      summary: 'Get mapper by id',
    })
    .input(z.object({ realm: z.string(), id1: z.string(), id2: z.string() })),
  putRealmClientsId1ProtocolMappersModelsId2: oc
    .route({
      method: 'PUT',
      path: '/{realm}/clients/{id1}/protocol-mappers/models/{id2}',
      tags: ['Protocol Mappers'],
      summary: 'Update the mapper',
    })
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
    ),
  deleteRealmClientsId1ProtocolMappersModelsId2: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/clients/{id1}/protocol-mappers/models/{id2}',
      tags: ['Protocol Mappers'],
      summary: 'Delete the mapper',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id1: z.string(), id2: z.string() })),
  getRealmClientsId: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}',
      tags: ['Clients'],
      summary: 'Get representation of the client',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  putRealmClientsId: oc
    .route({
      method: 'PUT',
      path: '/{realm}/clients/{id}',
      tags: ['Clients'],
      summary: 'Update the client',
    })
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
    ),
  deleteRealmClientsId: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/clients/{id}',
      tags: ['Clients'],
      summary: 'Delete the client',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmClientsIdCertificatesAttr: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/certificates/{attr}',
      tags: ['Client Attribute Certificate'],
      summary: 'Get key info',
    })
    .input(z.object({ realm: z.string(), id: z.string(), attr: z.string() })),
  postRealmClientsIdCertificatesAttrDownload: oc
    .route({
      method: 'POST',
      path: '/{realm}/clients/{id}/certificates/{attr}/download',
      tags: ['Client Attribute Certificate'],
      summary: 'Get a keystore file for the client, containing private key and public certificate',
      successStatus: 201,
    })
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
    ),
  postRealmClientsIdCertificatesAttrGenerate: oc
    .route({
      method: 'POST',
      path: '/{realm}/clients/{id}/certificates/{attr}/generate',
      tags: ['Client Attribute Certificate'],
      summary: 'Generate a new certificate with new key pair',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), id: z.string(), attr: z.string() })),
  postRealmClientsIdCertificatesAttrGenerateAndDownload: oc
    .route({
      method: 'POST',
      path: '/{realm}/clients/{id}/certificates/{attr}/generate-and-download',
      tags: ['Client Attribute Certificate'],
      summary:
        'Generate a new keypair and certificate, and get the private key file   Generates a keypair and certificate and serves the private key in a specified keystore format.',
      successStatus: 201,
    })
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
    ),
  postRealmClientsIdCertificatesAttrUpload: oc
    .route({
      method: 'POST',
      path: '/{realm}/clients/{id}/certificates/{attr}/upload',
      tags: ['Client Attribute Certificate'],
      summary: 'Upload certificate and eventually private key',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), id: z.string(), attr: z.string() })),
  postRealmClientsIdCertificatesAttrUploadCertificate: oc
    .route({
      method: 'POST',
      path: '/{realm}/clients/{id}/certificates/{attr}/upload-certificate',
      tags: ['Client Attribute Certificate'],
      summary: 'Upload only certificate, not private key',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), id: z.string(), attr: z.string() })),
  getRealmClientsIdClientSecret: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/client-secret',
      tags: ['Clients'],
      summary: 'Get the client secret',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  postRealmClientsIdClientSecret: oc
    .route({
      method: 'POST',
      path: '/{realm}/clients/{id}/client-secret',
      tags: ['Clients'],
      summary: 'Generate a new secret for the client',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmClientsIdDefaultClientScopes: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/default-client-scopes',
      tags: ['Clients'],
      summary: 'Get default client scopes.',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  putRealmClientsIdDefaultClientScopesClientScopeId: oc
    .route({
      method: 'PUT',
      path: '/{realm}/clients/{id}/default-client-scopes/{clientScopeId}',
      tags: ['Clients'],
    })
    .input(z.object({ realm: z.string(), id: z.string(), clientScopeId: z.string() })),
  deleteRealmClientsIdDefaultClientScopesClientScopeId: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/clients/{id}/default-client-scopes/{clientScopeId}',
      tags: ['Clients'],
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id: z.string(), clientScopeId: z.string() })),
  getRealmClientsIdEvaluateScopesGenerateExampleAccessToken: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/evaluate-scopes/generate-example-access-token',
      tags: ['Clients'],
      summary: 'Create JSON with payload of example access token',
    })
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        scope: z.string().exactOptional(),
        userId: z.string().exactOptional(),
      }),
    ),
  getRealmClientsIdEvaluateScopesProtocolMappers: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/evaluate-scopes/protocol-mappers',
      tags: ['Clients'],
      summary:
        'Return list of all protocol mappers, which will be used when generating tokens issued for particular client.',
    })
    .input(z.object({ realm: z.string(), id: z.string(), scope: z.string().exactOptional() })),
  getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGranted: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/evaluate-scopes/scope-mappings/{roleContainerId}/granted',
      tags: ['Clients'],
      summary:
        'Get effective scope mapping of all roles of particular role container, which this client is defacto allowed to have in the accessToken issued for him.',
    })
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        roleContainerId: z.string(),
        scope: z.string().exactOptional(),
      }),
    ),
  getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGranted: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/evaluate-scopes/scope-mappings/{roleContainerId}/not-granted',
      tags: ['Clients'],
      summary:
        'Get roles, which this client doesn’t have scope for and can’t have them in the accessToken issued for him.',
    })
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        roleContainerId: z.string(),
        scope: z.string().exactOptional(),
      }),
    ),
  getRealmClientsIdInstallationProvidersProviderId: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/installation/providers/{providerId}',
      tags: ['Clients'],
    })
    .input(z.object({ realm: z.string(), id: z.string(), providerId: z.string() })),
  getRealmClientsIdManagementPermissions: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/management/permissions',
      tags: ['Clients'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  putRealmClientsIdManagementPermissions: oc
    .route({
      method: 'PUT',
      path: '/{realm}/clients/{id}/management/permissions',
      tags: ['Clients'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
    })
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        enabled: z.boolean().exactOptional(),
        resource: z.string().exactOptional(),
        scopePermissions: z.any().exactOptional(),
      }),
    ),
  postRealmClientsIdNodes: oc
    .route({
      method: 'POST',
      path: '/{realm}/clients/{id}/nodes',
      tags: ['Clients'],
      summary:
        'Register a cluster node with the client   Manually register cluster node to this client - usually it’s not needed to call this directly as adapter should handle  by sending registration request to Keycloak',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  deleteRealmClientsIdNodesNode: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/clients/{id}/nodes/{node}',
      tags: ['Clients'],
      summary: 'Unregister a cluster node from the client',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id: z.string(), node: z.string() })),
  getRealmClientsIdOfflineSessionCount: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/offline-session-count',
      tags: ['Clients'],
      summary:
        'Get application offline session count   Returns a number of offline user sessions associated with this client   {      "count": number  }',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmClientsIdOfflineSessions: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/offline-sessions',
      tags: ['Clients'],
      summary:
        'Get offline sessions for client   Returns a list of offline user sessions associated with this client',
    })
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
  getRealmClientsIdOptionalClientScopes: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/optional-client-scopes',
      tags: ['Clients'],
      summary: 'Get optional client scopes.',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  putRealmClientsIdOptionalClientScopesClientScopeId: oc
    .route({
      method: 'PUT',
      path: '/{realm}/clients/{id}/optional-client-scopes/{clientScopeId}',
      tags: ['Clients'],
    })
    .input(z.object({ realm: z.string(), id: z.string(), clientScopeId: z.string() })),
  deleteRealmClientsIdOptionalClientScopesClientScopeId: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/clients/{id}/optional-client-scopes/{clientScopeId}',
      tags: ['Clients'],
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id: z.string(), clientScopeId: z.string() })),
  postRealmClientsIdProtocolMappersAddModels: oc
    .route({
      method: 'POST',
      path: '/{realm}/clients/{id}/protocol-mappers/add-models',
      tags: ['Protocol Mappers'],
      summary: 'Create multiple mappers',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmClientsIdProtocolMappersModels: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/protocol-mappers/models',
      tags: ['Protocol Mappers'],
      summary: 'Get mappers',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  postRealmClientsIdProtocolMappersModels: oc
    .route({
      method: 'POST',
      path: '/{realm}/clients/{id}/protocol-mappers/models',
      tags: ['Protocol Mappers'],
      summary: 'Create a mapper',
      successStatus: 201,
    })
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        config: z.any().exactOptional(),
        name: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        protocolMapper: z.string().exactOptional(),
      }),
    ),
  getRealmClientsIdProtocolMappersProtocolProtocol: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/protocol-mappers/protocol/{protocol}',
      tags: ['Protocol Mappers'],
      summary: 'Get mappers by name for a specific protocol',
    })
    .input(z.object({ realm: z.string(), id: z.string(), protocol: z.string() })),
  postRealmClientsIdPushRevocation: oc
    .route({
      method: 'POST',
      path: '/{realm}/clients/{id}/push-revocation',
      tags: ['Clients'],
      summary:
        'Push the client’s revocation policy to its admin URL   If the client has an admin URL, push revocation policy to it.',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  postRealmClientsIdRegistrationAccessToken: oc
    .route({
      method: 'POST',
      path: '/{realm}/clients/{id}/registration-access-token',
      tags: ['Clients'],
      summary: 'Generate a new registration access token for the client',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmClientsIdRoles: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/roles',
      tags: ['Roles'],
      summary: 'Get all roles for the realm or client',
    })
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        briefRepresentation: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
  postRealmClientsIdRoles: oc
    .route({
      method: 'POST',
      path: '/{realm}/clients/{id}/roles',
      tags: ['Roles'],
      summary: 'Create a new role for the realm or client',
      successStatus: 201,
    })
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
    ),
  getRealmClientsIdRolesRoleName: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/roles/{role-name}',
      tags: ['Roles'],
      summary: 'Get a role by name',
    })
    .input(z.object({ realm: z.string(), id: z.string(), 'role-name': z.string() })),
  putRealmClientsIdRolesRoleName: oc
    .route({
      method: 'PUT',
      path: '/{realm}/clients/{id}/roles/{role-name}',
      tags: ['Roles'],
      summary: 'Update a role by name',
    })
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
    ),
  deleteRealmClientsIdRolesRoleName: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/clients/{id}/roles/{role-name}',
      tags: ['Roles'],
      summary: 'Delete a role by name',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id: z.string(), 'role-name': z.string() })),
  getRealmClientsIdRolesRoleNameComposites: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/roles/{role-name}/composites',
      tags: ['Roles'],
      summary: 'Get composites of the role',
    })
    .input(z.object({ realm: z.string(), id: z.string(), 'role-name': z.string() })),
  postRealmClientsIdRolesRoleNameComposites: oc
    .route({
      method: 'POST',
      path: '/{realm}/clients/{id}/roles/{role-name}/composites',
      tags: ['Roles'],
      summary: 'Add a composite to the role',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), id: z.string(), 'role-name': z.string() })),
  deleteRealmClientsIdRolesRoleNameComposites: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/clients/{id}/roles/{role-name}/composites',
      tags: ['Roles'],
      summary: 'Remove roles from the role’s composite',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id: z.string(), 'role-name': z.string() })),
  getRealmClientsIdRolesRoleNameCompositesClientsClient: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/roles/{role-name}/composites/clients/{client}',
      tags: ['Roles'],
      summary: 'An app-level roles for the specified app for the role’s composite',
    })
    .input(
      z.object({ realm: z.string(), id: z.string(), 'role-name': z.string(), client: z.string() }),
    ),
  getRealmClientsIdRolesRoleNameCompositesRealm: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/roles/{role-name}/composites/realm',
      tags: ['Roles'],
      summary: 'Get realm-level roles of the role’s composite',
    })
    .input(z.object({ realm: z.string(), id: z.string(), 'role-name': z.string() })),
  getRealmClientsIdRolesRoleNameGroups: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/roles/{role-name}/groups',
      tags: ['Roles'],
      summary: 'Return List of Groups that have the specified role name',
    })
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        'role-name': z.string(),
        briefRepresentation: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
  getRealmClientsIdRolesRoleNameManagementPermissions: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/roles/{role-name}/management/permissions',
      tags: ['Roles'],
      summary:
        'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
    })
    .input(z.object({ realm: z.string(), id: z.string(), 'role-name': z.string() })),
  putRealmClientsIdRolesRoleNameManagementPermissions: oc
    .route({
      method: 'PUT',
      path: '/{realm}/clients/{id}/roles/{role-name}/management/permissions',
      tags: ['Roles'],
      summary:
        'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
    })
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        'role-name': z.string(),
        enabled: z.boolean().exactOptional(),
        resource: z.string().exactOptional(),
        scopePermissions: z.any().exactOptional(),
      }),
    ),
  getRealmClientsIdRolesRoleNameUsers: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/roles/{role-name}/users',
      tags: ['Roles'],
      summary: 'Return List of Users that have the specified role name',
    })
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        'role-name': z.string(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
  getRealmClientsIdScopeMappings: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/scope-mappings',
      tags: ['Scope Mappings'],
      summary: 'Get all scope mappings for the client',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmClientsIdScopeMappingsClientsClient: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/scope-mappings/clients/{client}',
      tags: ['Scope Mappings'],
      summary: 'Get the roles associated with a client’s scope   Returns roles for the client.',
    })
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() })),
  postRealmClientsIdScopeMappingsClientsClient: oc
    .route({
      method: 'POST',
      path: '/{realm}/clients/{id}/scope-mappings/clients/{client}',
      tags: ['Scope Mappings'],
      summary: 'Add client-level roles to the client’s scope',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() })),
  deleteRealmClientsIdScopeMappingsClientsClient: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/clients/{id}/scope-mappings/clients/{client}',
      tags: ['Scope Mappings'],
      summary: 'Remove client-level roles from the client’s scope.',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() })),
  getRealmClientsIdScopeMappingsClientsClientAvailable: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/scope-mappings/clients/{client}/available',
      tags: ['Scope Mappings'],
      summary:
        'The available client-level roles   Returns the roles for the client that can be associated with the client’s scope',
    })
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() })),
  getRealmClientsIdScopeMappingsClientsClientComposite: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/scope-mappings/clients/{client}/composite',
      tags: ['Scope Mappings'],
      summary:
        'Get effective client roles   Returns the roles for the client that are associated with the client’s scope.',
    })
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() })),
  getRealmClientsIdScopeMappingsRealm: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/scope-mappings/realm',
      tags: ['Scope Mappings'],
      summary: 'Get realm-level roles associated with the client’s scope',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  postRealmClientsIdScopeMappingsRealm: oc
    .route({
      method: 'POST',
      path: '/{realm}/clients/{id}/scope-mappings/realm',
      tags: ['Scope Mappings'],
      summary: 'Add a set of realm-level roles to the client’s scope',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  deleteRealmClientsIdScopeMappingsRealm: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/clients/{id}/scope-mappings/realm',
      tags: ['Scope Mappings'],
      summary: 'Remove a set of realm-level roles from the client’s scope',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmClientsIdScopeMappingsRealmAvailable: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/scope-mappings/realm/available',
      tags: ['Scope Mappings'],
      summary: 'Get realm-level roles that are available to attach to this client’s scope',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmClientsIdScopeMappingsRealmComposite: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/scope-mappings/realm/composite',
      tags: ['Scope Mappings'],
      summary:
        'Get effective realm-level roles associated with the client’s scope   What this does is recurse  any composite roles associated with the client’s scope and adds the roles to this lists.',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmClientsIdServiceAccountUser: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/service-account-user',
      tags: ['Clients'],
      summary: 'Get a user dedicated to the service account',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmClientsIdSessionCount: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/session-count',
      tags: ['Clients'],
      summary:
        'Get application session count   Returns a number of user sessions associated with this client   {      "count": number  }',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmClientsIdTestNodesAvailable: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/test-nodes-available',
      tags: ['Clients'],
      summary:
        "Test if registered cluster nodes are available   Tests availability by sending 'ping' request to all cluster nodes.",
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmClientsIdUserSessions: oc
    .route({
      method: 'GET',
      path: '/{realm}/clients/{id}/user-sessions',
      tags: ['Clients'],
      summary:
        'Get user sessions for client   Returns a list of user sessions associated with this client',
    })
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
  getRealmComponents: oc
    .route({ method: 'GET', path: '/{realm}/components', tags: ['Component'] })
    .input(
      z.object({
        realm: z.string(),
        name: z.string().exactOptional(),
        parent: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
  postRealmComponents: oc
    .route({ method: 'POST', path: '/{realm}/components', tags: ['Component'], successStatus: 201 })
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
    ),
  getRealmComponentsId: oc
    .route({ method: 'GET', path: '/{realm}/components/{id}', tags: ['Component'] })
    .input(z.object({ realm: z.string(), id: z.string() })),
  putRealmComponentsId: oc
    .route({ method: 'PUT', path: '/{realm}/components/{id}', tags: ['Component'] })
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
    ),
  deleteRealmComponentsId: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/components/{id}',
      tags: ['Component'],
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmComponentsIdSubComponentTypes: oc
    .route({
      method: 'GET',
      path: '/{realm}/components/{id}/sub-component-types',
      tags: ['Component'],
      summary:
        'List of subcomponent types that are available to configure for a particular parent component.',
    })
    .input(z.object({ realm: z.string(), id: z.string(), type: z.string().exactOptional() })),
  getRealmCredentialRegistrators: oc
    .route({ method: 'GET', path: '/{realm}/credential-registrators', tags: ['Realms Admin'] })
    .input(z.object({ realm: z.string() })),
  getRealmDefaultDefaultClientScopes: oc
    .route({
      method: 'GET',
      path: '/{realm}/default-default-client-scopes',
      tags: ['Realms Admin'],
      summary: 'Get realm default client scopes.',
    })
    .input(z.object({ realm: z.string() })),
  putRealmDefaultDefaultClientScopesClientScopeId: oc
    .route({
      method: 'PUT',
      path: '/{realm}/default-default-client-scopes/{clientScopeId}',
      tags: ['Realms Admin'],
    })
    .input(z.object({ realm: z.string(), clientScopeId: z.string() })),
  deleteRealmDefaultDefaultClientScopesClientScopeId: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/default-default-client-scopes/{clientScopeId}',
      tags: ['Realms Admin'],
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), clientScopeId: z.string() })),
  getRealmDefaultGroups: oc
    .route({
      method: 'GET',
      path: '/{realm}/default-groups',
      tags: ['Realms Admin'],
      summary: 'Get group hierarchy.',
    })
    .input(z.object({ realm: z.string() })),
  putRealmDefaultGroupsGroupId: oc
    .route({ method: 'PUT', path: '/{realm}/default-groups/{groupId}', tags: ['Realms Admin'] })
    .input(z.object({ realm: z.string(), groupId: z.string() })),
  deleteRealmDefaultGroupsGroupId: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/default-groups/{groupId}',
      tags: ['Realms Admin'],
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), groupId: z.string() })),
  getRealmDefaultOptionalClientScopes: oc
    .route({
      method: 'GET',
      path: '/{realm}/default-optional-client-scopes',
      tags: ['Realms Admin'],
      summary: 'Get realm optional client scopes.',
    })
    .input(z.object({ realm: z.string() })),
  putRealmDefaultOptionalClientScopesClientScopeId: oc
    .route({
      method: 'PUT',
      path: '/{realm}/default-optional-client-scopes/{clientScopeId}',
      tags: ['Realms Admin'],
    })
    .input(z.object({ realm: z.string(), clientScopeId: z.string() })),
  deleteRealmDefaultOptionalClientScopesClientScopeId: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/default-optional-client-scopes/{clientScopeId}',
      tags: ['Realms Admin'],
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), clientScopeId: z.string() })),
  getRealmEvents: oc
    .route({
      method: 'GET',
      path: '/{realm}/events',
      tags: ['Realms Admin'],
      summary:
        'Get events   Returns all events, or filters them based on URL query parameters listed here',
    })
    .input(
      z.object({
        realm: z.string(),
        client: z.string().exactOptional(),
        dateFrom: z.string().exactOptional(),
        dateTo: z.string().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        ipAddress: z.string().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        user: z.string().exactOptional(),
      }),
    ),
  deleteRealmEvents: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/events',
      tags: ['Realms Admin'],
      summary: 'Delete all events',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string() })),
  getRealmEventsConfig: oc
    .route({
      method: 'GET',
      path: '/{realm}/events/config',
      tags: ['Realms Admin'],
      summary:
        'Get the events provider configuration   Returns JSON object with events provider configuration',
    })
    .input(z.object({ realm: z.string() })),
  putRealmEventsConfig: oc
    .route({
      method: 'PUT',
      path: '/{realm}/events/config',
      tags: ['Realms Admin'],
      summary: 'Update the events provider   Change the events provider and/or its configuration',
    })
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
    ),
  getRealmGroupByPathPath: oc
    .route({ method: 'GET', path: '/{realm}/group-by-path/{path}', tags: ['Realms Admin'] })
    .input(z.object({ realm: z.string(), path: z.string() })),
  getRealmGroups: oc
    .route({
      method: 'GET',
      path: '/{realm}/groups',
      tags: ['Groups'],
      summary: 'Get group hierarchy.',
    })
    .input(
      z.object({
        realm: z.string(),
        briefRepresentation: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
  postRealmGroups: oc
    .route({
      method: 'POST',
      path: '/{realm}/groups',
      tags: ['Groups'],
      summary: 'create or add a top level realm groupSet or create child.',
      successStatus: 201,
    })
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
    ),
  getRealmGroupsCount: oc
    .route({
      method: 'GET',
      path: '/{realm}/groups/count',
      tags: ['Groups'],
      summary: 'Returns the groups counts.',
    })
    .input(
      z.object({
        realm: z.string(),
        search: z.string().exactOptional(),
        top: z.stringbool().exactOptional(),
      }),
    ),
  getRealmGroupsId: oc
    .route({ method: 'GET', path: '/{realm}/groups/{id}', tags: ['Groups'] })
    .input(z.object({ realm: z.string(), id: z.string() })),
  putRealmGroupsId: oc
    .route({
      method: 'PUT',
      path: '/{realm}/groups/{id}',
      tags: ['Groups'],
      summary: 'Update group, ignores subgroups.',
    })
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
    ),
  deleteRealmGroupsId: oc
    .route({ method: 'DELETE', path: '/{realm}/groups/{id}', tags: ['Groups'], successStatus: 204 })
    .input(z.object({ realm: z.string(), id: z.string() })),
  postRealmGroupsIdChildren: oc
    .route({
      method: 'POST',
      path: '/{realm}/groups/{id}/children',
      tags: ['Groups'],
      summary: 'Set or create child.',
      successStatus: 201,
    })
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
    ),
  getRealmGroupsIdManagementPermissions: oc
    .route({
      method: 'GET',
      path: '/{realm}/groups/{id}/management/permissions',
      tags: ['Groups'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  putRealmGroupsIdManagementPermissions: oc
    .route({
      method: 'PUT',
      path: '/{realm}/groups/{id}/management/permissions',
      tags: ['Groups'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
    })
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        enabled: z.boolean().exactOptional(),
        resource: z.string().exactOptional(),
        scopePermissions: z.any().exactOptional(),
      }),
    ),
  getRealmGroupsIdMembers: oc
    .route({
      method: 'GET',
      path: '/{realm}/groups/{id}/members',
      tags: ['Groups'],
      summary: 'Get users   Returns a list of users, filtered according to query parameters',
    })
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        briefRepresentation: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
  getRealmGroupsIdRoleMappings: oc
    .route({
      method: 'GET',
      path: '/{realm}/groups/{id}/role-mappings',
      tags: ['Role Mapper'],
      summary: 'Get role mappings',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmGroupsIdRoleMappingsClientsClient: oc
    .route({
      method: 'GET',
      path: '/{realm}/groups/{id}/role-mappings/clients/{client}',
      tags: ['Client Role Mappings'],
      summary: 'Get client-level role mappings for the user, and the app',
    })
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() })),
  postRealmGroupsIdRoleMappingsClientsClient: oc
    .route({
      method: 'POST',
      path: '/{realm}/groups/{id}/role-mappings/clients/{client}',
      tags: ['Client Role Mappings'],
      summary: 'Add client-level roles to the user role mapping',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() })),
  deleteRealmGroupsIdRoleMappingsClientsClient: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/groups/{id}/role-mappings/clients/{client}',
      tags: ['Client Role Mappings'],
      summary: 'Delete client-level roles from user role mapping',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() })),
  getRealmGroupsIdRoleMappingsClientsClientAvailable: oc
    .route({
      method: 'GET',
      path: '/{realm}/groups/{id}/role-mappings/clients/{client}/available',
      tags: ['Client Role Mappings'],
      summary: 'Get available client-level roles that can be mapped to the user',
    })
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() })),
  getRealmGroupsIdRoleMappingsClientsClientComposite: oc
    .route({
      method: 'GET',
      path: '/{realm}/groups/{id}/role-mappings/clients/{client}/composite',
      tags: ['Client Role Mappings'],
      summary: 'Get effective client-level role mappings   This recurses any composite roles',
    })
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() })),
  getRealmGroupsIdRoleMappingsRealm: oc
    .route({
      method: 'GET',
      path: '/{realm}/groups/{id}/role-mappings/realm',
      tags: ['Role Mapper'],
      summary: 'Get realm-level role mappings',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  postRealmGroupsIdRoleMappingsRealm: oc
    .route({
      method: 'POST',
      path: '/{realm}/groups/{id}/role-mappings/realm',
      tags: ['Role Mapper'],
      summary: 'Add realm-level role mappings to the user',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  deleteRealmGroupsIdRoleMappingsRealm: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/groups/{id}/role-mappings/realm',
      tags: ['Role Mapper'],
      summary: 'Delete realm-level role mappings',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmGroupsIdRoleMappingsRealmAvailable: oc
    .route({
      method: 'GET',
      path: '/{realm}/groups/{id}/role-mappings/realm/available',
      tags: ['Role Mapper'],
      summary: 'Get realm-level roles that can be mapped',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmGroupsIdRoleMappingsRealmComposite: oc
    .route({
      method: 'GET',
      path: '/{realm}/groups/{id}/role-mappings/realm/composite',
      tags: ['Role Mapper'],
      summary:
        'Get effective realm-level role mappings   This will recurse all composite roles to get the result.',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  postRealmIdentityProviderImportConfig: oc
    .route({
      method: 'POST',
      path: '/{realm}/identity-provider/import-config',
      tags: ['Identity Providers'],
      summary: 'Import identity provider from uploaded JSON file',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string() })),
  getRealmIdentityProviderInstances: oc
    .route({
      method: 'GET',
      path: '/{realm}/identity-provider/instances',
      tags: ['Identity Providers'],
      summary: 'Get identity providers',
    })
    .input(z.object({ realm: z.string() })),
  postRealmIdentityProviderInstances: oc
    .route({
      method: 'POST',
      path: '/{realm}/identity-provider/instances',
      tags: ['Identity Providers'],
      summary: 'Create a new identity provider',
      successStatus: 201,
    })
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
    ),
  getRealmIdentityProviderInstancesAlias: oc
    .route({
      method: 'GET',
      path: '/{realm}/identity-provider/instances/{alias}',
      tags: ['Identity Providers'],
      summary: 'Get the identity provider',
    })
    .input(z.object({ realm: z.string(), alias: z.string() })),
  putRealmIdentityProviderInstancesAlias: oc
    .route({
      method: 'PUT',
      path: '/{realm}/identity-provider/instances/{alias}',
      tags: ['Identity Providers'],
      summary: 'Update the identity provider',
    })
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
    ),
  deleteRealmIdentityProviderInstancesAlias: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/identity-provider/instances/{alias}',
      tags: ['Identity Providers'],
      summary: 'Delete the identity provider',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), alias: z.string() })),
  getRealmIdentityProviderInstancesAliasExport: oc
    .route({
      method: 'GET',
      path: '/{realm}/identity-provider/instances/{alias}/export',
      tags: ['Identity Providers'],
      summary: 'Export public broker configuration for identity provider',
    })
    .input(z.object({ realm: z.string(), alias: z.string(), format: z.string().exactOptional() })),
  getRealmIdentityProviderInstancesAliasManagementPermissions: oc
    .route({
      method: 'GET',
      path: '/{realm}/identity-provider/instances/{alias}/management/permissions',
      tags: ['Identity Providers'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
    })
    .input(z.object({ realm: z.string(), alias: z.string() })),
  putRealmIdentityProviderInstancesAliasManagementPermissions: oc
    .route({
      method: 'PUT',
      path: '/{realm}/identity-provider/instances/{alias}/management/permissions',
      tags: ['Identity Providers'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
    })
    .input(
      z.object({
        realm: z.string(),
        alias: z.string(),
        enabled: z.boolean().exactOptional(),
        resource: z.string().exactOptional(),
        scopePermissions: z.any().exactOptional(),
      }),
    ),
  getRealmIdentityProviderInstancesAliasMapperTypes: oc
    .route({
      method: 'GET',
      path: '/{realm}/identity-provider/instances/{alias}/mapper-types',
      tags: ['Identity Providers'],
      summary: 'Get mapper types for identity provider',
    })
    .input(z.object({ realm: z.string(), alias: z.string() })),
  getRealmIdentityProviderInstancesAliasMappers: oc
    .route({
      method: 'GET',
      path: '/{realm}/identity-provider/instances/{alias}/mappers',
      tags: ['Identity Providers'],
      summary: 'Get mappers for identity provider',
    })
    .input(z.object({ realm: z.string(), alias: z.string() })),
  postRealmIdentityProviderInstancesAliasMappers: oc
    .route({
      method: 'POST',
      path: '/{realm}/identity-provider/instances/{alias}/mappers',
      tags: ['Identity Providers'],
      summary: 'Add a mapper to identity provider',
      successStatus: 201,
    })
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
    ),
  getRealmIdentityProviderInstancesAliasMappersId: oc
    .route({
      method: 'GET',
      path: '/{realm}/identity-provider/instances/{alias}/mappers/{id}',
      tags: ['Identity Providers'],
      summary: 'Get mapper by id for the identity provider',
    })
    .input(z.object({ realm: z.string(), alias: z.string(), id: z.string() })),
  putRealmIdentityProviderInstancesAliasMappersId: oc
    .route({
      method: 'PUT',
      path: '/{realm}/identity-provider/instances/{alias}/mappers/{id}',
      tags: ['Identity Providers'],
      summary: 'Update a mapper for the identity provider',
    })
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
    ),
  deleteRealmIdentityProviderInstancesAliasMappersId: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/identity-provider/instances/{alias}/mappers/{id}',
      tags: ['Identity Providers'],
      summary: 'Delete a mapper for the identity provider',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), alias: z.string(), id: z.string() })),
  getRealmIdentityProviderProvidersProviderId: oc
    .route({
      method: 'GET',
      path: '/{realm}/identity-provider/providers/{provider_id}',
      tags: ['Identity Providers'],
      summary: 'Get identity providers',
    })
    .input(z.object({ realm: z.string(), provider_id: z.string() })),
  getRealmKeys: oc
    .route({ method: 'GET', path: '/{realm}/keys', tags: ['Key'] })
    .input(z.object({ realm: z.string() })),
  postRealmLogoutAll: oc
    .route({
      method: 'POST',
      path: '/{realm}/logout-all',
      tags: ['Realms Admin'],
      summary: 'Removes all user sessions.',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string() })),
  postRealmPartialExport: oc
    .route({
      method: 'POST',
      path: '/{realm}/partial-export',
      tags: ['Realms Admin'],
      summary: 'Partial export of existing realm into a JSON file.',
      successStatus: 201,
    })
    .input(
      z.object({
        realm: z.string(),
        exportClients: z.stringbool().exactOptional(),
        exportGroupsAndRoles: z.stringbool().exactOptional(),
      }),
    ),
  postRealmPartialImport: oc
    .route({
      method: 'POST',
      path: '/{realm}/partialImport',
      tags: ['Realms Admin'],
      summary: 'Partial import from a JSON file to an existing realm.',
      successStatus: 201,
    })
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
    ),
  postRealmPushRevocation: oc
    .route({
      method: 'POST',
      path: '/{realm}/push-revocation',
      tags: ['Realms Admin'],
      summary:
        'Push the realm’s revocation policy to any client that has an admin url associated with it.',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string() })),
  getRealmRoles: oc
    .route({
      method: 'GET',
      path: '/{realm}/roles',
      tags: ['Roles'],
      summary: 'Get all roles for the realm or client',
    })
    .input(
      z.object({
        realm: z.string(),
        briefRepresentation: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
  postRealmRoles: oc
    .route({
      method: 'POST',
      path: '/{realm}/roles',
      tags: ['Roles'],
      summary: 'Create a new role for the realm or client',
      successStatus: 201,
    })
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
    ),
  getRealmRolesByIdRoleId: oc
    .route({
      method: 'GET',
      path: '/{realm}/roles-by-id/{role-id}',
      tags: ['Roles (by ID)'],
      summary: 'Get a specific role’s representation',
    })
    .input(z.object({ realm: z.string(), 'role-id': z.string() })),
  putRealmRolesByIdRoleId: oc
    .route({
      method: 'PUT',
      path: '/{realm}/roles-by-id/{role-id}',
      tags: ['Roles (by ID)'],
      summary: 'Update the role',
    })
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
    ),
  deleteRealmRolesByIdRoleId: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/roles-by-id/{role-id}',
      tags: ['Roles (by ID)'],
      summary: 'Delete the role',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), 'role-id': z.string() })),
  getRealmRolesByIdRoleIdComposites: oc
    .route({
      method: 'GET',
      path: '/{realm}/roles-by-id/{role-id}/composites',
      tags: ['Roles (by ID)'],
      summary:
        'Get role’s children   Returns a set of role’s children provided the role is a composite.',
    })
    .input(z.object({ realm: z.string(), 'role-id': z.string() })),
  postRealmRolesByIdRoleIdComposites: oc
    .route({
      method: 'POST',
      path: '/{realm}/roles-by-id/{role-id}/composites',
      tags: ['Roles (by ID)'],
      summary: 'Make the role a composite role by associating some child roles',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), 'role-id': z.string() })),
  deleteRealmRolesByIdRoleIdComposites: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/roles-by-id/{role-id}/composites',
      tags: ['Roles (by ID)'],
      summary: 'Remove a set of roles from the role’s composite',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), 'role-id': z.string() })),
  getRealmRolesByIdRoleIdCompositesClientsClient: oc
    .route({
      method: 'GET',
      path: '/{realm}/roles-by-id/{role-id}/composites/clients/{client}',
      tags: ['Roles (by ID)'],
      summary: 'Get client-level roles for the client that are in the role’s composite',
    })
    .input(z.object({ realm: z.string(), 'role-id': z.string(), client: z.string() })),
  getRealmRolesByIdRoleIdCompositesRealm: oc
    .route({
      method: 'GET',
      path: '/{realm}/roles-by-id/{role-id}/composites/realm',
      tags: ['Roles (by ID)'],
      summary: 'Get realm-level roles that are in the role’s composite',
    })
    .input(z.object({ realm: z.string(), 'role-id': z.string() })),
  getRealmRolesByIdRoleIdManagementPermissions: oc
    .route({
      method: 'GET',
      path: '/{realm}/roles-by-id/{role-id}/management/permissions',
      tags: ['Roles (by ID)'],
      summary:
        'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
    })
    .input(z.object({ realm: z.string(), 'role-id': z.string() })),
  putRealmRolesByIdRoleIdManagementPermissions: oc
    .route({
      method: 'PUT',
      path: '/{realm}/roles-by-id/{role-id}/management/permissions',
      tags: ['Roles (by ID)'],
      summary:
        'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
    })
    .input(
      z.object({
        realm: z.string(),
        'role-id': z.string(),
        enabled: z.boolean().exactOptional(),
        resource: z.string().exactOptional(),
        scopePermissions: z.any().exactOptional(),
      }),
    ),
  getRealmRolesRoleName: oc
    .route({
      method: 'GET',
      path: '/{realm}/roles/{role-name}',
      tags: ['Roles'],
      summary: 'Get a role by name',
    })
    .input(z.object({ realm: z.string(), 'role-name': z.string() })),
  putRealmRolesRoleName: oc
    .route({
      method: 'PUT',
      path: '/{realm}/roles/{role-name}',
      tags: ['Roles'],
      summary: 'Update a role by name',
    })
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
    ),
  deleteRealmRolesRoleName: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/roles/{role-name}',
      tags: ['Roles'],
      summary: 'Delete a role by name',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), 'role-name': z.string() })),
  getRealmRolesRoleNameComposites: oc
    .route({
      method: 'GET',
      path: '/{realm}/roles/{role-name}/composites',
      tags: ['Roles'],
      summary: 'Get composites of the role',
    })
    .input(z.object({ realm: z.string(), 'role-name': z.string() })),
  postRealmRolesRoleNameComposites: oc
    .route({
      method: 'POST',
      path: '/{realm}/roles/{role-name}/composites',
      tags: ['Roles'],
      summary: 'Add a composite to the role',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), 'role-name': z.string() })),
  deleteRealmRolesRoleNameComposites: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/roles/{role-name}/composites',
      tags: ['Roles'],
      summary: 'Remove roles from the role’s composite',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), 'role-name': z.string() })),
  getRealmRolesRoleNameCompositesClientsClient: oc
    .route({
      method: 'GET',
      path: '/{realm}/roles/{role-name}/composites/clients/{client}',
      tags: ['Roles'],
      summary: 'An app-level roles for the specified app for the role’s composite',
    })
    .input(z.object({ realm: z.string(), 'role-name': z.string(), client: z.string() })),
  getRealmRolesRoleNameCompositesRealm: oc
    .route({
      method: 'GET',
      path: '/{realm}/roles/{role-name}/composites/realm',
      tags: ['Roles'],
      summary: 'Get realm-level roles of the role’s composite',
    })
    .input(z.object({ realm: z.string(), 'role-name': z.string() })),
  getRealmRolesRoleNameGroups: oc
    .route({
      method: 'GET',
      path: '/{realm}/roles/{role-name}/groups',
      tags: ['Roles'],
      summary: 'Return List of Groups that have the specified role name',
    })
    .input(
      z.object({
        realm: z.string(),
        'role-name': z.string(),
        briefRepresentation: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
  getRealmRolesRoleNameManagementPermissions: oc
    .route({
      method: 'GET',
      path: '/{realm}/roles/{role-name}/management/permissions',
      tags: ['Roles'],
      summary:
        'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
    })
    .input(z.object({ realm: z.string(), 'role-name': z.string() })),
  putRealmRolesRoleNameManagementPermissions: oc
    .route({
      method: 'PUT',
      path: '/{realm}/roles/{role-name}/management/permissions',
      tags: ['Roles'],
      summary:
        'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
    })
    .input(
      z.object({
        realm: z.string(),
        'role-name': z.string(),
        enabled: z.boolean().exactOptional(),
        resource: z.string().exactOptional(),
        scopePermissions: z.any().exactOptional(),
      }),
    ),
  getRealmRolesRoleNameUsers: oc
    .route({
      method: 'GET',
      path: '/{realm}/roles/{role-name}/users',
      tags: ['Roles'],
      summary: 'Return List of Users that have the specified role name',
    })
    .input(
      z.object({
        realm: z.string(),
        'role-name': z.string(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
  deleteRealmSessionsSession: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/sessions/{session}',
      tags: ['Realms Admin'],
      summary: 'Remove a specific user session.',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), session: z.string() })),
  postRealmTestLDAPConnection: oc
    .route({
      method: 'POST',
      path: '/{realm}/testLDAPConnection',
      tags: ['Realms Admin'],
      summary: 'Test LDAP connection',
      successStatus: 201,
    })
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
    ),
  postRealmTestSMTPConnection: oc
    .route({
      method: 'POST',
      path: '/{realm}/testSMTPConnection',
      tags: ['Realms Admin'],
      successStatus: 201,
    })
    .input(z.object({ realm: z.string() })),
  getRealmUserStorageIdName: oc
    .route({
      method: 'GET',
      path: '/{realm}/user-storage/{id}/name',
      tags: ['User Storage Provider'],
      summary:
        'Need this for admin console to display simple name of provider when displaying user detail   KEYCLOAK-4328',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  postRealmUserStorageIdRemoveImportedUsers: oc
    .route({
      method: 'POST',
      path: '/{realm}/user-storage/{id}/remove-imported-users',
      tags: ['User Storage Provider'],
      summary: 'Remove imported users',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  postRealmUserStorageIdSync: oc
    .route({
      method: 'POST',
      path: '/{realm}/user-storage/{id}/sync',
      tags: ['User Storage Provider'],
      summary:
        'Trigger sync of users   Action can be "triggerFullSync" or "triggerChangedUsersSync"',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), id: z.string(), action: z.string().exactOptional() })),
  postRealmUserStorageIdUnlinkUsers: oc
    .route({
      method: 'POST',
      path: '/{realm}/user-storage/{id}/unlink-users',
      tags: ['User Storage Provider'],
      summary: 'Unlink imported users from a storage provider',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  postRealmUserStorageParentIdMappersIdSync: oc
    .route({
      method: 'POST',
      path: '/{realm}/user-storage/{parentId}/mappers/{id}/sync',
      tags: ['User Storage Provider'],
      summary:
        'Trigger sync of mapper data related to ldap mapper (roles, groups, …​)   direction is "fedToKeycloak" or "keycloakToFed"',
      successStatus: 201,
    })
    .input(
      z.object({
        realm: z.string(),
        parentId: z.string(),
        id: z.string(),
        direction: z.string().exactOptional(),
      }),
    ),
  getRealmUsers: oc
    .route({
      method: 'GET',
      path: '/{realm}/users',
      tags: ['Users'],
      summary: 'Get users   Returns a list of users, filtered according to query parameters',
    })
    .input(
      z.object({
        realm: z.string(),
        briefRepresentation: z.stringbool().exactOptional(),
        email: z.string().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        firstName: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
  postRealmUsers: oc
    .route({
      method: 'POST',
      path: '/{realm}/users',
      tags: ['Users'],
      summary: 'Create a new user   Username must be unique.',
      successStatus: 201,
    })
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
    ),
  getRealmUsersManagementPermissions: oc
    .route({ method: 'GET', path: '/{realm}/users-management-permissions', tags: ['Realms Admin'] })
    .input(z.object({ realm: z.string() })),
  putRealmUsersManagementPermissions: oc
    .route({ method: 'PUT', path: '/{realm}/users-management-permissions', tags: ['Realms Admin'] })
    .input(
      z.object({
        realm: z.string(),
        enabled: z.boolean().exactOptional(),
        resource: z.string().exactOptional(),
        scopePermissions: z.any().exactOptional(),
      }),
    ),
  getRealmUsersCount: oc
    .route({
      method: 'GET',
      path: '/{realm}/users/count',
      tags: ['Users'],
      summary: 'Returns the number of users that match the given criteria.',
    })
    .input(
      z.object({
        realm: z.string(),
        email: z.string().exactOptional(),
        firstName: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
        search: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
  getRealmUsersId: oc
    .route({
      method: 'GET',
      path: '/{realm}/users/{id}',
      tags: ['Users'],
      summary: 'Get representation of the user',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  putRealmUsersId: oc
    .route({
      method: 'PUT',
      path: '/{realm}/users/{id}',
      tags: ['Users'],
      summary: 'Update the user',
    })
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
    ),
  deleteRealmUsersId: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/users/{id}',
      tags: ['Users'],
      summary: 'Delete the user',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmUsersIdConfiguredUserStorageCredentialTypes: oc
    .route({
      method: 'GET',
      path: '/{realm}/users/{id}/configured-user-storage-credential-types',
      tags: ['Users'],
      summary:
        'Return credential types, which are provided by the user storage where user is stored.',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmUsersIdConsents: oc
    .route({
      method: 'GET',
      path: '/{realm}/users/{id}/consents',
      tags: ['Users'],
      summary: 'Get consents granted by the user',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  deleteRealmUsersIdConsentsClient: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/users/{id}/consents/{client}',
      tags: ['Users'],
      summary: 'Revoke consent and offline tokens for particular client from user',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() })),
  getRealmUsersIdCredentials: oc
    .route({ method: 'GET', path: '/{realm}/users/{id}/credentials', tags: ['Users'] })
    .input(z.object({ realm: z.string(), id: z.string() })),
  deleteRealmUsersIdCredentialsCredentialId: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/users/{id}/credentials/{credentialId}',
      tags: ['Users'],
      summary: 'Remove a credential for a user',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id: z.string(), credentialId: z.string() })),
  postRealmUsersIdCredentialsCredentialIdMoveAfterNewPreviousCredentialId: oc
    .route({
      method: 'POST',
      path: '/{realm}/users/{id}/credentials/{credentialId}/moveAfter/{newPreviousCredentialId}',
      tags: ['Users'],
      summary: 'Move a credential to a position behind another credential',
      successStatus: 201,
    })
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        credentialId: z.string(),
        newPreviousCredentialId: z.string(),
      }),
    ),
  postRealmUsersIdCredentialsCredentialIdMoveToFirst: oc
    .route({
      method: 'POST',
      path: '/{realm}/users/{id}/credentials/{credentialId}/moveToFirst',
      tags: ['Users'],
      summary: 'Move a credential to a first position in the credentials list of the user',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), id: z.string(), credentialId: z.string() })),
  putRealmUsersIdCredentialsCredentialIdUserLabel: oc
    .route({
      method: 'PUT',
      path: '/{realm}/users/{id}/credentials/{credentialId}/userLabel',
      tags: ['Users'],
      summary: 'Update a credential label for a user',
    })
    .input(z.object({ realm: z.string(), id: z.string(), credentialId: z.string() })),
  putRealmUsersIdDisableCredentialTypes: oc
    .route({
      method: 'PUT',
      path: '/{realm}/users/{id}/disable-credential-types',
      tags: ['Users'],
      summary: 'Disable all credentials for a user of a specific type',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  putRealmUsersIdExecuteActionsEmail: oc
    .route({
      method: 'PUT',
      path: '/{realm}/users/{id}/execute-actions-email',
      tags: ['Users'],
      summary:
        'Send a update account email to the user   An email contains a link the user can click to perform a set of required actions.',
    })
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        client_id: z.string().exactOptional(),
        lifespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        redirect_uri: z.string().exactOptional(),
      }),
    ),
  getRealmUsersIdFederatedIdentity: oc
    .route({
      method: 'GET',
      path: '/{realm}/users/{id}/federated-identity',
      tags: ['Users'],
      summary: 'Get social logins associated with the user',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  postRealmUsersIdFederatedIdentityProvider: oc
    .route({
      method: 'POST',
      path: '/{realm}/users/{id}/federated-identity/{provider}',
      tags: ['Users'],
      summary: 'Add a social login provider to the user',
      successStatus: 201,
    })
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        provider: z.string(),
        identityProvider: z.string().exactOptional(),
        userId: z.string().exactOptional(),
        userName: z.string().exactOptional(),
      }),
    ),
  deleteRealmUsersIdFederatedIdentityProvider: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/users/{id}/federated-identity/{provider}',
      tags: ['Users'],
      summary: 'Remove a social login provider from user',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id: z.string(), provider: z.string() })),
  getRealmUsersIdGroups: oc
    .route({ method: 'GET', path: '/{realm}/users/{id}/groups', tags: ['Users'] })
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        briefRepresentation: z.stringbool().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
  getRealmUsersIdGroupsCount: oc
    .route({ method: 'GET', path: '/{realm}/users/{id}/groups/count', tags: ['Users'] })
    .input(z.object({ realm: z.string(), id: z.string(), search: z.string().exactOptional() })),
  putRealmUsersIdGroupsGroupId: oc
    .route({ method: 'PUT', path: '/{realm}/users/{id}/groups/{groupId}', tags: ['Users'] })
    .input(z.object({ realm: z.string(), id: z.string(), groupId: z.string() })),
  deleteRealmUsersIdGroupsGroupId: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/users/{id}/groups/{groupId}',
      tags: ['Users'],
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id: z.string(), groupId: z.string() })),
  postRealmUsersIdImpersonation: oc
    .route({
      method: 'POST',
      path: '/{realm}/users/{id}/impersonation',
      tags: ['Users'],
      summary: 'Impersonate the user',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  postRealmUsersIdLogout: oc
    .route({
      method: 'POST',
      path: '/{realm}/users/{id}/logout',
      tags: ['Users'],
      summary:
        'Remove all user sessions associated with the user   Also send notification to all clients that have an admin URL to invalidate the sessions for the particular user.',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmUsersIdOfflineSessionsClientId: oc
    .route({
      method: 'GET',
      path: '/{realm}/users/{id}/offline-sessions/{clientId}',
      tags: ['Users'],
      summary: 'Get offline sessions associated with the user and client',
    })
    .input(z.object({ realm: z.string(), id: z.string(), clientId: z.string() })),
  putRealmUsersIdResetPassword: oc
    .route({
      method: 'PUT',
      path: '/{realm}/users/{id}/reset-password',
      tags: ['Users'],
      summary: 'Set up a new password for the user.',
    })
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
    ),
  getRealmUsersIdRoleMappings: oc
    .route({
      method: 'GET',
      path: '/{realm}/users/{id}/role-mappings',
      tags: ['Role Mapper'],
      summary: 'Get role mappings',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmUsersIdRoleMappingsClientsClient: oc
    .route({
      method: 'GET',
      path: '/{realm}/users/{id}/role-mappings/clients/{client}',
      tags: ['Client Role Mappings'],
      summary: 'Get client-level role mappings for the user, and the app',
    })
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() })),
  postRealmUsersIdRoleMappingsClientsClient: oc
    .route({
      method: 'POST',
      path: '/{realm}/users/{id}/role-mappings/clients/{client}',
      tags: ['Client Role Mappings'],
      summary: 'Add client-level roles to the user role mapping',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() })),
  deleteRealmUsersIdRoleMappingsClientsClient: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/users/{id}/role-mappings/clients/{client}',
      tags: ['Client Role Mappings'],
      summary: 'Delete client-level roles from user role mapping',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() })),
  getRealmUsersIdRoleMappingsClientsClientAvailable: oc
    .route({
      method: 'GET',
      path: '/{realm}/users/{id}/role-mappings/clients/{client}/available',
      tags: ['Client Role Mappings'],
      summary: 'Get available client-level roles that can be mapped to the user',
    })
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() })),
  getRealmUsersIdRoleMappingsClientsClientComposite: oc
    .route({
      method: 'GET',
      path: '/{realm}/users/{id}/role-mappings/clients/{client}/composite',
      tags: ['Client Role Mappings'],
      summary: 'Get effective client-level role mappings   This recurses any composite roles',
    })
    .input(z.object({ realm: z.string(), id: z.string(), client: z.string() })),
  getRealmUsersIdRoleMappingsRealm: oc
    .route({
      method: 'GET',
      path: '/{realm}/users/{id}/role-mappings/realm',
      tags: ['Role Mapper'],
      summary: 'Get realm-level role mappings',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  postRealmUsersIdRoleMappingsRealm: oc
    .route({
      method: 'POST',
      path: '/{realm}/users/{id}/role-mappings/realm',
      tags: ['Role Mapper'],
      summary: 'Add realm-level role mappings to the user',
      successStatus: 201,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  deleteRealmUsersIdRoleMappingsRealm: oc
    .route({
      method: 'DELETE',
      path: '/{realm}/users/{id}/role-mappings/realm',
      tags: ['Role Mapper'],
      summary: 'Delete realm-level role mappings',
      successStatus: 204,
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmUsersIdRoleMappingsRealmAvailable: oc
    .route({
      method: 'GET',
      path: '/{realm}/users/{id}/role-mappings/realm/available',
      tags: ['Role Mapper'],
      summary: 'Get realm-level roles that can be mapped',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  getRealmUsersIdRoleMappingsRealmComposite: oc
    .route({
      method: 'GET',
      path: '/{realm}/users/{id}/role-mappings/realm/composite',
      tags: ['Role Mapper'],
      summary:
        'Get effective realm-level role mappings   This will recurse all composite roles to get the result.',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
  putRealmUsersIdSendVerifyEmail: oc
    .route({
      method: 'PUT',
      path: '/{realm}/users/{id}/send-verify-email',
      tags: ['Users'],
      summary:
        'Send an email-verification email to the user   An email contains a link the user can click to verify their email address.',
    })
    .input(
      z.object({
        realm: z.string(),
        id: z.string(),
        client_id: z.string().exactOptional(),
        redirect_uri: z.string().exactOptional(),
      }),
    ),
  getRealmUsersIdSessions: oc
    .route({
      method: 'GET',
      path: '/{realm}/users/{id}/sessions',
      tags: ['Users'],
      summary: 'Get sessions associated with the user',
    })
    .input(z.object({ realm: z.string(), id: z.string() })),
}
