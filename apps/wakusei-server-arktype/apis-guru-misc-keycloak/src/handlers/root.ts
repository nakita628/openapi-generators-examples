import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealm = os
  .route({
    method: 'GET',
    path: '/{realm}',
    tags: ['Realms Admin'],
    summary:
      'Get the top-level representation of the realm   It will not include nested information like User and Client representations.',
  })
  .input(type({ realm: type('string') }))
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
    type({
      realm: type('string'),
      'accessCodeLifespan?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'accessCodeLifespanLogin?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'accessCodeLifespanUserAction?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'accessTokenLifespan?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'accessTokenLifespanForImplicitFlow?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'accountTheme?': type('string'),
      'actionTokenGeneratedByAdminLifespan?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'actionTokenGeneratedByUserLifespan?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'adminEventsDetailsEnabled?': type('boolean'),
      'adminEventsEnabled?': type('boolean'),
      'adminTheme?': type('string'),
      'attributes?': type('unknown'),
      'authenticationFlows?': type(AuthenticationFlowRepresentationSchema).array(),
      'authenticatorConfig?': type(AuthenticatorConfigRepresentationSchema).array(),
      'browserFlow?': type('string'),
      'browserSecurityHeaders?': type('unknown'),
      'bruteForceProtected?': type('boolean'),
      'clientAuthenticationFlow?': type('string'),
      'clientScopeMappings?': type('unknown'),
      'clientScopes?': type(ClientScopeRepresentationSchema).array(),
      'clientSessionIdleTimeout?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'clientSessionMaxLifespan?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'clients?': type(ClientRepresentationSchema).array(),
      'components?': MultivaluedHashMapSchema,
      'defaultDefaultClientScopes?': type('string[]'),
      'defaultGroups?': type('string[]'),
      'defaultLocale?': type('string'),
      'defaultOptionalClientScopes?': type('string[]'),
      'defaultRoles?': type('string[]'),
      'defaultSignatureAlgorithm?': type('string'),
      'directGrantFlow?': type('string'),
      'displayName?': type('string'),
      'displayNameHtml?': type('string'),
      'dockerAuthenticationFlow?': type('string'),
      'duplicateEmailsAllowed?': type('boolean'),
      'editUsernameAllowed?': type('boolean'),
      'emailTheme?': type('string'),
      'enabled?': type('boolean'),
      'enabledEventTypes?': type('string[]'),
      'eventsEnabled?': type('boolean'),
      'eventsExpiration?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'eventsListeners?': type('string[]'),
      'failureFactor?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'federatedUsers?': type(UserRepresentationSchema).array(),
      'groups?': type(GroupRepresentationSchema).array(),
      'id?': type('string'),
      'identityProviderMappers?': type(IdentityProviderMapperRepresentationSchema).array(),
      'identityProviders?': type(IdentityProviderRepresentationSchema).array(),
      'internationalizationEnabled?': type('boolean'),
      'keycloakVersion?': type('string'),
      'loginTheme?': type('string'),
      'loginWithEmailAllowed?': type('boolean'),
      'maxDeltaTimeSeconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxFailureWaitSeconds?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'minimumQuickLoginWaitSeconds?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'notBefore?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offlineSessionIdleTimeout?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'offlineSessionMaxLifespan?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'offlineSessionMaxLifespanEnabled?': type('boolean'),
      'otpPolicyAlgorithm?': type('string'),
      'otpPolicyDigits?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'otpPolicyInitialCounter?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'otpPolicyLookAheadWindow?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'otpPolicyPeriod?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'otpPolicyType?': type('string'),
      'otpSupportedApplications?': type('string[]'),
      'passwordPolicy?': type('string'),
      'permanentLockout?': type('boolean'),
      'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
      'quickLoginCheckMilliSeconds?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'refreshTokenMaxReuse?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'registrationAllowed?': type('boolean'),
      'registrationEmailAsUsername?': type('boolean'),
      'registrationFlow?': type('string'),
      'rememberMe?': type('boolean'),
      'requiredActions?': type(RequiredActionProviderRepresentationSchema).array(),
      'resetCredentialsFlow?': type('string'),
      'resetPasswordAllowed?': type('boolean'),
      'revokeRefreshToken?': type('boolean'),
      'roles?': RolesRepresentationSchema,
      'scopeMappings?': type(ScopeMappingRepresentationSchema).array(),
      'smtpServer?': type('unknown'),
      'sslRequired?': type('string'),
      'ssoSessionIdleTimeout?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'ssoSessionIdleTimeoutRememberMe?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'ssoSessionMaxLifespan?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'ssoSessionMaxLifespanRememberMe?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'supportedLocales?': type('string[]'),
      'userFederationMappers?': type(UserFederationMapperRepresentationSchema).array(),
      'userFederationProviders?': type(UserFederationProviderRepresentationSchema).array(),
      'userManagedAccessAllowed?': type('boolean'),
      'users?': type(UserRepresentationSchema).array(),
      'verifyEmail?': type('boolean'),
      'waitIncrementSeconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'webAuthnPolicyAcceptableAaguids?': type('string[]'),
      'webAuthnPolicyAttestationConveyancePreference?': type('string'),
      'webAuthnPolicyAuthenticatorAttachment?': type('string'),
      'webAuthnPolicyAvoidSameAuthenticatorRegister?': type('boolean'),
      'webAuthnPolicyCreateTimeout?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'webAuthnPolicyPasswordlessAcceptableAaguids?': type('string[]'),
      'webAuthnPolicyPasswordlessAttestationConveyancePreference?': type('string'),
      'webAuthnPolicyPasswordlessAuthenticatorAttachment?': type('string'),
      'webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister?': type('boolean'),
      'webAuthnPolicyPasswordlessCreateTimeout?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'webAuthnPolicyPasswordlessRequireResidentKey?': type('string'),
      'webAuthnPolicyPasswordlessRpEntityName?': type('string'),
      'webAuthnPolicyPasswordlessRpId?': type('string'),
      'webAuthnPolicyPasswordlessSignatureAlgorithms?': type('string[]'),
      'webAuthnPolicyPasswordlessUserVerificationRequirement?': type('string'),
      'webAuthnPolicyRequireResidentKey?': type('string'),
      'webAuthnPolicyRpEntityName?': type('string'),
      'webAuthnPolicyRpId?': type('string'),
      'webAuthnPolicySignatureAlgorithms?': type('string[]'),
      'webAuthnPolicyUserVerificationRequirement?': type('string'),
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
  .input(type({ realm: type('string') }))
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
    type({
      realm: type('string'),
      'authClient?': type('string'),
      'authIpAddress?': type('string'),
      'authRealm?': type('string'),
      'authUser?': type('string'),
      'dateFrom?': type('string'),
      'dateTo?': type('string'),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'operationTypes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'resourcePath?': type('string'),
      'resourceTypes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
  .input(type({ realm: type('string') }))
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
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAttackDetectionBruteForceUsersUserId = os
  .route({
    method: 'GET',
    path: '/{realm}/attack-detection/brute-force/users/{userId}',
    tags: ['Attack Detection'],
    summary: 'Get status of a username in brute force detection',
  })
  .input(type({ realm: type('string'), userId: type('string') }))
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
  .input(type({ realm: type('string'), userId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationAuthenticatorProviders = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/authenticator-providers',
    tags: ['Authentication Management'],
    summary: 'Get authenticator providers   Returns a list of authenticator providers.',
  })
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationClientAuthenticatorProviders = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/client-authenticator-providers',
    tags: ['Authentication Management'],
    summary:
      'Get client authenticator providers   Returns a list of client authenticator providers.',
  })
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationConfigDescriptionProviderId = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/config-description/{providerId}',
    tags: ['Authentication Management'],
    summary: 'Get authenticator provider’s configuration description',
  })
  .input(type({ realm: type('string'), providerId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationConfigId = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/config/{id}',
    tags: ['Authentication Management'],
    summary: 'Get authenticator configuration',
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmAuthenticationConfigId = os
  .route({
    method: 'PUT',
    path: '/{realm}/authentication/config/{id}',
    tags: ['Authentication Management'],
    summary: 'Update authenticator configuration',
  })
  .input(
    type({
      realm: type('string'),
      id: type('string'),
      'alias?': type('string'),
      'config?': type('unknown'),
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
  .input(type({ realm: type('string'), id: type('string') }))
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
    type({
      realm: type('string'),
      'authenticator?': type('string'),
      'authenticatorConfig?': type('string'),
      'authenticatorFlow?': type('boolean'),
      'autheticatorFlow?': type('boolean'),
      'flowId?': type('string'),
      'id?': type('string'),
      'parentFlow?': type('string'),
      'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'requirement?': type('string'),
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
  .input(type({ realm: type('string'), executionId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmAuthenticationExecutionsExecutionId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/authentication/executions/{executionId}',
    tags: ['Authentication Management'],
    summary: 'Delete execution',
    successStatus: 204,
  })
  .input(type({ realm: type('string'), executionId: type('string') }))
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
    type({
      realm: type('string'),
      executionId: type('string'),
      'alias?': type('string'),
      'config?': type('unknown'),
      'id?': type('string'),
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
  .input(type({ realm: type('string'), executionId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmAuthenticationExecutionsExecutionIdRaisePriority = os
  .route({
    method: 'POST',
    path: '/{realm}/authentication/executions/{executionId}/raise-priority',
    tags: ['Authentication Management'],
    summary: 'Raise execution’s priority',
    successStatus: 201,
  })
  .input(type({ realm: type('string'), executionId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationFlows = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/flows',
    tags: ['Authentication Management'],
    summary: 'Get authentication flows   Returns a list of authentication flows.',
  })
  .input(type({ realm: type('string') }))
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
    type({
      realm: type('string'),
      'alias?': type('string'),
      'authenticationExecutions?': type(AuthenticationExecutionExportRepresentationSchema).array(),
      'builtIn?': type('boolean'),
      'description?': type('string'),
      'id?': type('string'),
      'providerId?': type('string'),
      'topLevel?': type('boolean'),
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
  .input(type({ realm: type('string'), flowAlias: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationFlowsFlowAliasExecutions = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/flows/{flowAlias}/executions',
    tags: ['Authentication Management'],
    summary: 'Get authentication executions for a flow',
  })
  .input(type({ realm: type('string'), flowAlias: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmAuthenticationFlowsFlowAliasExecutions = os
  .route({
    method: 'PUT',
    path: '/{realm}/authentication/flows/{flowAlias}/executions',
    tags: ['Authentication Management'],
    summary: 'Update authentication executions of a flow',
  })
  .input(
    type({
      realm: type('string'),
      flowAlias: type('string'),
      'alias?': type('string'),
      'authenticationConfig?': type('string'),
      'authenticationFlow?': type('boolean'),
      'configurable?': type('boolean'),
      'displayName?': type('string'),
      'flowId?': type('string'),
      'id?': type('string'),
      'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'level?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'providerId?': type('string'),
      'requirement?': type('string'),
      'requirementChoices?': type('string[]'),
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
  .input(type({ realm: type('string'), flowAlias: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmAuthenticationFlowsFlowAliasExecutionsFlow = os
  .route({
    method: 'POST',
    path: '/{realm}/authentication/flows/{flowAlias}/executions/flow',
    tags: ['Authentication Management'],
    summary: 'Add new flow with new execution to existing flow',
    successStatus: 201,
  })
  .input(type({ realm: type('string'), flowAlias: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationFlowsId = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/flows/{id}',
    tags: ['Authentication Management'],
    summary: 'Get authentication flow for id',
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmAuthenticationFlowsId = os
  .route({
    method: 'PUT',
    path: '/{realm}/authentication/flows/{id}',
    tags: ['Authentication Management'],
    summary: 'Update an authentication flow',
  })
  .input(
    type({
      realm: type('string'),
      id: type('string'),
      'alias?': type('string'),
      'authenticationExecutions?': type(AuthenticationExecutionExportRepresentationSchema).array(),
      'builtIn?': type('boolean'),
      'description?': type('string'),
      'providerId?': type('string'),
      'topLevel?': type('boolean'),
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
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationFormActionProviders = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/form-action-providers',
    tags: ['Authentication Management'],
    summary: 'Get form action providers   Returns a list of form action providers.',
  })
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationFormProviders = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/form-providers',
    tags: ['Authentication Management'],
    summary: 'Get form providers   Returns a list of form providers.',
  })
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationPerClientConfigDescription = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/per-client-config-description',
    tags: ['Authentication Management'],
    summary: 'Get configuration descriptions for all clients',
  })
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmAuthenticationRegisterRequiredAction = os
  .route({
    method: 'POST',
    path: '/{realm}/authentication/register-required-action',
    tags: ['Authentication Management'],
    summary: 'Register a new required actions',
    successStatus: 201,
  })
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationRequiredActions = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/required-actions',
    tags: ['Authentication Management'],
    summary: 'Get required actions   Returns a list of required actions.',
  })
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationRequiredActionsAlias = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/required-actions/{alias}',
    tags: ['Authentication Management'],
    summary: 'Get required action for alias',
  })
  .input(type({ realm: type('string'), alias: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmAuthenticationRequiredActionsAlias = os
  .route({
    method: 'PUT',
    path: '/{realm}/authentication/required-actions/{alias}',
    tags: ['Authentication Management'],
    summary: 'Update required action',
  })
  .input(
    type({
      realm: type('string'),
      alias: type('string'),
      'config?': type('unknown'),
      'defaultAction?': type('boolean'),
      'enabled?': type('boolean'),
      'name?': type('string'),
      'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'providerId?': type('string'),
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
  .input(type({ realm: type('string'), alias: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmAuthenticationRequiredActionsAliasLowerPriority = os
  .route({
    method: 'POST',
    path: '/{realm}/authentication/required-actions/{alias}/lower-priority',
    tags: ['Authentication Management'],
    summary: 'Lower required action’s priority',
    successStatus: 201,
  })
  .input(type({ realm: type('string'), alias: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmAuthenticationRequiredActionsAliasRaisePriority = os
  .route({
    method: 'POST',
    path: '/{realm}/authentication/required-actions/{alias}/raise-priority',
    tags: ['Authentication Management'],
    summary: 'Raise required action’s priority',
    successStatus: 201,
  })
  .input(type({ realm: type('string'), alias: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmAuthenticationUnregisteredRequiredActions = os
  .route({
    method: 'GET',
    path: '/{realm}/authentication/unregistered-required-actions',
    tags: ['Authentication Management'],
    summary: 'Get unregistered required actions   Returns a list of unregistered required actions.',
  })
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClearKeysCache = os
  .route({
    method: 'POST',
    path: '/{realm}/clear-keys-cache',
    tags: ['Realms Admin'],
    summary: 'Clear cache of external public keys (Public keys of clients or Identity providers)',
    successStatus: 201,
  })
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClearRealmCache = os
  .route({
    method: 'POST',
    path: '/{realm}/clear-realm-cache',
    tags: ['Realms Admin'],
    summary: 'Clear realm cache',
    successStatus: 201,
  })
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClearUserCache = os
  .route({
    method: 'POST',
    path: '/{realm}/clear-user-cache',
    tags: ['Realms Admin'],
    summary: 'Clear user cache',
    successStatus: 201,
  })
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientDescriptionConverter = os
  .route({
    method: 'POST',
    path: '/{realm}/client-description-converter',
    tags: ['Realms Admin'],
    summary: 'Base path for importing clients under this realm.',
    successStatus: 201,
  })
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientRegistrationPolicyProviders = os
  .route({
    method: 'GET',
    path: '/{realm}/client-registration-policy/providers',
    tags: ['Client Registration Policy'],
    summary: 'Base path for retrieve providers with the configProperties properly filled',
  })
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientScopes = os
  .route({
    method: 'GET',
    path: '/{realm}/client-scopes',
    tags: ['Client Scopes'],
    summary:
      'Get client scopes belonging to the realm   Returns a list of client scopes belonging to the realm',
  })
  .input(type({ realm: type('string') }))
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
    type({
      realm: type('string'),
      'attributes?': type('unknown'),
      'description?': type('string'),
      'id?': type('string'),
      'name?': type('string'),
      'protocol?': type('string'),
      'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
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
  .input(type({ realm: type('string'), id1: type('string'), id2: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmClientScopesId1ProtocolMappersModelsId2 = os
  .route({
    method: 'PUT',
    path: '/{realm}/client-scopes/{id1}/protocol-mappers/models/{id2}',
    tags: ['Protocol Mappers'],
    summary: 'Update the mapper',
  })
  .input(
    type({
      realm: type('string'),
      id1: type('string'),
      id2: type('string'),
      'config?': type('unknown'),
      'id?': type('string'),
      'name?': type('string'),
      'protocol?': type('string'),
      'protocolMapper?': type('string'),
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
  .input(type({ realm: type('string'), id1: type('string'), id2: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientScopesId = os
  .route({
    method: 'GET',
    path: '/{realm}/client-scopes/{id}',
    tags: ['Client Scopes'],
    summary: 'Get representation of the client scope',
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmClientScopesId = os
  .route({
    method: 'PUT',
    path: '/{realm}/client-scopes/{id}',
    tags: ['Client Scopes'],
    summary: 'Update the client scope',
  })
  .input(
    type({
      realm: type('string'),
      id: type('string'),
      'attributes?': type('unknown'),
      'description?': type('string'),
      'name?': type('string'),
      'protocol?': type('string'),
      'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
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
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientScopesIdProtocolMappersAddModels = os
  .route({
    method: 'POST',
    path: '/{realm}/client-scopes/{id}/protocol-mappers/add-models',
    tags: ['Protocol Mappers'],
    summary: 'Create multiple mappers',
    successStatus: 201,
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientScopesIdProtocolMappersModels = os
  .route({
    method: 'GET',
    path: '/{realm}/client-scopes/{id}/protocol-mappers/models',
    tags: ['Protocol Mappers'],
    summary: 'Get mappers',
  })
  .input(type({ realm: type('string'), id: type('string') }))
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
    type({
      realm: type('string'),
      id: type('string'),
      'config?': type('unknown'),
      'name?': type('string'),
      'protocol?': type('string'),
      'protocolMapper?': type('string'),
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
  .input(type({ realm: type('string'), id: type('string'), protocol: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientScopesIdScopeMappings = os
  .route({
    method: 'GET',
    path: '/{realm}/client-scopes/{id}/scope-mappings',
    tags: ['Scope Mappings'],
    summary: 'Get all scope mappings for the client',
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientScopesIdScopeMappingsClientsClient = os
  .route({
    method: 'GET',
    path: '/{realm}/client-scopes/{id}/scope-mappings/clients/{client}',
    tags: ['Scope Mappings'],
    summary: 'Get the roles associated with a client’s scope   Returns roles for the client.',
  })
  .input(type({ realm: type('string'), id: type('string'), client: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientScopesIdScopeMappingsClientsClient = os
  .route({
    method: 'POST',
    path: '/{realm}/client-scopes/{id}/scope-mappings/clients/{client}',
    tags: ['Scope Mappings'],
    summary: 'Add client-level roles to the client’s scope',
    successStatus: 201,
  })
  .input(type({ realm: type('string'), id: type('string'), client: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmClientScopesIdScopeMappingsClientsClient = os
  .route({
    method: 'DELETE',
    path: '/{realm}/client-scopes/{id}/scope-mappings/clients/{client}',
    tags: ['Scope Mappings'],
    summary: 'Remove client-level roles from the client’s scope.',
    successStatus: 204,
  })
  .input(type({ realm: type('string'), id: type('string'), client: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientScopesIdScopeMappingsClientsClientAvailable = os
  .route({
    method: 'GET',
    path: '/{realm}/client-scopes/{id}/scope-mappings/clients/{client}/available',
    tags: ['Scope Mappings'],
    summary:
      'The available client-level roles   Returns the roles for the client that can be associated with the client’s scope',
  })
  .input(type({ realm: type('string'), id: type('string'), client: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientScopesIdScopeMappingsClientsClientComposite = os
  .route({
    method: 'GET',
    path: '/{realm}/client-scopes/{id}/scope-mappings/clients/{client}/composite',
    tags: ['Scope Mappings'],
    summary:
      'Get effective client roles   Returns the roles for the client that are associated with the client’s scope.',
  })
  .input(type({ realm: type('string'), id: type('string'), client: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientScopesIdScopeMappingsRealm = os
  .route({
    method: 'GET',
    path: '/{realm}/client-scopes/{id}/scope-mappings/realm',
    tags: ['Scope Mappings'],
    summary: 'Get realm-level roles associated with the client’s scope',
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientScopesIdScopeMappingsRealm = os
  .route({
    method: 'POST',
    path: '/{realm}/client-scopes/{id}/scope-mappings/realm',
    tags: ['Scope Mappings'],
    summary: 'Add a set of realm-level roles to the client’s scope',
    successStatus: 201,
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmClientScopesIdScopeMappingsRealm = os
  .route({
    method: 'DELETE',
    path: '/{realm}/client-scopes/{id}/scope-mappings/realm',
    tags: ['Scope Mappings'],
    summary: 'Remove a set of realm-level roles from the client’s scope',
    successStatus: 204,
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientScopesIdScopeMappingsRealmAvailable = os
  .route({
    method: 'GET',
    path: '/{realm}/client-scopes/{id}/scope-mappings/realm/available',
    tags: ['Scope Mappings'],
    summary: 'Get realm-level roles that are available to attach to this client’s scope',
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientScopesIdScopeMappingsRealmComposite = os
  .route({
    method: 'GET',
    path: '/{realm}/client-scopes/{id}/scope-mappings/realm/composite',
    tags: ['Scope Mappings'],
    summary:
      'Get effective realm-level roles associated with the client’s scope   What this does is recurse  any composite roles associated with the client’s scope and adds the roles to this lists.',
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientSessionStats = os
  .route({
    method: 'GET',
    path: '/{realm}/client-session-stats',
    tags: ['Realms Admin'],
    summary: 'Get client session stats   Returns a JSON map.',
  })
  .input(type({ realm: type('string') }))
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
    type({
      realm: type('string'),
      'clientId?': type('string'),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'viewableOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      realm: type('string'),
      'access?': type('unknown'),
      'adminUrl?': type('string'),
      'alwaysDisplayInConsole?': type('boolean'),
      'attributes?': type('unknown'),
      'authenticationFlowBindingOverrides?': type('unknown'),
      'authorizationServicesEnabled?': type('boolean'),
      'authorizationSettings?': ResourceServerRepresentationSchema,
      'baseUrl?': type('string'),
      'bearerOnly?': type('boolean'),
      'clientAuthenticatorType?': type('string'),
      'clientId?': type('string'),
      'consentRequired?': type('boolean'),
      'defaultClientScopes?': type('string[]'),
      'defaultRoles?': type('string[]'),
      'description?': type('string'),
      'directAccessGrantsEnabled?': type('boolean'),
      'enabled?': type('boolean'),
      'frontchannelLogout?': type('boolean'),
      'fullScopeAllowed?': type('boolean'),
      'id?': type('string'),
      'implicitFlowEnabled?': type('boolean'),
      'name?': type('string'),
      'nodeReRegistrationTimeout?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'notBefore?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'optionalClientScopes?': type('string[]'),
      'origin?': type('string'),
      'protocol?': type('string'),
      'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
      'publicClient?': type('boolean'),
      'redirectUris?': type('string[]'),
      'registeredNodes?': type('unknown'),
      'registrationAccessToken?': type('string'),
      'rootUrl?': type('string'),
      'secret?': type('string'),
      'serviceAccountsEnabled?': type('boolean'),
      'standardFlowEnabled?': type('boolean'),
      'surrogateAuthRequired?': type('boolean'),
      'webOrigins?': type('string[]'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsInitialAccess = os
  .route({
    method: 'GET',
    path: '/{realm}/clients-initial-access',
    tags: ['Client Initial Access'],
  })
  .input(type({ realm: type('string') }))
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
    type({
      realm: type('string'),
      'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'expiration?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsId1ProtocolMappersModelsId2 = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id1}/protocol-mappers/models/{id2}',
    tags: ['Protocol Mappers'],
    summary: 'Get mapper by id',
  })
  .input(type({ realm: type('string'), id1: type('string'), id2: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmClientsId1ProtocolMappersModelsId2 = os
  .route({
    method: 'PUT',
    path: '/{realm}/clients/{id1}/protocol-mappers/models/{id2}',
    tags: ['Protocol Mappers'],
    summary: 'Update the mapper',
  })
  .input(
    type({
      realm: type('string'),
      id1: type('string'),
      id2: type('string'),
      'config?': type('unknown'),
      'id?': type('string'),
      'name?': type('string'),
      'protocol?': type('string'),
      'protocolMapper?': type('string'),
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
  .input(type({ realm: type('string'), id1: type('string'), id2: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsId = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}',
    tags: ['Clients'],
    summary: 'Get representation of the client',
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmClientsId = os
  .route({
    method: 'PUT',
    path: '/{realm}/clients/{id}',
    tags: ['Clients'],
    summary: 'Update the client',
  })
  .input(
    type({
      realm: type('string'),
      id: type('string'),
      'access?': type('unknown'),
      'adminUrl?': type('string'),
      'alwaysDisplayInConsole?': type('boolean'),
      'attributes?': type('unknown'),
      'authenticationFlowBindingOverrides?': type('unknown'),
      'authorizationServicesEnabled?': type('boolean'),
      'authorizationSettings?': ResourceServerRepresentationSchema,
      'baseUrl?': type('string'),
      'bearerOnly?': type('boolean'),
      'clientAuthenticatorType?': type('string'),
      'clientId?': type('string'),
      'consentRequired?': type('boolean'),
      'defaultClientScopes?': type('string[]'),
      'defaultRoles?': type('string[]'),
      'description?': type('string'),
      'directAccessGrantsEnabled?': type('boolean'),
      'enabled?': type('boolean'),
      'frontchannelLogout?': type('boolean'),
      'fullScopeAllowed?': type('boolean'),
      'implicitFlowEnabled?': type('boolean'),
      'name?': type('string'),
      'nodeReRegistrationTimeout?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'notBefore?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'optionalClientScopes?': type('string[]'),
      'origin?': type('string'),
      'protocol?': type('string'),
      'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
      'publicClient?': type('boolean'),
      'redirectUris?': type('string[]'),
      'registeredNodes?': type('unknown'),
      'registrationAccessToken?': type('string'),
      'rootUrl?': type('string'),
      'secret?': type('string'),
      'serviceAccountsEnabled?': type('boolean'),
      'standardFlowEnabled?': type('boolean'),
      'surrogateAuthRequired?': type('boolean'),
      'webOrigins?': type('string[]'),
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
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdCertificatesAttr = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/certificates/{attr}',
    tags: ['Client Attribute Certificate'],
    summary: 'Get key info',
  })
  .input(type({ realm: type('string'), id: type('string'), attr: type('string') }))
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
    type({
      realm: type('string'),
      id: type('string'),
      attr: type('string'),
      'format?': type('string'),
      'keyAlias?': type('string'),
      'keyPassword?': type('string'),
      'realmAlias?': type('string'),
      'realmCertificate?': type('boolean'),
      'storePassword?': type('string'),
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
  .input(type({ realm: type('string'), id: type('string'), attr: type('string') }))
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
    type({
      realm: type('string'),
      id: type('string'),
      attr: type('string'),
      'format?': type('string'),
      'keyAlias?': type('string'),
      'keyPassword?': type('string'),
      'realmAlias?': type('string'),
      'realmCertificate?': type('boolean'),
      'storePassword?': type('string'),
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
  .input(type({ realm: type('string'), id: type('string'), attr: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientsIdCertificatesAttrUploadCertificate = os
  .route({
    method: 'POST',
    path: '/{realm}/clients/{id}/certificates/{attr}/upload-certificate',
    tags: ['Client Attribute Certificate'],
    summary: 'Upload only certificate, not private key',
    successStatus: 201,
  })
  .input(type({ realm: type('string'), id: type('string'), attr: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdClientSecret = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/client-secret',
    tags: ['Clients'],
    summary: 'Get the client secret',
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientsIdClientSecret = os
  .route({
    method: 'POST',
    path: '/{realm}/clients/{id}/client-secret',
    tags: ['Clients'],
    summary: 'Generate a new secret for the client',
    successStatus: 201,
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdDefaultClientScopes = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/default-client-scopes',
    tags: ['Clients'],
    summary: 'Get default client scopes.',
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmClientsIdDefaultClientScopesClientScopeId = os
  .route({
    method: 'PUT',
    path: '/{realm}/clients/{id}/default-client-scopes/{clientScopeId}',
    tags: ['Clients'],
  })
  .input(type({ realm: type('string'), id: type('string'), clientScopeId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmClientsIdDefaultClientScopesClientScopeId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/clients/{id}/default-client-scopes/{clientScopeId}',
    tags: ['Clients'],
    successStatus: 204,
  })
  .input(type({ realm: type('string'), id: type('string'), clientScopeId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdEvaluateScopesGenerateExampleAccessToken = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/evaluate-scopes/generate-example-access-token',
    tags: ['Clients'],
    summary: 'Create JSON with payload of example access token',
  })
  .input(
    type({
      realm: type('string'),
      id: type('string'),
      'scope?': type('string'),
      'userId?': type('string'),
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
  .input(type({ realm: type('string'), id: type('string'), 'scope?': type('string') }))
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
    type({
      realm: type('string'),
      id: type('string'),
      roleContainerId: type('string'),
      'scope?': type('string'),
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
    type({
      realm: type('string'),
      id: type('string'),
      roleContainerId: type('string'),
      'scope?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdInstallationProvidersProviderId = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/installation/providers/{providerId}',
    tags: ['Clients'],
  })
  .input(type({ realm: type('string'), id: type('string'), providerId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdManagementPermissions = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/management/permissions',
    tags: ['Clients'],
    summary:
      'Return object stating whether client Authorization permissions have been initialized or not and a reference',
  })
  .input(type({ realm: type('string'), id: type('string') }))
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
    type({
      realm: type('string'),
      id: type('string'),
      'enabled?': type('boolean'),
      'resource?': type('string'),
      'scopePermissions?': type('unknown'),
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
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmClientsIdNodesNode = os
  .route({
    method: 'DELETE',
    path: '/{realm}/clients/{id}/nodes/{node}',
    tags: ['Clients'],
    summary: 'Unregister a cluster node from the client',
    successStatus: 204,
  })
  .input(type({ realm: type('string'), id: type('string'), node: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdOfflineSessionCount = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/offline-session-count',
    tags: ['Clients'],
    summary:
      'Get application offline session count   Returns a number of offline user sessions associated with this client   {      "count": number  }',
  })
  .input(type({ realm: type('string'), id: type('string') }))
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
    type({
      realm: type('string'),
      id: type('string'),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmClientsIdOptionalClientScopesClientScopeId = os
  .route({
    method: 'PUT',
    path: '/{realm}/clients/{id}/optional-client-scopes/{clientScopeId}',
    tags: ['Clients'],
  })
  .input(type({ realm: type('string'), id: type('string'), clientScopeId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmClientsIdOptionalClientScopesClientScopeId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/clients/{id}/optional-client-scopes/{clientScopeId}',
    tags: ['Clients'],
    successStatus: 204,
  })
  .input(type({ realm: type('string'), id: type('string'), clientScopeId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientsIdProtocolMappersAddModels = os
  .route({
    method: 'POST',
    path: '/{realm}/clients/{id}/protocol-mappers/add-models',
    tags: ['Protocol Mappers'],
    summary: 'Create multiple mappers',
    successStatus: 201,
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdProtocolMappersModels = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/protocol-mappers/models',
    tags: ['Protocol Mappers'],
    summary: 'Get mappers',
  })
  .input(type({ realm: type('string'), id: type('string') }))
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
    type({
      realm: type('string'),
      id: type('string'),
      'config?': type('unknown'),
      'name?': type('string'),
      'protocol?': type('string'),
      'protocolMapper?': type('string'),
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
  .input(type({ realm: type('string'), id: type('string'), protocol: type('string') }))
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
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientsIdRegistrationAccessToken = os
  .route({
    method: 'POST',
    path: '/{realm}/clients/{id}/registration-access-token',
    tags: ['Clients'],
    summary: 'Generate a new registration access token for the client',
    successStatus: 201,
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdRoles = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/roles',
    tags: ['Roles'],
    summary: 'Get all roles for the realm or client',
  })
  .input(
    type({
      realm: type('string'),
      id: type('string'),
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'search?': type('string'),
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
    type({
      realm: type('string'),
      id: type('string'),
      'attributes?': type('unknown'),
      'clientRole?': type('boolean'),
      'composite?': type('boolean'),
      'composites?': RoleRepresentationCompositesSchema,
      'containerId?': type('string'),
      'description?': type('string'),
      'name?': type('string'),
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
  .input(type({ realm: type('string'), id: type('string'), 'role-name': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmClientsIdRolesRoleName = os
  .route({
    method: 'PUT',
    path: '/{realm}/clients/{id}/roles/{role-name}',
    tags: ['Roles'],
    summary: 'Update a role by name',
  })
  .input(
    type({
      realm: type('string'),
      id: type('string'),
      'role-name': type('string'),
      'attributes?': type('unknown'),
      'clientRole?': type('boolean'),
      'composite?': type('boolean'),
      'composites?': RoleRepresentationCompositesSchema,
      'containerId?': type('string'),
      'description?': type('string'),
      'name?': type('string'),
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
  .input(type({ realm: type('string'), id: type('string'), 'role-name': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdRolesRoleNameComposites = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/roles/{role-name}/composites',
    tags: ['Roles'],
    summary: 'Get composites of the role',
  })
  .input(type({ realm: type('string'), id: type('string'), 'role-name': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientsIdRolesRoleNameComposites = os
  .route({
    method: 'POST',
    path: '/{realm}/clients/{id}/roles/{role-name}/composites',
    tags: ['Roles'],
    summary: 'Add a composite to the role',
    successStatus: 201,
  })
  .input(type({ realm: type('string'), id: type('string'), 'role-name': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmClientsIdRolesRoleNameComposites = os
  .route({
    method: 'DELETE',
    path: '/{realm}/clients/{id}/roles/{role-name}/composites',
    tags: ['Roles'],
    summary: 'Remove roles from the role’s composite',
    successStatus: 204,
  })
  .input(type({ realm: type('string'), id: type('string'), 'role-name': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdRolesRoleNameCompositesClientsClient = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/roles/{role-name}/composites/clients/{client}',
    tags: ['Roles'],
    summary: 'An app-level roles for the specified app for the role’s composite',
  })
  .input(
    type({
      realm: type('string'),
      id: type('string'),
      'role-name': type('string'),
      client: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdRolesRoleNameCompositesRealm = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/roles/{role-name}/composites/realm',
    tags: ['Roles'],
    summary: 'Get realm-level roles of the role’s composite',
  })
  .input(type({ realm: type('string'), id: type('string'), 'role-name': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdRolesRoleNameGroups = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/roles/{role-name}/groups',
    tags: ['Roles'],
    summary: 'Return List of Groups that have the specified role name',
  })
  .input(
    type({
      realm: type('string'),
      id: type('string'),
      'role-name': type('string'),
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ realm: type('string'), id: type('string'), 'role-name': type('string') }))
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
    type({
      realm: type('string'),
      id: type('string'),
      'role-name': type('string'),
      'enabled?': type('boolean'),
      'resource?': type('string'),
      'scopePermissions?': type('unknown'),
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
    type({
      realm: type('string'),
      id: type('string'),
      'role-name': type('string'),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdScopeMappingsClientsClient = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/scope-mappings/clients/{client}',
    tags: ['Scope Mappings'],
    summary: 'Get the roles associated with a client’s scope   Returns roles for the client.',
  })
  .input(type({ realm: type('string'), id: type('string'), client: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientsIdScopeMappingsClientsClient = os
  .route({
    method: 'POST',
    path: '/{realm}/clients/{id}/scope-mappings/clients/{client}',
    tags: ['Scope Mappings'],
    summary: 'Add client-level roles to the client’s scope',
    successStatus: 201,
  })
  .input(type({ realm: type('string'), id: type('string'), client: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmClientsIdScopeMappingsClientsClient = os
  .route({
    method: 'DELETE',
    path: '/{realm}/clients/{id}/scope-mappings/clients/{client}',
    tags: ['Scope Mappings'],
    summary: 'Remove client-level roles from the client’s scope.',
    successStatus: 204,
  })
  .input(type({ realm: type('string'), id: type('string'), client: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdScopeMappingsClientsClientAvailable = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/scope-mappings/clients/{client}/available',
    tags: ['Scope Mappings'],
    summary:
      'The available client-level roles   Returns the roles for the client that can be associated with the client’s scope',
  })
  .input(type({ realm: type('string'), id: type('string'), client: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdScopeMappingsClientsClientComposite = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/scope-mappings/clients/{client}/composite',
    tags: ['Scope Mappings'],
    summary:
      'Get effective client roles   Returns the roles for the client that are associated with the client’s scope.',
  })
  .input(type({ realm: type('string'), id: type('string'), client: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdScopeMappingsRealm = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/scope-mappings/realm',
    tags: ['Scope Mappings'],
    summary: 'Get realm-level roles associated with the client’s scope',
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmClientsIdScopeMappingsRealm = os
  .route({
    method: 'POST',
    path: '/{realm}/clients/{id}/scope-mappings/realm',
    tags: ['Scope Mappings'],
    summary: 'Add a set of realm-level roles to the client’s scope',
    successStatus: 201,
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmClientsIdScopeMappingsRealm = os
  .route({
    method: 'DELETE',
    path: '/{realm}/clients/{id}/scope-mappings/realm',
    tags: ['Scope Mappings'],
    summary: 'Remove a set of realm-level roles from the client’s scope',
    successStatus: 204,
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdScopeMappingsRealmAvailable = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/scope-mappings/realm/available',
    tags: ['Scope Mappings'],
    summary: 'Get realm-level roles that are available to attach to this client’s scope',
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdScopeMappingsRealmComposite = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/scope-mappings/realm/composite',
    tags: ['Scope Mappings'],
    summary:
      'Get effective realm-level roles associated with the client’s scope   What this does is recurse  any composite roles associated with the client’s scope and adds the roles to this lists.',
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdServiceAccountUser = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/service-account-user',
    tags: ['Clients'],
    summary: 'Get a user dedicated to the service account',
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdSessionCount = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/session-count',
    tags: ['Clients'],
    summary:
      'Get application session count   Returns a number of user sessions associated with this client   {      "count": number  }',
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmClientsIdTestNodesAvailable = os
  .route({
    method: 'GET',
    path: '/{realm}/clients/{id}/test-nodes-available',
    tags: ['Clients'],
    summary:
      "Test if registered cluster nodes are available   Tests availability by sending 'ping' request to all cluster nodes.",
  })
  .input(type({ realm: type('string'), id: type('string') }))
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
    type({
      realm: type('string'),
      id: type('string'),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmComponents = os
  .route({ method: 'GET', path: '/{realm}/components', tags: ['Component'] })
  .input(
    type({
      realm: type('string'),
      'name?': type('string'),
      'parent?': type('string'),
      'type?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmComponents = os
  .route({ method: 'POST', path: '/{realm}/components', tags: ['Component'], successStatus: 201 })
  .input(
    type({
      realm: type('string'),
      'config?': MultivaluedHashMapSchema,
      'id?': type('string'),
      'name?': type('string'),
      'parentId?': type('string'),
      'providerId?': type('string'),
      'providerType?': type('string'),
      'subType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmComponentsId = os
  .route({ method: 'GET', path: '/{realm}/components/{id}', tags: ['Component'] })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmComponentsId = os
  .route({ method: 'PUT', path: '/{realm}/components/{id}', tags: ['Component'] })
  .input(
    type({
      realm: type('string'),
      id: type('string'),
      'config?': MultivaluedHashMapSchema,
      'name?': type('string'),
      'parentId?': type('string'),
      'providerId?': type('string'),
      'providerType?': type('string'),
      'subType?': type('string'),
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
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmComponentsIdSubComponentTypes = os
  .route({
    method: 'GET',
    path: '/{realm}/components/{id}/sub-component-types',
    tags: ['Component'],
    summary:
      'List of subcomponent types that are available to configure for a particular parent component.',
  })
  .input(type({ realm: type('string'), id: type('string'), 'type?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmCredentialRegistrators = os
  .route({ method: 'GET', path: '/{realm}/credential-registrators', tags: ['Realms Admin'] })
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmDefaultDefaultClientScopes = os
  .route({
    method: 'GET',
    path: '/{realm}/default-default-client-scopes',
    tags: ['Realms Admin'],
    summary: 'Get realm default client scopes.',
  })
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmDefaultDefaultClientScopesClientScopeId = os
  .route({
    method: 'PUT',
    path: '/{realm}/default-default-client-scopes/{clientScopeId}',
    tags: ['Realms Admin'],
  })
  .input(type({ realm: type('string'), clientScopeId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmDefaultDefaultClientScopesClientScopeId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/default-default-client-scopes/{clientScopeId}',
    tags: ['Realms Admin'],
    successStatus: 204,
  })
  .input(type({ realm: type('string'), clientScopeId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmDefaultGroups = os
  .route({
    method: 'GET',
    path: '/{realm}/default-groups',
    tags: ['Realms Admin'],
    summary: 'Get group hierarchy.',
  })
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmDefaultGroupsGroupId = os
  .route({ method: 'PUT', path: '/{realm}/default-groups/{groupId}', tags: ['Realms Admin'] })
  .input(type({ realm: type('string'), groupId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmDefaultGroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/default-groups/{groupId}',
    tags: ['Realms Admin'],
    successStatus: 204,
  })
  .input(type({ realm: type('string'), groupId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmDefaultOptionalClientScopes = os
  .route({
    method: 'GET',
    path: '/{realm}/default-optional-client-scopes',
    tags: ['Realms Admin'],
    summary: 'Get realm optional client scopes.',
  })
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmDefaultOptionalClientScopesClientScopeId = os
  .route({
    method: 'PUT',
    path: '/{realm}/default-optional-client-scopes/{clientScopeId}',
    tags: ['Realms Admin'],
  })
  .input(type({ realm: type('string'), clientScopeId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmDefaultOptionalClientScopesClientScopeId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/default-optional-client-scopes/{clientScopeId}',
    tags: ['Realms Admin'],
    successStatus: 204,
  })
  .input(type({ realm: type('string'), clientScopeId: type('string') }))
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
    type({
      realm: type('string'),
      'client?': type('string'),
      'dateFrom?': type('string'),
      'dateTo?': type('string'),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'ipAddress?': type('string'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'user?': type('string'),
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
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmEventsConfig = os
  .route({
    method: 'GET',
    path: '/{realm}/events/config',
    tags: ['Realms Admin'],
    summary:
      'Get the events provider configuration   Returns JSON object with events provider configuration',
  })
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmEventsConfig = os
  .route({
    method: 'PUT',
    path: '/{realm}/events/config',
    tags: ['Realms Admin'],
    summary: 'Update the events provider   Change the events provider and/or its configuration',
  })
  .input(
    type({
      realm: type('string'),
      'adminEventsDetailsEnabled?': type('boolean'),
      'adminEventsEnabled?': type('boolean'),
      'enabledEventTypes?': type('string[]'),
      'eventsEnabled?': type('boolean'),
      'eventsExpiration?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'eventsListeners?': type('string[]'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmGroupByPathPath = os
  .route({ method: 'GET', path: '/{realm}/group-by-path/{path}', tags: ['Realms Admin'] })
  .input(type({ realm: type('string'), path: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmGroups = os
  .route({
    method: 'GET',
    path: '/{realm}/groups',
    tags: ['Groups'],
    summary: 'Get group hierarchy.',
  })
  .input(
    type({
      realm: type('string'),
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'search?': type('string'),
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
    type({
      realm: type('string'),
      'access?': type('unknown'),
      'attributes?': type('unknown'),
      'clientRoles?': type('unknown'),
      'id?': type('string'),
      'name?': type('string'),
      'path?': type('string'),
      'realmRoles?': type('string[]'),
      'subGroups?': type(GroupRepresentationSchema).array(),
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
    type({
      realm: type('string'),
      'search?': type('string'),
      'top?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmGroupsId = os
  .route({ method: 'GET', path: '/{realm}/groups/{id}', tags: ['Groups'] })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmGroupsId = os
  .route({
    method: 'PUT',
    path: '/{realm}/groups/{id}',
    tags: ['Groups'],
    summary: 'Update group, ignores subgroups.',
  })
  .input(
    type({
      realm: type('string'),
      id: type('string'),
      'access?': type('unknown'),
      'attributes?': type('unknown'),
      'clientRoles?': type('unknown'),
      'name?': type('string'),
      'path?': type('string'),
      'realmRoles?': type('string[]'),
      'subGroups?': type(GroupRepresentationSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmGroupsId = os
  .route({ method: 'DELETE', path: '/{realm}/groups/{id}', tags: ['Groups'], successStatus: 204 })
  .input(type({ realm: type('string'), id: type('string') }))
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
    type({
      realm: type('string'),
      id: type('string'),
      'access?': type('unknown'),
      'attributes?': type('unknown'),
      'clientRoles?': type('unknown'),
      'name?': type('string'),
      'path?': type('string'),
      'realmRoles?': type('string[]'),
      'subGroups?': type(GroupRepresentationSchema).array(),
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
  .input(type({ realm: type('string'), id: type('string') }))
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
    type({
      realm: type('string'),
      id: type('string'),
      'enabled?': type('boolean'),
      'resource?': type('string'),
      'scopePermissions?': type('unknown'),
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
    type({
      realm: type('string'),
      id: type('string'),
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmGroupsIdRoleMappingsClientsClient = os
  .route({
    method: 'GET',
    path: '/{realm}/groups/{id}/role-mappings/clients/{client}',
    tags: ['Client Role Mappings'],
    summary: 'Get client-level role mappings for the user, and the app',
  })
  .input(type({ realm: type('string'), id: type('string'), client: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmGroupsIdRoleMappingsClientsClient = os
  .route({
    method: 'POST',
    path: '/{realm}/groups/{id}/role-mappings/clients/{client}',
    tags: ['Client Role Mappings'],
    summary: 'Add client-level roles to the user role mapping',
    successStatus: 201,
  })
  .input(type({ realm: type('string'), id: type('string'), client: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmGroupsIdRoleMappingsClientsClient = os
  .route({
    method: 'DELETE',
    path: '/{realm}/groups/{id}/role-mappings/clients/{client}',
    tags: ['Client Role Mappings'],
    summary: 'Delete client-level roles from user role mapping',
    successStatus: 204,
  })
  .input(type({ realm: type('string'), id: type('string'), client: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmGroupsIdRoleMappingsClientsClientAvailable = os
  .route({
    method: 'GET',
    path: '/{realm}/groups/{id}/role-mappings/clients/{client}/available',
    tags: ['Client Role Mappings'],
    summary: 'Get available client-level roles that can be mapped to the user',
  })
  .input(type({ realm: type('string'), id: type('string'), client: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmGroupsIdRoleMappingsClientsClientComposite = os
  .route({
    method: 'GET',
    path: '/{realm}/groups/{id}/role-mappings/clients/{client}/composite',
    tags: ['Client Role Mappings'],
    summary: 'Get effective client-level role mappings   This recurses any composite roles',
  })
  .input(type({ realm: type('string'), id: type('string'), client: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmGroupsIdRoleMappingsRealm = os
  .route({
    method: 'GET',
    path: '/{realm}/groups/{id}/role-mappings/realm',
    tags: ['Role Mapper'],
    summary: 'Get realm-level role mappings',
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmGroupsIdRoleMappingsRealm = os
  .route({
    method: 'POST',
    path: '/{realm}/groups/{id}/role-mappings/realm',
    tags: ['Role Mapper'],
    summary: 'Add realm-level role mappings to the user',
    successStatus: 201,
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmGroupsIdRoleMappingsRealm = os
  .route({
    method: 'DELETE',
    path: '/{realm}/groups/{id}/role-mappings/realm',
    tags: ['Role Mapper'],
    summary: 'Delete realm-level role mappings',
    successStatus: 204,
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmGroupsIdRoleMappingsRealmAvailable = os
  .route({
    method: 'GET',
    path: '/{realm}/groups/{id}/role-mappings/realm/available',
    tags: ['Role Mapper'],
    summary: 'Get realm-level roles that can be mapped',
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmGroupsIdRoleMappingsRealmComposite = os
  .route({
    method: 'GET',
    path: '/{realm}/groups/{id}/role-mappings/realm/composite',
    tags: ['Role Mapper'],
    summary:
      'Get effective realm-level role mappings   This will recurse all composite roles to get the result.',
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmIdentityProviderImportConfig = os
  .route({
    method: 'POST',
    path: '/{realm}/identity-provider/import-config',
    tags: ['Identity Providers'],
    summary: 'Import identity provider from uploaded JSON file',
    successStatus: 201,
  })
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmIdentityProviderInstances = os
  .route({
    method: 'GET',
    path: '/{realm}/identity-provider/instances',
    tags: ['Identity Providers'],
    summary: 'Get identity providers',
  })
  .input(type({ realm: type('string') }))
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
    type({
      realm: type('string'),
      'addReadTokenRoleOnCreate?': type('boolean'),
      'alias?': type('string'),
      'config?': type('unknown'),
      'displayName?': type('string'),
      'enabled?': type('boolean'),
      'firstBrokerLoginFlowAlias?': type('string'),
      'internalId?': type('string'),
      'linkOnly?': type('boolean'),
      'postBrokerLoginFlowAlias?': type('string'),
      'providerId?': type('string'),
      'storeToken?': type('boolean'),
      'trustEmail?': type('boolean'),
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
  .input(type({ realm: type('string'), alias: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmIdentityProviderInstancesAlias = os
  .route({
    method: 'PUT',
    path: '/{realm}/identity-provider/instances/{alias}',
    tags: ['Identity Providers'],
    summary: 'Update the identity provider',
  })
  .input(
    type({
      realm: type('string'),
      alias: type('string'),
      'addReadTokenRoleOnCreate?': type('boolean'),
      'config?': type('unknown'),
      'displayName?': type('string'),
      'enabled?': type('boolean'),
      'firstBrokerLoginFlowAlias?': type('string'),
      'internalId?': type('string'),
      'linkOnly?': type('boolean'),
      'postBrokerLoginFlowAlias?': type('string'),
      'providerId?': type('string'),
      'storeToken?': type('boolean'),
      'trustEmail?': type('boolean'),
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
  .input(type({ realm: type('string'), alias: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmIdentityProviderInstancesAliasExport = os
  .route({
    method: 'GET',
    path: '/{realm}/identity-provider/instances/{alias}/export',
    tags: ['Identity Providers'],
    summary: 'Export public broker configuration for identity provider',
  })
  .input(type({ realm: type('string'), alias: type('string'), 'format?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmIdentityProviderInstancesAliasManagementPermissions = os
  .route({
    method: 'GET',
    path: '/{realm}/identity-provider/instances/{alias}/management/permissions',
    tags: ['Identity Providers'],
    summary:
      'Return object stating whether client Authorization permissions have been initialized or not and a reference',
  })
  .input(type({ realm: type('string'), alias: type('string') }))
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
    type({
      realm: type('string'),
      alias: type('string'),
      'enabled?': type('boolean'),
      'resource?': type('string'),
      'scopePermissions?': type('unknown'),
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
  .input(type({ realm: type('string'), alias: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmIdentityProviderInstancesAliasMappers = os
  .route({
    method: 'GET',
    path: '/{realm}/identity-provider/instances/{alias}/mappers',
    tags: ['Identity Providers'],
    summary: 'Get mappers for identity provider',
  })
  .input(type({ realm: type('string'), alias: type('string') }))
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
    type({
      realm: type('string'),
      alias: type('string'),
      'config?': type('unknown'),
      'id?': type('string'),
      'identityProviderAlias?': type('string'),
      'identityProviderMapper?': type('string'),
      'name?': type('string'),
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
  .input(type({ realm: type('string'), alias: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmIdentityProviderInstancesAliasMappersId = os
  .route({
    method: 'PUT',
    path: '/{realm}/identity-provider/instances/{alias}/mappers/{id}',
    tags: ['Identity Providers'],
    summary: 'Update a mapper for the identity provider',
  })
  .input(
    type({
      realm: type('string'),
      alias: type('string'),
      id: type('string'),
      'config?': type('unknown'),
      'identityProviderAlias?': type('string'),
      'identityProviderMapper?': type('string'),
      'name?': type('string'),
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
  .input(type({ realm: type('string'), alias: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmIdentityProviderProvidersProviderId = os
  .route({
    method: 'GET',
    path: '/{realm}/identity-provider/providers/{provider_id}',
    tags: ['Identity Providers'],
    summary: 'Get identity providers',
  })
  .input(type({ realm: type('string'), provider_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmKeys = os
  .route({ method: 'GET', path: '/{realm}/keys', tags: ['Key'] })
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmLogoutAll = os
  .route({
    method: 'POST',
    path: '/{realm}/logout-all',
    tags: ['Realms Admin'],
    summary: 'Removes all user sessions.',
    successStatus: 201,
  })
  .input(type({ realm: type('string') }))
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
    type({
      realm: type('string'),
      'exportClients?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exportGroupsAndRoles?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    type({
      realm: type('string'),
      'clients?': type(ClientRepresentationSchema).array(),
      'groups?': type(GroupRepresentationSchema).array(),
      'identityProviders?': type(IdentityProviderRepresentationSchema).array(),
      'ifResourceExists?': type('string'),
      'policy?': type("'SKIP' | 'OVERWRITE' | 'FAIL'"),
      'roles?': RolesRepresentationSchema,
      'users?': type(UserRepresentationSchema).array(),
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
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmRoles = os
  .route({
    method: 'GET',
    path: '/{realm}/roles',
    tags: ['Roles'],
    summary: 'Get all roles for the realm or client',
  })
  .input(
    type({
      realm: type('string'),
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'search?': type('string'),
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
    type({
      realm: type('string'),
      'attributes?': type('unknown'),
      'clientRole?': type('boolean'),
      'composite?': type('boolean'),
      'composites?': RoleRepresentationCompositesSchema,
      'containerId?': type('string'),
      'description?': type('string'),
      'id?': type('string'),
      'name?': type('string'),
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
  .input(type({ realm: type('string'), 'role-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmRolesByIdRoleId = os
  .route({
    method: 'PUT',
    path: '/{realm}/roles-by-id/{role-id}',
    tags: ['Roles (by ID)'],
    summary: 'Update the role',
  })
  .input(
    type({
      realm: type('string'),
      'role-id': type('string'),
      'attributes?': type('unknown'),
      'clientRole?': type('boolean'),
      'composite?': type('boolean'),
      'composites?': RoleRepresentationCompositesSchema,
      'containerId?': type('string'),
      'description?': type('string'),
      'id?': type('string'),
      'name?': type('string'),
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
  .input(type({ realm: type('string'), 'role-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmRolesByIdRoleIdComposites = os
  .route({
    method: 'GET',
    path: '/{realm}/roles-by-id/{role-id}/composites',
    tags: ['Roles (by ID)'],
    summary:
      'Get role’s children   Returns a set of role’s children provided the role is a composite.',
  })
  .input(type({ realm: type('string'), 'role-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmRolesByIdRoleIdComposites = os
  .route({
    method: 'POST',
    path: '/{realm}/roles-by-id/{role-id}/composites',
    tags: ['Roles (by ID)'],
    summary: 'Make the role a composite role by associating some child roles',
    successStatus: 201,
  })
  .input(type({ realm: type('string'), 'role-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmRolesByIdRoleIdComposites = os
  .route({
    method: 'DELETE',
    path: '/{realm}/roles-by-id/{role-id}/composites',
    tags: ['Roles (by ID)'],
    summary: 'Remove a set of roles from the role’s composite',
    successStatus: 204,
  })
  .input(type({ realm: type('string'), 'role-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmRolesByIdRoleIdCompositesClientsClient = os
  .route({
    method: 'GET',
    path: '/{realm}/roles-by-id/{role-id}/composites/clients/{client}',
    tags: ['Roles (by ID)'],
    summary: 'Get client-level roles for the client that are in the role’s composite',
  })
  .input(type({ realm: type('string'), 'role-id': type('string'), client: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmRolesByIdRoleIdCompositesRealm = os
  .route({
    method: 'GET',
    path: '/{realm}/roles-by-id/{role-id}/composites/realm',
    tags: ['Roles (by ID)'],
    summary: 'Get realm-level roles that are in the role’s composite',
  })
  .input(type({ realm: type('string'), 'role-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmRolesByIdRoleIdManagementPermissions = os
  .route({
    method: 'GET',
    path: '/{realm}/roles-by-id/{role-id}/management/permissions',
    tags: ['Roles (by ID)'],
    summary:
      'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
  })
  .input(type({ realm: type('string'), 'role-id': type('string') }))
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
    type({
      realm: type('string'),
      'role-id': type('string'),
      'enabled?': type('boolean'),
      'resource?': type('string'),
      'scopePermissions?': type('unknown'),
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
  .input(type({ realm: type('string'), 'role-name': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmRolesRoleName = os
  .route({
    method: 'PUT',
    path: '/{realm}/roles/{role-name}',
    tags: ['Roles'],
    summary: 'Update a role by name',
  })
  .input(
    type({
      realm: type('string'),
      'role-name': type('string'),
      'attributes?': type('unknown'),
      'clientRole?': type('boolean'),
      'composite?': type('boolean'),
      'composites?': RoleRepresentationCompositesSchema,
      'containerId?': type('string'),
      'description?': type('string'),
      'id?': type('string'),
      'name?': type('string'),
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
  .input(type({ realm: type('string'), 'role-name': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmRolesRoleNameComposites = os
  .route({
    method: 'GET',
    path: '/{realm}/roles/{role-name}/composites',
    tags: ['Roles'],
    summary: 'Get composites of the role',
  })
  .input(type({ realm: type('string'), 'role-name': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmRolesRoleNameComposites = os
  .route({
    method: 'POST',
    path: '/{realm}/roles/{role-name}/composites',
    tags: ['Roles'],
    summary: 'Add a composite to the role',
    successStatus: 201,
  })
  .input(type({ realm: type('string'), 'role-name': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmRolesRoleNameComposites = os
  .route({
    method: 'DELETE',
    path: '/{realm}/roles/{role-name}/composites',
    tags: ['Roles'],
    summary: 'Remove roles from the role’s composite',
    successStatus: 204,
  })
  .input(type({ realm: type('string'), 'role-name': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmRolesRoleNameCompositesClientsClient = os
  .route({
    method: 'GET',
    path: '/{realm}/roles/{role-name}/composites/clients/{client}',
    tags: ['Roles'],
    summary: 'An app-level roles for the specified app for the role’s composite',
  })
  .input(type({ realm: type('string'), 'role-name': type('string'), client: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmRolesRoleNameCompositesRealm = os
  .route({
    method: 'GET',
    path: '/{realm}/roles/{role-name}/composites/realm',
    tags: ['Roles'],
    summary: 'Get realm-level roles of the role’s composite',
  })
  .input(type({ realm: type('string'), 'role-name': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmRolesRoleNameGroups = os
  .route({
    method: 'GET',
    path: '/{realm}/roles/{role-name}/groups',
    tags: ['Roles'],
    summary: 'Return List of Groups that have the specified role name',
  })
  .input(
    type({
      realm: type('string'),
      'role-name': type('string'),
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ realm: type('string'), 'role-name': type('string') }))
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
    type({
      realm: type('string'),
      'role-name': type('string'),
      'enabled?': type('boolean'),
      'resource?': type('string'),
      'scopePermissions?': type('unknown'),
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
    type({
      realm: type('string'),
      'role-name': type('string'),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ realm: type('string'), session: type('string') }))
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
    type({
      realm: type('string'),
      'action?': type('string'),
      'bindCredential?': type('string'),
      'bindDn?': type('string'),
      'componentId?': type('string'),
      'connectionTimeout?': type('string'),
      'connectionUrl?': type('string'),
      'startTls?': type('string'),
      'useTruststoreSpi?': type('string'),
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
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUserStorageIdName = os
  .route({
    method: 'GET',
    path: '/{realm}/user-storage/{id}/name',
    tags: ['User Storage Provider'],
    summary:
      'Need this for admin console to display simple name of provider when displaying user detail   KEYCLOAK-4328',
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmUserStorageIdRemoveImportedUsers = os
  .route({
    method: 'POST',
    path: '/{realm}/user-storage/{id}/remove-imported-users',
    tags: ['User Storage Provider'],
    summary: 'Remove imported users',
    successStatus: 201,
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmUserStorageIdSync = os
  .route({
    method: 'POST',
    path: '/{realm}/user-storage/{id}/sync',
    tags: ['User Storage Provider'],
    summary: 'Trigger sync of users   Action can be "triggerFullSync" or "triggerChangedUsersSync"',
    successStatus: 201,
  })
  .input(type({ realm: type('string'), id: type('string'), 'action?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmUserStorageIdUnlinkUsers = os
  .route({
    method: 'POST',
    path: '/{realm}/user-storage/{id}/unlink-users',
    tags: ['User Storage Provider'],
    summary: 'Unlink imported users from a storage provider',
    successStatus: 201,
  })
  .input(type({ realm: type('string'), id: type('string') }))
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
    type({
      realm: type('string'),
      parentId: type('string'),
      id: type('string'),
      'direction?': type('string'),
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
    type({
      realm: type('string'),
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'email?': type('string'),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'firstName?': type('string'),
      'lastName?': type('string'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'search?': type('string'),
      'username?': type('string'),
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
    type({
      realm: type('string'),
      'access?': type('unknown'),
      'attributes?': type('unknown'),
      'clientConsents?': type(UserConsentRepresentationSchema).array(),
      'clientRoles?': type('unknown'),
      'createdTimestamp?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'credentials?': type(CredentialRepresentationSchema).array(),
      'disableableCredentialTypes?': type('string[]'),
      'email?': type('string'),
      'emailVerified?': type('boolean'),
      'enabled?': type('boolean'),
      'federatedIdentities?': type(FederatedIdentityRepresentationSchema).array(),
      'federationLink?': type('string'),
      'firstName?': type('string'),
      'groups?': type('string[]'),
      'id?': type('string'),
      'lastName?': type('string'),
      'notBefore?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'origin?': type('string'),
      'realmRoles?': type('string[]'),
      'requiredActions?': type('string[]'),
      'self?': type('string'),
      'serviceAccountClientId?': type('string'),
      'username?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersManagementPermissions = os
  .route({ method: 'GET', path: '/{realm}/users-management-permissions', tags: ['Realms Admin'] })
  .input(type({ realm: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmUsersManagementPermissions = os
  .route({ method: 'PUT', path: '/{realm}/users-management-permissions', tags: ['Realms Admin'] })
  .input(
    type({
      realm: type('string'),
      'enabled?': type('boolean'),
      'resource?': type('string'),
      'scopePermissions?': type('unknown'),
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
    type({
      realm: type('string'),
      'email?': type('string'),
      'firstName?': type('string'),
      'lastName?': type('string'),
      'search?': type('string'),
      'username?': type('string'),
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
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmUsersId = os
  .route({
    method: 'PUT',
    path: '/{realm}/users/{id}',
    tags: ['Users'],
    summary: 'Update the user',
  })
  .input(
    type({
      realm: type('string'),
      id: type('string'),
      'access?': type('unknown'),
      'attributes?': type('unknown'),
      'clientConsents?': type(UserConsentRepresentationSchema).array(),
      'clientRoles?': type('unknown'),
      'createdTimestamp?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'credentials?': type(CredentialRepresentationSchema).array(),
      'disableableCredentialTypes?': type('string[]'),
      'email?': type('string'),
      'emailVerified?': type('boolean'),
      'enabled?': type('boolean'),
      'federatedIdentities?': type(FederatedIdentityRepresentationSchema).array(),
      'federationLink?': type('string'),
      'firstName?': type('string'),
      'groups?': type('string[]'),
      'lastName?': type('string'),
      'notBefore?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'origin?': type('string'),
      'realmRoles?': type('string[]'),
      'requiredActions?': type('string[]'),
      'self?': type('string'),
      'serviceAccountClientId?': type('string'),
      'username?': type('string'),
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
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdConfiguredUserStorageCredentialTypes = os
  .route({
    method: 'GET',
    path: '/{realm}/users/{id}/configured-user-storage-credential-types',
    tags: ['Users'],
    summary:
      'Return credential types, which are provided by the user storage where user is stored.',
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdConsents = os
  .route({
    method: 'GET',
    path: '/{realm}/users/{id}/consents',
    tags: ['Users'],
    summary: 'Get consents granted by the user',
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmUsersIdConsentsClient = os
  .route({
    method: 'DELETE',
    path: '/{realm}/users/{id}/consents/{client}',
    tags: ['Users'],
    summary: 'Revoke consent and offline tokens for particular client from user',
    successStatus: 204,
  })
  .input(type({ realm: type('string'), id: type('string'), client: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdCredentials = os
  .route({ method: 'GET', path: '/{realm}/users/{id}/credentials', tags: ['Users'] })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmUsersIdCredentialsCredentialId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/users/{id}/credentials/{credentialId}',
    tags: ['Users'],
    summary: 'Remove a credential for a user',
    successStatus: 204,
  })
  .input(type({ realm: type('string'), id: type('string'), credentialId: type('string') }))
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
    type({
      realm: type('string'),
      id: type('string'),
      credentialId: type('string'),
      newPreviousCredentialId: type('string'),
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
  .input(type({ realm: type('string'), id: type('string'), credentialId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmUsersIdCredentialsCredentialIdUserLabel = os
  .route({
    method: 'PUT',
    path: '/{realm}/users/{id}/credentials/{credentialId}/userLabel',
    tags: ['Users'],
    summary: 'Update a credential label for a user',
  })
  .input(type({ realm: type('string'), id: type('string'), credentialId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmUsersIdDisableCredentialTypes = os
  .route({
    method: 'PUT',
    path: '/{realm}/users/{id}/disable-credential-types',
    tags: ['Users'],
    summary: 'Disable all credentials for a user of a specific type',
  })
  .input(type({ realm: type('string'), id: type('string') }))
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
    type({
      realm: type('string'),
      id: type('string'),
      'client_id?': type('string'),
      'lifespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'redirect_uri?': type('string'),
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
  .input(type({ realm: type('string'), id: type('string') }))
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
    type({
      realm: type('string'),
      id: type('string'),
      provider: type('string'),
      'identityProvider?': type('string'),
      'userId?': type('string'),
      'userName?': type('string'),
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
  .input(type({ realm: type('string'), id: type('string'), provider: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdGroups = os
  .route({ method: 'GET', path: '/{realm}/users/{id}/groups', tags: ['Users'] })
  .input(
    type({
      realm: type('string'),
      id: type('string'),
      'briefRepresentation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'first?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'search?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdGroupsCount = os
  .route({ method: 'GET', path: '/{realm}/users/{id}/groups/count', tags: ['Users'] })
  .input(type({ realm: type('string'), id: type('string'), 'search?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmUsersIdGroupsGroupId = os
  .route({ method: 'PUT', path: '/{realm}/users/{id}/groups/{groupId}', tags: ['Users'] })
  .input(type({ realm: type('string'), id: type('string'), groupId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmUsersIdGroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/{realm}/users/{id}/groups/{groupId}',
    tags: ['Users'],
    successStatus: 204,
  })
  .input(type({ realm: type('string'), id: type('string'), groupId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmUsersIdImpersonation = os
  .route({
    method: 'POST',
    path: '/{realm}/users/{id}/impersonation',
    tags: ['Users'],
    summary: 'Impersonate the user',
    successStatus: 201,
  })
  .input(type({ realm: type('string'), id: type('string') }))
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
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdOfflineSessionsClientId = os
  .route({
    method: 'GET',
    path: '/{realm}/users/{id}/offline-sessions/{clientId}',
    tags: ['Users'],
    summary: 'Get offline sessions associated with the user and client',
  })
  .input(type({ realm: type('string'), id: type('string'), clientId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRealmUsersIdResetPassword = os
  .route({
    method: 'PUT',
    path: '/{realm}/users/{id}/reset-password',
    tags: ['Users'],
    summary: 'Set up a new password for the user.',
  })
  .input(
    type({
      realm: type('string'),
      id: type('string'),
      'createdDate?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'credentialData?': type('string'),
      'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'secretData?': type('string'),
      'temporary?': type('boolean'),
      'type?': type('string'),
      'userLabel?': type('string'),
      'value?': type('string'),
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
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdRoleMappingsClientsClient = os
  .route({
    method: 'GET',
    path: '/{realm}/users/{id}/role-mappings/clients/{client}',
    tags: ['Client Role Mappings'],
    summary: 'Get client-level role mappings for the user, and the app',
  })
  .input(type({ realm: type('string'), id: type('string'), client: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmUsersIdRoleMappingsClientsClient = os
  .route({
    method: 'POST',
    path: '/{realm}/users/{id}/role-mappings/clients/{client}',
    tags: ['Client Role Mappings'],
    summary: 'Add client-level roles to the user role mapping',
    successStatus: 201,
  })
  .input(type({ realm: type('string'), id: type('string'), client: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmUsersIdRoleMappingsClientsClient = os
  .route({
    method: 'DELETE',
    path: '/{realm}/users/{id}/role-mappings/clients/{client}',
    tags: ['Client Role Mappings'],
    summary: 'Delete client-level roles from user role mapping',
    successStatus: 204,
  })
  .input(type({ realm: type('string'), id: type('string'), client: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdRoleMappingsClientsClientAvailable = os
  .route({
    method: 'GET',
    path: '/{realm}/users/{id}/role-mappings/clients/{client}/available',
    tags: ['Client Role Mappings'],
    summary: 'Get available client-level roles that can be mapped to the user',
  })
  .input(type({ realm: type('string'), id: type('string'), client: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdRoleMappingsClientsClientComposite = os
  .route({
    method: 'GET',
    path: '/{realm}/users/{id}/role-mappings/clients/{client}/composite',
    tags: ['Client Role Mappings'],
    summary: 'Get effective client-level role mappings   This recurses any composite roles',
  })
  .input(type({ realm: type('string'), id: type('string'), client: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdRoleMappingsRealm = os
  .route({
    method: 'GET',
    path: '/{realm}/users/{id}/role-mappings/realm',
    tags: ['Role Mapper'],
    summary: 'Get realm-level role mappings',
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRealmUsersIdRoleMappingsRealm = os
  .route({
    method: 'POST',
    path: '/{realm}/users/{id}/role-mappings/realm',
    tags: ['Role Mapper'],
    summary: 'Add realm-level role mappings to the user',
    successStatus: 201,
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRealmUsersIdRoleMappingsRealm = os
  .route({
    method: 'DELETE',
    path: '/{realm}/users/{id}/role-mappings/realm',
    tags: ['Role Mapper'],
    summary: 'Delete realm-level role mappings',
    successStatus: 204,
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdRoleMappingsRealmAvailable = os
  .route({
    method: 'GET',
    path: '/{realm}/users/{id}/role-mappings/realm/available',
    tags: ['Role Mapper'],
    summary: 'Get realm-level roles that can be mapped',
  })
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRealmUsersIdRoleMappingsRealmComposite = os
  .route({
    method: 'GET',
    path: '/{realm}/users/{id}/role-mappings/realm/composite',
    tags: ['Role Mapper'],
    summary:
      'Get effective realm-level role mappings   This will recurse all composite roles to get the result.',
  })
  .input(type({ realm: type('string'), id: type('string') }))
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
    type({
      realm: type('string'),
      id: type('string'),
      'client_id?': type('string'),
      'redirect_uri?': type('string'),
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
  .input(type({ realm: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
