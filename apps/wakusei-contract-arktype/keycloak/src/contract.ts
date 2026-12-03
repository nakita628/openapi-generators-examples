import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
} from './components'

export const contract = {
  getAdminRealms: oc
    .route({
      method: 'GET',
      path: '/admin/realms',
      tags: ['Realms Admin'],
      summary:
        'Get accessible realms Returns a list of accessible realms. The list is filtered based on what realms the caller is allowed to view.',
    })
    .input(
      type({
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(RealmRepresentationSchema).array()),
  postAdminRealms: oc
    .route({
      method: 'POST',
      path: '/admin/realms',
      tags: ['Realms Admin'],
      summary: 'Import a realm. Imports a realm from a full representation of that realm.',
      description: 'Realm name must be unique.',
      successStatus: 201,
    })
    .input(type('File')),
  getAdminRealmsRealm: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}',
      tags: ['Realms Admin'],
      summary:
        'Get the top-level representation of the realm It will not include nested information like User and Client representations.',
    })
    .input(type({ realm: type('string') }))
    .output(RealmRepresentationSchema),
  putAdminRealmsRealm: oc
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
      type({
        realm: type('string'),
        'id?': type('string'),
        'displayName?': type('string'),
        'displayNameHtml?': type('string'),
        'notBefore?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'defaultSignatureAlgorithm?': type('string'),
        'revokeRefreshToken?': type('boolean'),
        'refreshTokenMaxReuse?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'accessTokenLifespan?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'accessTokenLifespanForImplicitFlow?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'ssoSessionIdleTimeout?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'ssoSessionMaxLifespan?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'ssoSessionIdleTimeoutRememberMe?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'ssoSessionMaxLifespanRememberMe?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'offlineSessionIdleTimeout?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'offlineSessionMaxLifespanEnabled?': type('boolean'),
        'offlineSessionMaxLifespan?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'clientSessionIdleTimeout?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'clientSessionMaxLifespan?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'clientOfflineSessionIdleTimeout?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'clientOfflineSessionMaxLifespan?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'accessCodeLifespan?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'accessCodeLifespanUserAction?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'accessCodeLifespanLogin?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'actionTokenGeneratedByAdminLifespan?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'actionTokenGeneratedByUserLifespan?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'oauth2DeviceCodeLifespan?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'oauth2DevicePollingInterval?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'enabled?': type('boolean'),
        'sslRequired?': type('string'),
        'passwordCredentialGrantAllowed?': type('boolean'),
        'registrationAllowed?': type('boolean'),
        'registrationEmailAsUsername?': type('boolean'),
        'rememberMe?': type('boolean'),
        'verifyEmail?': type('boolean'),
        'loginWithEmailAllowed?': type('boolean'),
        'duplicateEmailsAllowed?': type('boolean'),
        'resetPasswordAllowed?': type('boolean'),
        'editUsernameAllowed?': type('boolean'),
        'userCacheEnabled?': type('boolean'),
        'realmCacheEnabled?': type('boolean'),
        'bruteForceProtected?': type('boolean'),
        'permanentLockout?': type('boolean'),
        'maxTemporaryLockouts?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'bruteForceStrategy?': BruteForceStrategySchema,
        'maxFailureWaitSeconds?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'minimumQuickLoginWaitSeconds?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'waitIncrementSeconds?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'quickLoginCheckMilliSeconds?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxDeltaTimeSeconds?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'failureFactor?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxSecondaryAuthFailures?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'privateKey?': type('string'),
        'publicKey?': type('string'),
        'certificate?': type('string'),
        'codeSecret?': type('string'),
        'roles?': RolesRepresentationSchema,
        'groups?': type(GroupRepresentationSchema).array(),
        'defaultRoles?': type('string[]'),
        'defaultRole?': RoleRepresentationSchema,
        'adminPermissionsClient?': ClientRepresentationSchema,
        'defaultGroups?': type('string[]'),
        'requiredCredentials?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'passwordPolicy?': type('string'),
        'otpPolicyType?': type('string'),
        'otpPolicyAlgorithm?': type('string'),
        'otpPolicyInitialCounter?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'otpPolicyDigits?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'otpPolicyLookAheadWindow?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'otpPolicyPeriod?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'otpPolicyCodeReusable?': type('boolean'),
        'otpSupportedApplications?': type('string[]'),
        'localizationTexts?': type({ '[string]': type({ '[string]': 'string' }) }),
        'webAuthnPolicyRpEntityName?': type('string'),
        'webAuthnPolicySignatureAlgorithms?': type('string[]'),
        'webAuthnPolicyRpId?': type('string'),
        'webAuthnPolicyAttestationConveyancePreference?': type('string'),
        'webAuthnPolicyAuthenticatorAttachment?': type('string'),
        'webAuthnPolicyRequireResidentKey?': type('string'),
        'webAuthnPolicyResidentKey?': type('string'),
        'webAuthnPolicyUserVerificationRequirement?': type('string'),
        'webAuthnPolicyCreateTimeout?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'webAuthnPolicyAvoidSameAuthenticatorRegister?': type('boolean'),
        'webAuthnPolicyAcceptableAaguids?': type('string[]'),
        'webAuthnPolicyExtraOrigins?': type('string[]'),
        'webAuthnPolicyPasswordlessRpEntityName?': type('string'),
        'webAuthnPolicyPasswordlessSignatureAlgorithms?': type('string[]'),
        'webAuthnPolicyPasswordlessRpId?': type('string'),
        'webAuthnPolicyPasswordlessAttestationConveyancePreference?': type('string'),
        'webAuthnPolicyPasswordlessAuthenticatorAttachment?': type('string'),
        'webAuthnPolicyPasswordlessRequireResidentKey?': type('string'),
        'webAuthnPolicyPasswordlessResidentKey?': type('string'),
        'webAuthnPolicyPasswordlessUserVerificationRequirement?': type('string'),
        'webAuthnPolicyPasswordlessCreateTimeout?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister?': type('boolean'),
        'webAuthnPolicyPasswordlessAcceptableAaguids?': type('string[]'),
        'webAuthnPolicyPasswordlessExtraOrigins?': type('string[]'),
        'webAuthnPolicyPasswordlessPasskeysEnabled?': type('boolean'),
        'webAuthnPolicyPasswordlessMediation?': type('string'),
        'clientProfiles?': ClientProfilesRepresentationSchema,
        'clientPolicies?': ClientPoliciesRepresentationSchema,
        'users?': type(UserRepresentationSchema).array(),
        'federatedUsers?': type(UserRepresentationSchema).array(),
        'scopeMappings?': type(ScopeMappingRepresentationSchema).array(),
        'clientScopeMappings?': type({
          '[string]': type(ScopeMappingRepresentationSchema).array(),
        }),
        'clients?': type(ClientRepresentationSchema).array(),
        'clientScopes?': type(ClientScopeRepresentationSchema).array(),
        'defaultDefaultClientScopes?': type('string[]'),
        'defaultOptionalClientScopes?': type('string[]'),
        'browserSecurityHeaders?': type({ '[string]': 'string' }),
        'smtpServer?': type({ '[string]': 'string' }),
        'userFederationProviders?': type(UserFederationProviderRepresentationSchema).array(),
        'userFederationMappers?': type(UserFederationMapperRepresentationSchema).array(),
        'loginTheme?': type('string'),
        'accountTheme?': type('string'),
        'adminTheme?': type('string'),
        'emailTheme?': type('string'),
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
        'enabledEventTypes?': type('string[]'),
        'adminEventsEnabled?': type('boolean'),
        'adminEventsDetailsEnabled?': type('boolean'),
        'identityProviders?': type(IdentityProviderRepresentationSchema).array(),
        'identityProviderMappers?': type(IdentityProviderMapperRepresentationSchema).array(),
        'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
        'components?': MultivaluedHashMapStringComponentExportRepresentationSchema,
        'internationalizationEnabled?': type('boolean'),
        'supportedLocales?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'defaultLocale?': type('string'),
        'authenticationFlows?': type(AuthenticationFlowRepresentationSchema).array(),
        'authenticatorConfig?': type(AuthenticatorConfigRepresentationSchema).array(),
        'requiredActions?': type(RequiredActionProviderRepresentationSchema).array(),
        'browserFlow?': type('string'),
        'registrationFlow?': type('string'),
        'directGrantFlow?': type('string'),
        'resetCredentialsFlow?': type('string'),
        'clientAuthenticationFlow?': type('string'),
        'dockerAuthenticationFlow?': type('string'),
        'firstBrokerLoginFlow?': type('string'),
        'attributes?': type({ '[string]': 'string' }),
        'keycloakVersion?': type('string'),
        'userManagedAccessAllowed?': type('boolean'),
        'organizationsEnabled?': type('boolean'),
        'organizations?': type(OrganizationRepresentationSchema).array(),
        'verifiableCredentialsEnabled?': type('boolean'),
        'adminPermissionsEnabled?': type('boolean'),
        'social?': type('boolean'),
        'updateProfileOnInitialSocialLogin?': type('boolean'),
        'socialProviders?': type({ '[string]': 'string' }),
        'applicationScopeMappings?': type({
          '[string]': type(ScopeMappingRepresentationSchema).array(),
        }),
        'applications?': type(ApplicationRepresentationSchema).array(),
        'oauthClients?': type(OAuthClientRepresentationSchema).array(),
        'clientTemplates?': type(ClientTemplateRepresentationSchema).array(),
        'scimApiEnabled?': type('boolean'),
      }),
    ),
  deleteAdminRealmsRealm: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}',
      tags: ['Realms Admin'],
      summary: 'Delete the realm',
      successStatus: 204,
    })
    .input(type({ realm: type('string') })),
  getAdminRealmsRealmAdminEvents: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/admin-events',
      tags: ['Realms Admin'],
      summary:
        'Get admin events Returns all admin events, or filters events based on URL query parameters listed here',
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
        'direction?': type('string'),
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
    .output(type(AdminEventRepresentationSchema).array()),
  deleteAdminRealmsRealmAdminEvents: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/admin-events',
      tags: ['Realms Admin'],
      summary: 'Delete all admin events',
      successStatus: 204,
    })
    .input(type({ realm: type('string') })),
  deleteAdminRealmsRealmAttackDetectionBruteForceUsers: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/attack-detection/brute-force/users',
      tags: ['Attack Detection'],
      summary:
        'Clear any user login failures for all users This can release temporary disabled users',
      successStatus: 204,
    })
    .input(type({ realm: type('string') })),
  getAdminRealmsRealmAttackDetectionBruteForceUsersUserId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/attack-detection/brute-force/users/{userId}',
      tags: ['Attack Detection'],
      summary: 'Get status of a username in brute force detection',
    })
    .input(type({ realm: type('string'), userId: type('string') }))
    .output(type({ '[string]': 'unknown' })),
  deleteAdminRealmsRealmAttackDetectionBruteForceUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/attack-detection/brute-force/users/{userId}',
      tags: ['Attack Detection'],
      summary:
        'Clear any user login failures for the user This can release temporary disabled user',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), userId: type('string') })),
  getAdminRealmsRealmAuthenticationAuthenticatorProviders: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/authentication/authenticator-providers',
      tags: ['Authentication Management'],
      summary: 'Get authenticator providers Returns a stream of authenticator providers.',
    })
    .input(type({ realm: type('string') }))
    .output(type(type({ '[string]': 'unknown' })).array()),
  getAdminRealmsRealmAuthenticationClientAuthenticatorProviders: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/authentication/client-authenticator-providers',
      tags: ['Authentication Management'],
      summary:
        'Get client authenticator providers Returns a stream of client authenticator providers.',
    })
    .input(type({ realm: type('string') }))
    .output(type(type({ '[string]': 'unknown' })).array()),
  postAdminRealmsRealmAuthenticationConfig: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/authentication/config',
      tags: ['Authentication Management'],
      summary: 'Create new authenticator configuration',
      deprecated: true,
      successStatus: 201,
    })
    .input(
      type({
        realm: type('string'),
        'id?': type('string'),
        'alias?': type('string'),
        'config?': type({ '[string]': 'string' }),
      }),
    ),
  getAdminRealmsRealmAuthenticationConfigDescriptionProviderId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/authentication/config-description/{providerId}',
      tags: ['Authentication Management'],
      summary: "Get authenticator provider's configuration description",
    })
    .input(type({ realm: type('string'), providerId: type('string') }))
    .output(AuthenticatorConfigInfoRepresentationSchema),
  getAdminRealmsRealmAuthenticationConfigId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/authentication/config/{id}',
      tags: ['Authentication Management'],
      summary: 'Get authenticator configuration',
    })
    .input(type({ realm: type('string'), id: type('string') }))
    .output(AuthenticatorConfigRepresentationSchema),
  putAdminRealmsRealmAuthenticationConfigId: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/authentication/config/{id}',
      tags: ['Authentication Management'],
      summary: 'Update authenticator configuration',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        id: type('string'),
        'alias?': type('string'),
        'config?': type({ '[string]': 'string' }),
      }),
    ),
  deleteAdminRealmsRealmAuthenticationConfigId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/authentication/config/{id}',
      tags: ['Authentication Management'],
      summary: 'Delete authenticator configuration',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), id: type('string') })),
  postAdminRealmsRealmAuthenticationExecutions: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/authentication/executions',
      tags: ['Authentication Management'],
      summary: 'Add new authentication execution',
      successStatus: 201,
    })
    .input(
      type({
        realm: type('string'),
        'authenticatorConfig?': type('string'),
        'authenticator?': type('string'),
        'authenticatorFlow?': type('boolean'),
        'requirement?': type('string'),
        'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'autheticatorFlow?': type('boolean'),
        'id?': type('string'),
        'flowId?': type('string'),
        'parentFlow?': type('string'),
      }),
    ),
  getAdminRealmsRealmAuthenticationExecutionsExecutionId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/authentication/executions/{executionId}',
      tags: ['Authentication Management'],
      summary: 'Get Single Execution',
    })
    .input(type({ realm: type('string'), executionId: type('string') }))
    .output(AuthenticationExecutionRepresentationSchema),
  deleteAdminRealmsRealmAuthenticationExecutionsExecutionId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/authentication/executions/{executionId}',
      tags: ['Authentication Management'],
      summary: 'Delete execution',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), executionId: type('string') })),
  postAdminRealmsRealmAuthenticationExecutionsExecutionIdConfig: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/authentication/executions/{executionId}/config',
      tags: ['Authentication Management'],
      summary: 'Update execution with new configuration',
      successStatus: 201,
    })
    .input(
      type({
        realm: type('string'),
        executionId: type('string'),
        'id?': type('string'),
        'alias?': type('string'),
        'config?': type({ '[string]': 'string' }),
      }),
    ),
  getAdminRealmsRealmAuthenticationExecutionsExecutionIdConfigId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/authentication/executions/{executionId}/config/{id}',
      tags: ['Authentication Management'],
      summary: "Get execution's configuration",
      deprecated: true,
    })
    .input(type({ realm: type('string'), executionId: type('string'), id: type('string') }))
    .output(AuthenticatorConfigRepresentationSchema),
  postAdminRealmsRealmAuthenticationExecutionsExecutionIdLowerPriority: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/authentication/executions/{executionId}/lower-priority',
      tags: ['Authentication Management'],
      summary: "Lower execution's priority",
      successStatus: 204,
    })
    .input(type({ realm: type('string'), executionId: type('string') })),
  postAdminRealmsRealmAuthenticationExecutionsExecutionIdRaisePriority: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/authentication/executions/{executionId}/raise-priority',
      tags: ['Authentication Management'],
      summary: "Raise execution's priority",
      successStatus: 204,
    })
    .input(type({ realm: type('string'), executionId: type('string') })),
  getAdminRealmsRealmAuthenticationFlows: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/authentication/flows',
      tags: ['Authentication Management'],
      summary: 'Get authentication flows Returns a stream of authentication flows.',
    })
    .input(type({ realm: type('string') }))
    .output(type(AuthenticationFlowRepresentationSchema).array()),
  postAdminRealmsRealmAuthenticationFlows: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/authentication/flows',
      tags: ['Authentication Management'],
      summary: 'Create a new authentication flow',
      successStatus: 201,
    })
    .input(
      type({
        realm: type('string'),
        'id?': type('string'),
        'alias?': type('string'),
        'description?': type('string'),
        'providerId?': type('string'),
        'topLevel?': type('boolean'),
        'builtIn?': type('boolean'),
        'authenticationExecutions?': type(
          AuthenticationExecutionExportRepresentationSchema,
        ).array(),
      }),
    ),
  postAdminRealmsRealmAuthenticationFlowsFlowAliasCopy: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/authentication/flows/{flowAlias}/copy',
      tags: ['Authentication Management'],
      summary:
        "Copy existing authentication flow under a new name The new name is given as 'newName' attribute of the passed JSON object",
      successStatus: 201,
    })
    .input(type({ realm: type('string'), flowAlias: type('string') })),
  getAdminRealmsRealmAuthenticationFlowsFlowAliasExecutions: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/authentication/flows/{flowAlias}/executions',
      tags: ['Authentication Management'],
      summary: 'Get authentication executions for a flow',
    })
    .input(type({ realm: type('string'), flowAlias: type('string') }))
    .output(type(AuthenticationExecutionInfoRepresentationSchema).array()),
  putAdminRealmsRealmAuthenticationFlowsFlowAliasExecutions: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/authentication/flows/{flowAlias}/executions',
      tags: ['Authentication Management'],
      summary: 'Update authentication executions of a Flow',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        flowAlias: type('string'),
        'id?': type('string'),
        'requirement?': type('string'),
        'displayName?': type('string'),
        'alias?': type('string'),
        'description?': type('string'),
        'requirementChoices?': type('string[]'),
        'configurable?': type('boolean'),
        'authenticationFlow?': type('boolean'),
        'providerId?': type('string'),
        'authenticationConfig?': type('string'),
        'flowId?': type('string'),
        'level?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsExecution: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/authentication/flows/{flowAlias}/executions/execution',
      tags: ['Authentication Management'],
      summary: 'Add new authentication execution to a flow',
      successStatus: 201,
    })
    .input(type({ realm: type('string'), flowAlias: type('string') })),
  postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsFlow: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/authentication/flows/{flowAlias}/executions/flow',
      tags: ['Authentication Management'],
      summary: 'Add new flow with new execution to existing flow',
      successStatus: 201,
    })
    .input(type({ realm: type('string'), flowAlias: type('string') })),
  getAdminRealmsRealmAuthenticationFlowsId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/authentication/flows/{id}',
      tags: ['Authentication Management'],
      summary: 'Get authentication flow for id',
    })
    .input(type({ realm: type('string'), id: type('string') }))
    .output(AuthenticationFlowRepresentationSchema),
  putAdminRealmsRealmAuthenticationFlowsId: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/authentication/flows/{id}',
      tags: ['Authentication Management'],
      summary: 'Update an authentication flow',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        id: type('string'),
        'alias?': type('string'),
        'description?': type('string'),
        'providerId?': type('string'),
        'topLevel?': type('boolean'),
        'builtIn?': type('boolean'),
        'authenticationExecutions?': type(
          AuthenticationExecutionExportRepresentationSchema,
        ).array(),
      }),
    ),
  deleteAdminRealmsRealmAuthenticationFlowsId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/authentication/flows/{id}',
      tags: ['Authentication Management'],
      summary: 'Delete an authentication flow',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), id: type('string') })),
  getAdminRealmsRealmAuthenticationFormActionProviders: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/authentication/form-action-providers',
      tags: ['Authentication Management'],
      summary: 'Get form action providers Returns a stream of form action providers.',
    })
    .input(type({ realm: type('string') }))
    .output(type(type({ '[string]': 'unknown' })).array()),
  getAdminRealmsRealmAuthenticationFormProviders: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/authentication/form-providers',
      tags: ['Authentication Management'],
      summary: 'Get form providers Returns a stream of form providers.',
    })
    .input(type({ realm: type('string') }))
    .output(type(type({ '[string]': 'unknown' })).array()),
  getAdminRealmsRealmAuthenticationPerClientConfigDescription: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/authentication/per-client-config-description',
      tags: ['Authentication Management'],
      summary: 'Get configuration descriptions for all clients',
    })
    .input(type({ realm: type('string') }))
    .output(type({ '[string]': type(ConfigPropertyRepresentationSchema).array() })),
  postAdminRealmsRealmAuthenticationRegisterRequiredAction: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/authentication/register-required-action',
      tags: ['Authentication Management'],
      summary: 'Register a new required actions',
      successStatus: 204,
    })
    .input(type({ realm: type('string') })),
  getAdminRealmsRealmAuthenticationRequiredActions: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/authentication/required-actions',
      tags: ['Authentication Management'],
      summary: 'Get required actions Returns a stream of required actions.',
    })
    .input(type({ realm: type('string') }))
    .output(type(RequiredActionProviderRepresentationSchema).array()),
  getAdminRealmsRealmAuthenticationRequiredActionsAlias: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/authentication/required-actions/{alias}',
      tags: ['Authentication Management'],
      summary: 'Get required action for alias',
    })
    .input(type({ realm: type('string'), alias: type('string') }))
    .output(RequiredActionProviderRepresentationSchema),
  putAdminRealmsRealmAuthenticationRequiredActionsAlias: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/authentication/required-actions/{alias}',
      tags: ['Authentication Management'],
      summary: 'Update required action',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        alias: type('string'),
        'name?': type('string'),
        'providerId?': type('string'),
        'enabled?': type('boolean'),
        'defaultAction?': type('boolean'),
        'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'config?': type({ '[string]': 'string' }),
      }),
    ),
  deleteAdminRealmsRealmAuthenticationRequiredActionsAlias: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/authentication/required-actions/{alias}',
      tags: ['Authentication Management'],
      summary: 'Delete required action',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), alias: type('string') })),
  getAdminRealmsRealmAuthenticationRequiredActionsAliasConfig: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/authentication/required-actions/{alias}/config',
      tags: ['Authentication Management'],
      summary: 'Get RequiredAction configuration',
    })
    .input(type({ realm: type('string'), alias: type('string') }))
    .output(RequiredActionConfigRepresentationSchema),
  putAdminRealmsRealmAuthenticationRequiredActionsAliasConfig: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/authentication/required-actions/{alias}/config',
      tags: ['Authentication Management'],
      summary: 'Update RequiredAction configuration',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        alias: type('string'),
        'config?': type({ '[string]': 'string' }),
      }),
    ),
  deleteAdminRealmsRealmAuthenticationRequiredActionsAliasConfig: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/authentication/required-actions/{alias}/config',
      tags: ['Authentication Management'],
      summary: 'Delete RequiredAction configuration',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), alias: type('string') })),
  getAdminRealmsRealmAuthenticationRequiredActionsAliasConfigDescription: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/authentication/required-actions/{alias}/config-description',
      tags: ['Authentication Management'],
      summary: 'Get RequiredAction provider configuration description',
    })
    .input(type({ realm: type('string'), alias: type('string') }))
    .output(RequiredActionConfigInfoRepresentationSchema),
  postAdminRealmsRealmAuthenticationRequiredActionsAliasLowerPriority: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/authentication/required-actions/{alias}/lower-priority',
      tags: ['Authentication Management'],
      summary: "Lower required action's priority",
      successStatus: 204,
    })
    .input(type({ realm: type('string'), alias: type('string') })),
  postAdminRealmsRealmAuthenticationRequiredActionsAliasRaisePriority: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/authentication/required-actions/{alias}/raise-priority',
      tags: ['Authentication Management'],
      summary: "Raise required action's priority",
      successStatus: 204,
    })
    .input(type({ realm: type('string'), alias: type('string') })),
  getAdminRealmsRealmAuthenticationUnregisteredRequiredActions: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/authentication/unregistered-required-actions',
      tags: ['Authentication Management'],
      summary:
        'Get unregistered required actions Returns a stream of unregistered required actions.',
    })
    .input(type({ realm: type('string') }))
    .output(type(type({ '[string]': 'string' })).array()),
  postAdminRealmsRealmClientDescriptionConverter: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/client-description-converter',
      tags: ['Realms Admin'],
      summary: 'Base path for importing clients under this realm.',
    })
    .input(type({ realm: type('string') }))
    .output(ClientRepresentationSchema),
  getAdminRealmsRealmClientPoliciesPolicies: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-policies/policies',
      tags: ['Realms Admin'],
    })
    .input(
      type({
        realm: type('string'),
        'include-global-policies?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(ClientPoliciesRepresentationSchema),
  putAdminRealmsRealmClientPoliciesPolicies: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/client-policies/policies',
      tags: ['Realms Admin'],
    })
    .input(
      type({
        realm: type('string'),
        'policies?': type(ClientPolicyRepresentationSchema).array(),
        'globalPolicies?': type(ClientPolicyRepresentationSchema).array(),
      }),
    ),
  getAdminRealmsRealmClientPoliciesProfiles: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-policies/profiles',
      tags: ['Realms Admin'],
    })
    .input(
      type({
        realm: type('string'),
        'include-global-profiles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(ClientProfilesRepresentationSchema),
  putAdminRealmsRealmClientPoliciesProfiles: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/client-policies/profiles',
      tags: ['Realms Admin'],
    })
    .input(
      type({
        realm: type('string'),
        'profiles?': type(ClientProfileRepresentationSchema).array(),
        'globalProfiles?': type(ClientProfileRepresentationSchema).array(),
      }),
    ),
  getAdminRealmsRealmClientRegistrationPolicyProviders: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-registration-policy/providers',
      tags: ['Client Registration Policy'],
      summary: 'Base path for retrieve providers with the configProperties properly filled',
    })
    .input(type({ realm: type('string') }))
    .output(type(ComponentTypeRepresentationSchema).array()),
  getAdminRealmsRealmClientScopes: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-scopes',
      tags: ['Client Scopes'],
      summary:
        'Get client scopes belonging to the realm Returns a list of client scopes belonging to the realm',
    })
    .input(type({ realm: type('string') }))
    .output(type(ClientScopeRepresentationSchema).array()),
  postAdminRealmsRealmClientScopes: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/client-scopes',
      tags: ['Client Scopes'],
      summary: 'Create a new client scope Client Scope’s name must be unique!',
      successStatus: 201,
    })
    .input(
      type({
        realm: type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'protocol?': type('string'),
        'attributes?': type({ '[string]': 'string' }),
        'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
      }),
    ),
  getAdminRealmsRealmClientScopesClientScopeId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-scopes/{client-scope-id}',
      tags: ['Client Scopes'],
      summary: 'Get representation of the client scope',
    })
    .input(type({ realm: type('string'), 'client-scope-id': type('string') }))
    .output(ClientScopeRepresentationSchema),
  putAdminRealmsRealmClientScopesClientScopeId: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/client-scopes/{client-scope-id}',
      tags: ['Client Scopes'],
      summary: 'Update the client scope',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        'client-scope-id': type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'protocol?': type('string'),
        'attributes?': type({ '[string]': 'string' }),
        'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
      }),
    ),
  deleteAdminRealmsRealmClientScopesClientScopeId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/client-scopes/{client-scope-id}',
      tags: ['Client Scopes'],
      summary: 'Delete the client scope',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'client-scope-id': type('string') })),
  postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersAddModels: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/protocol-mappers/add-models',
      tags: ['Protocol Mappers'],
      summary: 'Create multiple mappers',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'client-scope-id': type('string') })),
  getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModels: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/protocol-mappers/models',
      tags: ['Protocol Mappers'],
      summary: 'Get mappers',
    })
    .input(type({ realm: type('string'), 'client-scope-id': type('string') }))
    .output(type(ProtocolMapperRepresentationSchema).array()),
  postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModels: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/protocol-mappers/models',
      tags: ['Protocol Mappers'],
      summary: 'Create a mapper',
      successStatus: 201,
    })
    .input(
      type({
        realm: type('string'),
        'client-scope-id': type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'protocol?': type('string'),
        'protocolMapper?': type('string'),
        'consentRequired?': type('boolean'),
        'consentText?': type('string'),
        'config?': type({ '[string]': 'string' }),
      }),
    ),
  getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/protocol-mappers/models/{id}',
      tags: ['Protocol Mappers'],
      summary: 'Get mapper by id',
    })
    .input(type({ realm: type('string'), 'client-scope-id': type('string'), id: type('string') }))
    .output(ProtocolMapperRepresentationSchema),
  putAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsId: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/protocol-mappers/models/{id}',
      tags: ['Protocol Mappers'],
      summary: 'Update the mapper',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        'client-scope-id': type('string'),
        id: type('string'),
        'name?': type('string'),
        'protocol?': type('string'),
        'protocolMapper?': type('string'),
        'consentRequired?': type('boolean'),
        'consentText?': type('string'),
        'config?': type({ '[string]': 'string' }),
      }),
    ),
  deleteAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/protocol-mappers/models/{id}',
      tags: ['Protocol Mappers'],
      summary: 'Delete the mapper',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'client-scope-id': type('string'), id: type('string') })),
  getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersProtocolProtocol: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/protocol-mappers/protocol/{protocol}',
      tags: ['Protocol Mappers'],
      summary: 'Get mappers by name for a specific protocol',
    })
    .input(
      type({ realm: type('string'), 'client-scope-id': type('string'), protocol: type('string') }),
    )
    .output(type(ProtocolMapperRepresentationSchema).array()),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappings: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/scope-mappings',
      tags: ['Scope Mappings'],
      summary: 'Get all scope mappings for the client',
      deprecated: true,
    })
    .input(type({ realm: type('string'), 'client-scope-id': type('string') }))
    .output(MappingsRepresentationSchema),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClient: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/scope-mappings/clients/{client}',
      tags: ['Scope Mappings'],
      summary: "Get the roles associated with a client's scope Returns roles for the client.",
    })
    .input(
      type({ realm: type('string'), 'client-scope-id': type('string'), client: type('string') }),
    )
    .output(type(RoleRepresentationSchema).array()),
  postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClient: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/scope-mappings/clients/{client}',
      tags: ['Scope Mappings'],
      summary: "Add client-level roles to the client's scope",
      successStatus: 204,
    })
    .input(
      type({ realm: type('string'), 'client-scope-id': type('string'), client: type('string') }),
    ),
  deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClient: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/scope-mappings/clients/{client}',
      tags: ['Scope Mappings'],
      summary: "Remove client-level roles from the client's scope.",
      successStatus: 204,
    })
    .input(
      type({ realm: type('string'), 'client-scope-id': type('string'), client: type('string') }),
    ),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientAvailable: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/scope-mappings/clients/{client}/available',
      tags: ['Scope Mappings'],
      summary:
        "The available client-level roles Returns the roles for the client that can be associated with the client's scope",
    })
    .input(
      type({ realm: type('string'), 'client-scope-id': type('string'), client: type('string') }),
    )
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientComposite: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/scope-mappings/clients/{client}/composite',
      tags: ['Scope Mappings'],
      summary:
        "Get effective client roles Returns the roles for the client that are associated with the client's scope.",
    })
    .input(
      type({
        realm: type('string'),
        'client-scope-id': type('string'),
        client: type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealm: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/scope-mappings/realm',
      tags: ['Scope Mappings'],
      summary: "Get realm-level roles associated with the client's scope",
    })
    .input(type({ realm: type('string'), 'client-scope-id': type('string') }))
    .output(type(RoleRepresentationSchema).array()),
  postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealm: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/scope-mappings/realm',
      tags: ['Scope Mappings'],
      summary: "Add a set of realm-level roles to the client's scope",
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'client-scope-id': type('string') })),
  deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealm: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/scope-mappings/realm',
      tags: ['Scope Mappings'],
      summary: "Remove a set of realm-level roles from the client's scope",
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'client-scope-id': type('string') })),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmAvailable: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-scopes/{client-scope-id}/scope-mappings/realm/available',
      tags: ['Scope Mappings'],
      summary: "Get realm-level roles that are available to attach to this client's scope",
    })
    .input(type({ realm: type('string'), 'client-scope-id': type('string') }))
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmComposite: oc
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
      type({
        realm: type('string'),
        'client-scope-id': type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmClientSessionStats: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-session-stats',
      tags: ['Realms Admin'],
      summary: 'Get client session stats Returns a JSON map.',
      description:
        'The key is the client id, the value is the number of sessions that currently are active with that client. Only clients that actually have a session associated with them will be in this map.',
    })
    .input(type({ realm: type('string') }))
    .output(type(type({ '[string]': 'string' })).array()),
  getAdminRealmsRealmClientTemplates: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-templates',
      tags: ['Client Scopes'],
      summary:
        'Get client scopes belonging to the realm Returns a list of client scopes belonging to the realm',
    })
    .input(type({ realm: type('string') }))
    .output(type(ClientScopeRepresentationSchema).array()),
  postAdminRealmsRealmClientTemplates: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/client-templates',
      tags: ['Client Scopes'],
      summary: 'Create a new client scope Client Scope’s name must be unique!',
      successStatus: 201,
    })
    .input(
      type({
        realm: type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'protocol?': type('string'),
        'attributes?': type({ '[string]': 'string' }),
        'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
      }),
    ),
  getAdminRealmsRealmClientTemplatesClientScopeId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-templates/{client-scope-id}',
      tags: ['Client Scopes'],
      summary: 'Get representation of the client scope',
    })
    .input(type({ realm: type('string'), 'client-scope-id': type('string') }))
    .output(ClientScopeRepresentationSchema),
  putAdminRealmsRealmClientTemplatesClientScopeId: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/client-templates/{client-scope-id}',
      tags: ['Client Scopes'],
      summary: 'Update the client scope',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        'client-scope-id': type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'protocol?': type('string'),
        'attributes?': type({ '[string]': 'string' }),
        'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
      }),
    ),
  deleteAdminRealmsRealmClientTemplatesClientScopeId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/client-templates/{client-scope-id}',
      tags: ['Client Scopes'],
      summary: 'Delete the client scope',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'client-scope-id': type('string') })),
  postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersAddModels: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/client-templates/{client-scope-id}/protocol-mappers/add-models',
      tags: ['Protocol Mappers'],
      summary: 'Create multiple mappers',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'client-scope-id': type('string') })),
  getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModels: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-templates/{client-scope-id}/protocol-mappers/models',
      tags: ['Protocol Mappers'],
      summary: 'Get mappers',
    })
    .input(type({ realm: type('string'), 'client-scope-id': type('string') }))
    .output(type(ProtocolMapperRepresentationSchema).array()),
  postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModels: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/client-templates/{client-scope-id}/protocol-mappers/models',
      tags: ['Protocol Mappers'],
      summary: 'Create a mapper',
      successStatus: 201,
    })
    .input(
      type({
        realm: type('string'),
        'client-scope-id': type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'protocol?': type('string'),
        'protocolMapper?': type('string'),
        'consentRequired?': type('boolean'),
        'consentText?': type('string'),
        'config?': type({ '[string]': 'string' }),
      }),
    ),
  getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-templates/{client-scope-id}/protocol-mappers/models/{id}',
      tags: ['Protocol Mappers'],
      summary: 'Get mapper by id',
    })
    .input(type({ realm: type('string'), 'client-scope-id': type('string'), id: type('string') }))
    .output(ProtocolMapperRepresentationSchema),
  putAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsId: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/client-templates/{client-scope-id}/protocol-mappers/models/{id}',
      tags: ['Protocol Mappers'],
      summary: 'Update the mapper',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        'client-scope-id': type('string'),
        id: type('string'),
        'name?': type('string'),
        'protocol?': type('string'),
        'protocolMapper?': type('string'),
        'consentRequired?': type('boolean'),
        'consentText?': type('string'),
        'config?': type({ '[string]': 'string' }),
      }),
    ),
  deleteAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/client-templates/{client-scope-id}/protocol-mappers/models/{id}',
      tags: ['Protocol Mappers'],
      summary: 'Delete the mapper',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'client-scope-id': type('string'), id: type('string') })),
  getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersProtocolProtocol: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-templates/{client-scope-id}/protocol-mappers/protocol/{protocol}',
      tags: ['Protocol Mappers'],
      summary: 'Get mappers by name for a specific protocol',
    })
    .input(
      type({ realm: type('string'), 'client-scope-id': type('string'), protocol: type('string') }),
    )
    .output(type(ProtocolMapperRepresentationSchema).array()),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappings: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-templates/{client-scope-id}/scope-mappings',
      tags: ['Scope Mappings'],
      summary: 'Get all scope mappings for the client',
      deprecated: true,
    })
    .input(type({ realm: type('string'), 'client-scope-id': type('string') }))
    .output(MappingsRepresentationSchema),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClient: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-templates/{client-scope-id}/scope-mappings/clients/{client}',
      tags: ['Scope Mappings'],
      summary: "Get the roles associated with a client's scope Returns roles for the client.",
    })
    .input(
      type({ realm: type('string'), 'client-scope-id': type('string'), client: type('string') }),
    )
    .output(type(RoleRepresentationSchema).array()),
  postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClient: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/client-templates/{client-scope-id}/scope-mappings/clients/{client}',
      tags: ['Scope Mappings'],
      summary: "Add client-level roles to the client's scope",
      successStatus: 204,
    })
    .input(
      type({ realm: type('string'), 'client-scope-id': type('string'), client: type('string') }),
    ),
  deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClient: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/client-templates/{client-scope-id}/scope-mappings/clients/{client}',
      tags: ['Scope Mappings'],
      summary: "Remove client-level roles from the client's scope.",
      successStatus: 204,
    })
    .input(
      type({ realm: type('string'), 'client-scope-id': type('string'), client: type('string') }),
    ),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientAvailable: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-templates/{client-scope-id}/scope-mappings/clients/{client}/available',
      tags: ['Scope Mappings'],
      summary:
        "The available client-level roles Returns the roles for the client that can be associated with the client's scope",
    })
    .input(
      type({ realm: type('string'), 'client-scope-id': type('string'), client: type('string') }),
    )
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientComposite: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-templates/{client-scope-id}/scope-mappings/clients/{client}/composite',
      tags: ['Scope Mappings'],
      summary:
        "Get effective client roles Returns the roles for the client that are associated with the client's scope.",
    })
    .input(
      type({
        realm: type('string'),
        'client-scope-id': type('string'),
        client: type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealm: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-templates/{client-scope-id}/scope-mappings/realm',
      tags: ['Scope Mappings'],
      summary: "Get realm-level roles associated with the client's scope",
    })
    .input(type({ realm: type('string'), 'client-scope-id': type('string') }))
    .output(type(RoleRepresentationSchema).array()),
  postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealm: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/client-templates/{client-scope-id}/scope-mappings/realm',
      tags: ['Scope Mappings'],
      summary: "Add a set of realm-level roles to the client's scope",
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'client-scope-id': type('string') })),
  deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealm: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/client-templates/{client-scope-id}/scope-mappings/realm',
      tags: ['Scope Mappings'],
      summary: "Remove a set of realm-level roles from the client's scope",
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'client-scope-id': type('string') })),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmAvailable: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-templates/{client-scope-id}/scope-mappings/realm/available',
      tags: ['Scope Mappings'],
      summary: "Get realm-level roles that are available to attach to this client's scope",
    })
    .input(type({ realm: type('string'), 'client-scope-id': type('string') }))
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmComposite: oc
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
      type({
        realm: type('string'),
        'client-scope-id': type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmClientTypes: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/client-types',
      tags: ['Realms Admin'],
      summary: 'List all client types available in the current realm',
      description:
        'This endpoint returns a list of both global and realm level client types and the attributes they set',
    })
    .input(type({ realm: type('string') }))
    .output(ClientTypesRepresentationSchema),
  putAdminRealmsRealmClientTypes: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/client-types',
      tags: ['Realms Admin'],
      summary: 'Update a client type',
      description: 'This endpoint allows you to update a realm level client type',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        'client-types?': type(ClientTypeRepresentationSchema).array(),
        'global-client-types?': type(ClientTypeRepresentationSchema).array(),
      }),
    ),
  getAdminRealmsRealmClients: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients',
      tags: ['Clients'],
      summary: 'Get clients belonging to the realm.',
      description:
        'If a client can’t be retrieved from the storage due to a problem with the underlying storage, it is silently removed from the returned list. This ensures that concurrent modifications to the list don’t prevent callers from retrieving this list.',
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
        'q?': type('string'),
        'search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'viewableOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(ClientRepresentationSchema).array()),
  postAdminRealmsRealmClients: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/clients',
      tags: ['Clients'],
      summary: 'Create a new client Client’s client_id must be unique!',
      successStatus: 201,
    })
    .input(
      type({
        realm: type('string'),
        'id?': type('string'),
        'clientId?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'type?': type('string'),
        'rootUrl?': type('string'),
        'adminUrl?': type('string'),
        'baseUrl?': type('string'),
        'surrogateAuthRequired?': type('boolean'),
        'enabled?': type('boolean'),
        'alwaysDisplayInConsole?': type('boolean'),
        'clientAuthenticatorType?': type('string'),
        'secret?': type('string'),
        'registrationAccessToken?': type('string'),
        'defaultRoles?': type('string[]'),
        'redirectUris?': type('string[]'),
        'webOrigins?': type('string[]'),
        'notBefore?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'bearerOnly?': type('boolean'),
        'consentRequired?': type('boolean'),
        'standardFlowEnabled?': type('boolean'),
        'implicitFlowEnabled?': type('boolean'),
        'directAccessGrantsEnabled?': type('boolean'),
        'serviceAccountsEnabled?': type('boolean'),
        'authorizationServicesEnabled?': type('boolean'),
        'directGrantsOnly?': type('boolean'),
        'publicClient?': type('boolean'),
        'frontchannelLogout?': type('boolean'),
        'protocol?': type('string'),
        'attributes?': type({ '[string]': 'string' }),
        'authenticationFlowBindingOverrides?': type({ '[string]': 'string' }),
        'fullScopeAllowed?': type('boolean'),
        'nodeReRegistrationTimeout?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'registeredNodes?': type({
          '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
        'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
        'clientTemplate?': type('string'),
        'useTemplateConfig?': type('boolean'),
        'useTemplateScope?': type('boolean'),
        'useTemplateMappers?': type('boolean'),
        'defaultClientScopes?': type('string[]'),
        'optionalClientScopes?': type('string[]'),
        'authorizationSettings?': ResourceServerRepresentationSchema,
        'access?': type({ '[string]': 'boolean' }),
        'origin?': type('string'),
      }),
    ),
  getAdminRealmsRealmClientsInitialAccess: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients-initial-access',
      tags: ['Client Initial Access'],
    })
    .input(type({ realm: type('string') }))
    .output(type(ClientInitialAccessPresentationSchema).array()),
  postAdminRealmsRealmClientsInitialAccess: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/clients-initial-access',
      tags: ['Client Initial Access'],
      summary: 'Create a new initial access token.',
      successStatus: 201,
    })
    .input(
      type({
        realm: type('string'),
        'expiration?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'webOrigins?': type('string[]'),
      }),
    )
    .output(ClientInitialAccessCreatePresentationSchema),
  deleteAdminRealmsRealmClientsInitialAccessId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/clients-initial-access/{id}',
      tags: ['Client Initial Access'],
      successStatus: 204,
    })
    .input(type({ realm: type('string'), id: type('string') })),
  getAdminRealmsRealmClientsClientUuid: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}',
      tags: ['Clients'],
      summary: 'Get representation of the client',
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') }))
    .output(ClientRepresentationSchema),
  putAdminRealmsRealmClientsClientUuid: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/clients/{client-uuid}',
      tags: ['Clients'],
      summary: 'Update the client',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'id?': type('string'),
        'clientId?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'type?': type('string'),
        'rootUrl?': type('string'),
        'adminUrl?': type('string'),
        'baseUrl?': type('string'),
        'surrogateAuthRequired?': type('boolean'),
        'enabled?': type('boolean'),
        'alwaysDisplayInConsole?': type('boolean'),
        'clientAuthenticatorType?': type('string'),
        'secret?': type('string'),
        'registrationAccessToken?': type('string'),
        'defaultRoles?': type('string[]'),
        'redirectUris?': type('string[]'),
        'webOrigins?': type('string[]'),
        'notBefore?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'bearerOnly?': type('boolean'),
        'consentRequired?': type('boolean'),
        'standardFlowEnabled?': type('boolean'),
        'implicitFlowEnabled?': type('boolean'),
        'directAccessGrantsEnabled?': type('boolean'),
        'serviceAccountsEnabled?': type('boolean'),
        'authorizationServicesEnabled?': type('boolean'),
        'directGrantsOnly?': type('boolean'),
        'publicClient?': type('boolean'),
        'frontchannelLogout?': type('boolean'),
        'protocol?': type('string'),
        'attributes?': type({ '[string]': 'string' }),
        'authenticationFlowBindingOverrides?': type({ '[string]': 'string' }),
        'fullScopeAllowed?': type('boolean'),
        'nodeReRegistrationTimeout?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ),
        'registeredNodes?': type({
          '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
        'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
        'clientTemplate?': type('string'),
        'useTemplateConfig?': type('boolean'),
        'useTemplateScope?': type('boolean'),
        'useTemplateMappers?': type('boolean'),
        'defaultClientScopes?': type('string[]'),
        'optionalClientScopes?': type('string[]'),
        'authorizationSettings?': ResourceServerRepresentationSchema,
        'access?': type({ '[string]': 'boolean' }),
        'origin?': type('string'),
      }),
    ),
  deleteAdminRealmsRealmClientsClientUuid: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/clients/{client-uuid}',
      tags: ['Clients'],
      summary: 'Delete the client',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') })),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServer: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server',
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') }))
    .output(ResourceServerRepresentationSchema),
  putAdminRealmsRealmClientsClientUuidAuthzResourceServer: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'id?': type('string'),
        'clientId?': type('string'),
        'name?': type('string'),
        'allowRemoteResourceManagement?': type('boolean'),
        'policyEnforcementMode?': PolicyEnforcementModeSchema,
        'resources?': type(ResourceRepresentationSchema).array(),
        'policies?': type(PolicyRepresentationSchema).array(),
        'scopes?': type(ScopeRepresentationSchema).array(),
        'decisionStrategy?': DecisionStrategySchema,
        'authorizationSchema?': AuthorizationSchemaSchema,
      }),
    ),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerImport: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/import',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'id?': type('string'),
        'clientId?': type('string'),
        'name?': type('string'),
        'allowRemoteResourceManagement?': type('boolean'),
        'policyEnforcementMode?': PolicyEnforcementModeSchema,
        'resources?': type(ResourceRepresentationSchema).array(),
        'policies?': type(PolicyRepresentationSchema).array(),
        'scopes?': type(ScopeRepresentationSchema).array(),
        'decisionStrategy?': DecisionStrategySchema,
        'authorizationSchema?': AuthorizationSchemaSchema,
      }),
    ),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermission: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/permission',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'fields?': type('string'),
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
        'name?': type('string'),
        'owner?': type('string'),
        'permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'policyId?': type('string'),
        'resource?': type('string'),
        'resourceType?': type('string'),
        'scope?': type('string'),
        'type?': type('string'),
      }),
    )
    .output(type(AbstractPolicyRepresentationSchema).array()),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermission: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/permission',
      successStatus: 201,
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') })),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionEvaluate: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/permission/evaluate',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'context?': type({ '[string]': type({ '[string]': 'string' }) }),
        'resources?': type(ResourceRepresentationSchema).array(),
        'resourceType?': type('string'),
        'clientId?': type('string'),
        'userId?': type('string'),
        'roleIds?': type('string[]'),
        'entitlements?': type('boolean'),
      }),
    )
    .output(PolicyEvaluationResponseSchema),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionProviders: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/permission/providers',
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') }))
    .output(type(PolicyProviderRepresentationSchema).array()),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionSearch: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/permission/search',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'fields?': type('string'),
        'name?': type('string'),
      }),
    )
    .output(AbstractPolicyRepresentationSchema),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicy: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/policy',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'fields?': type('string'),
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
        'name?': type('string'),
        'owner?': type('string'),
        'permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'policyId?': type('string'),
        'resource?': type('string'),
        'resourceType?': type('string'),
        'scope?': type('string'),
        'type?': type('string'),
      }),
    )
    .output(type(AbstractPolicyRepresentationSchema).array()),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicy: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/policy',
      successStatus: 201,
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') })),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyEvaluate: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/policy/evaluate',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'context?': type({ '[string]': type({ '[string]': 'string' }) }),
        'resources?': type(ResourceRepresentationSchema).array(),
        'resourceType?': type('string'),
        'clientId?': type('string'),
        'userId?': type('string'),
        'roleIds?': type('string[]'),
        'entitlements?': type('boolean'),
      }),
    )
    .output(PolicyEvaluationResponseSchema),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyProviders: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/policy/providers',
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') }))
    .output(type(PolicyProviderRepresentationSchema).array()),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicySearch: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/policy/search',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'fields?': type('string'),
        'name?': type('string'),
      }),
    )
    .output(AbstractPolicyRepresentationSchema),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResource: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/resource',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        '_id?': type('string'),
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': type('string'),
        'owner?': type('string'),
        'scope?': type('string'),
        'type?': type('string'),
        'uri?': type('string'),
      }),
    )
    .output(type(ResourceRepresentationSchema).array()),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerResource: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/resource',
      successStatus: 201,
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        '_id?': type('string'),
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': type('string'),
        'owner?': type('string'),
        'scope?': type('string'),
        'type?': type('string'),
        'uri?': type('string'),
        'uris?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'scopes?': type(ScopeRepresentationSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'icon_uri?': type('string'),
        'ownerManagedAccess?': type('boolean'),
        'displayName?': type('string'),
        'attributes?': type({ '[string]': 'string[]' }),
        'scopesUma?': type(ScopeRepresentationSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(ResourceRepresentationSchema),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceSearch: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/resource/search',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        '_id?': type('string'),
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': type('string'),
        'owner?': type('string'),
        'scope?': type('string'),
        'type?': type('string'),
        'uri?': type('string'),
      }),
    )
    .output(ResourceRepresentationSchema),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/resource/{resource-id}',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'resource-id': type('string'),
        '_id?': type('string'),
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': type('string'),
        'owner?': type('string'),
        'scope?': type('string'),
        'type?': type('string'),
        'uri?': type('string'),
      }),
    )
    .output(ResourceRepresentationSchema),
  putAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceId: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/resource/{resource-id}',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'resource-id': type('string'),
        '_id?': type('string'),
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': type('string'),
        'owner?': type('string'),
        'scope?': type('string'),
        'type?': type('string'),
        'uri?': type('string'),
        'uris?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'scopes?': type(ScopeRepresentationSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'icon_uri?': type('string'),
        'ownerManagedAccess?': type('boolean'),
        'displayName?': type('string'),
        'attributes?': type({ '[string]': 'string[]' }),
        'scopesUma?': type(ScopeRepresentationSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    ),
  deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/resource/{resource-id}',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'resource-id': type('string'),
        '_id?': type('string'),
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': type('string'),
        'owner?': type('string'),
        'scope?': type('string'),
        'type?': type('string'),
        'uri?': type('string'),
      }),
    ),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdAttributes: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/resource/{resource-id}/attributes',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'resource-id': type('string'),
        '_id?': type('string'),
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': type('string'),
        'owner?': type('string'),
        'scope?': type('string'),
        'type?': type('string'),
        'uri?': type('string'),
      }),
    ),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdPermissions: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/resource/{resource-id}/permissions',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'resource-id': type('string'),
        '_id?': type('string'),
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': type('string'),
        'owner?': type('string'),
        'scope?': type('string'),
        'type?': type('string'),
        'uri?': type('string'),
      }),
    )
    .output(type(PolicyRepresentationSchema).array()),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdScopes: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/resource/{resource-id}/scopes',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'resource-id': type('string'),
        '_id?': type('string'),
        'deep?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exactName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'matchingUri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': type('string'),
        'owner?': type('string'),
        'scope?': type('string'),
        'type?': type('string'),
        'uri?': type('string'),
      }),
    )
    .output(type(ScopeRepresentationSchema).array()),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScope: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/scope',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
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
        'name?': type('string'),
        'scopeId?': type('string'),
      }),
    )
    .output(type(ScopeRepresentationSchema).array()),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerScope: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/scope',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'iconUri?': type('string'),
        'policies?': type(PolicyRepresentationSchema).array(),
        'resources?': type(ResourceRepresentationSchema).array(),
        'displayName?': type('string'),
      }),
    ),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeSearch: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/scope/search',
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string'), 'name?': type('string') }))
    .output(type(ScopeRepresentationSchema).array()),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/scope/{scope-id}',
    })
    .input(
      type({ realm: type('string'), 'client-uuid': type('string'), 'scope-id': type('string') }),
    )
    .output(ScopeRepresentationSchema),
  putAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeId: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/scope/{scope-id}',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'scope-id': type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'iconUri?': type('string'),
        'policies?': type(PolicyRepresentationSchema).array(),
        'resources?': type(ResourceRepresentationSchema).array(),
        'displayName?': type('string'),
      }),
    ),
  deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/scope/{scope-id}',
    })
    .input(
      type({ realm: type('string'), 'client-uuid': type('string'), 'scope-id': type('string') }),
    ),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdPermissions: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/scope/{scope-id}/permissions',
    })
    .input(
      type({ realm: type('string'), 'client-uuid': type('string'), 'scope-id': type('string') }),
    )
    .output(type(PolicyRepresentationSchema).array()),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdResources: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/scope/{scope-id}/resources',
    })
    .input(
      type({ realm: type('string'), 'client-uuid': type('string'), 'scope-id': type('string') }),
    )
    .output(type(ResourceRepresentationSchema).array()),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerSettings: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/authz/resource-server/settings',
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') }))
    .output(ResourceServerRepresentationSchema),
  getAdminRealmsRealmClientsClientUuidCertificatesAttr: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/certificates/{attr}',
      tags: ['Client Attribute Certificate'],
      summary: 'Get key info',
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string'), attr: type('string') }))
    .output(CertificateRepresentationSchema),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrDownload: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/clients/{client-uuid}/certificates/{attr}/download',
      tags: ['Client Attribute Certificate'],
      summary: 'Get a keystore file for the client, containing the public certificate',
      deprecated: true,
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        attr: type('string'),
        'realmCertificate?': type('boolean'),
        'storePassword?': type('string'),
        'keyPassword?': type('string'),
        'keyAlias?': type('string'),
        'realmAlias?': type('string'),
        'format?': type('string'),
        'keySize?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'validity?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerate: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/clients/{client-uuid}/certificates/{attr}/generate',
      tags: ['Client Attribute Certificate'],
      summary: 'Generate a new certificate with new key pair',
      deprecated: true,
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string'), attr: type('string') }))
    .output(CertificateRepresentationSchema),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerateAndDownload: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/clients/{client-uuid}/certificates/{attr}/generate-and-download',
      tags: ['Client Attribute Certificate'],
      summary:
        'Generate a new keypair and certificate, and get the private key file\n\nGenerates a keypair and certificate and serves the private key in a specified keystore format.\nOnly generated public certificate is saved in Keycloak DB - the private key is not.',
      deprecated: true,
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        attr: type('string'),
        'realmCertificate?': type('boolean'),
        'storePassword?': type('string'),
        'keyPassword?': type('string'),
        'keyAlias?': type('string'),
        'realmAlias?': type('string'),
        'format?': type('string'),
        'keySize?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'validity?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrUpload: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/clients/{client-uuid}/certificates/{attr}/upload',
      tags: ['Client Attribute Certificate'],
      summary: 'Upload only certificate, not private key',
      deprecated: true,
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string'), attr: type('string') }))
    .output(CertificateRepresentationSchema),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrUploadCertificate: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/clients/{client-uuid}/certificates/{attr}/upload-certificate',
      tags: ['Client Attribute Certificate'],
      summary: 'Upload only certificate, not private key',
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string'), attr: type('string') }))
    .output(CertificateRepresentationSchema),
  getAdminRealmsRealmClientsClientUuidClientSecret: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/client-secret',
      tags: ['Clients'],
      summary: 'Get the client secret',
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') }))
    .output(CredentialRepresentationSchema),
  postAdminRealmsRealmClientsClientUuidClientSecret: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/clients/{client-uuid}/client-secret',
      tags: ['Clients'],
      summary: 'Generate a new secret for the client',
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') }))
    .output(CredentialRepresentationSchema),
  getAdminRealmsRealmClientsClientUuidClientSecretRotated: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/client-secret/rotated',
      tags: ['Clients'],
      summary: 'Get the rotated client secret',
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') }))
    .output(CredentialRepresentationSchema),
  deleteAdminRealmsRealmClientsClientUuidClientSecretRotated: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/clients/{client-uuid}/client-secret/rotated',
      tags: ['Clients'],
      summary: 'Invalidate the rotated secret for the client',
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') })),
  getAdminRealmsRealmClientsClientUuidDefaultClientScopes: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/default-client-scopes',
      tags: ['Clients'],
      summary: 'Get default client scopes.  Only name and ids are returned.',
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') }))
    .output(type(ClientScopeRepresentationSchema).array()),
  putAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeId: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/clients/{client-uuid}/default-client-scopes/{clientScopeId}',
      tags: ['Clients'],
      successStatus: 204,
    })
    .input(
      type({ realm: type('string'), 'client-uuid': type('string'), clientScopeId: type('string') }),
    ),
  deleteAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/clients/{client-uuid}/default-client-scopes/{clientScopeId}',
      tags: ['Clients'],
      successStatus: 204,
    })
    .input(
      type({ realm: type('string'), 'client-uuid': type('string'), clientScopeId: type('string') }),
    ),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleAccessToken: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/evaluate-scopes/generate-example-access-token',
      tags: ['Clients'],
      summary: 'Create JSON with payload of example access token',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'audience?': type('string'),
        'scope?': type('string'),
        'userId?': type('string'),
      }),
    )
    .output(AccessTokenSchema),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleIdToken: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/evaluate-scopes/generate-example-id-token',
      tags: ['Clients'],
      summary: 'Create JSON with payload of example id token',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'audience?': type('string'),
        'scope?': type('string'),
        'userId?': type('string'),
      }),
    )
    .output(IDTokenSchema),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleSamlResponse: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/evaluate-scopes/generate-example-saml-response',
      tags: ['Clients'],
      summary: 'Create JSON with an example SAML response as payload',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'audience?': type('string'),
        'scope?': type('string'),
        'userId?': type('string'),
      }),
    )
    .output(SamlExampleResponseSchema),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleUserinfo: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/evaluate-scopes/generate-example-userinfo',
      tags: ['Clients'],
      summary: 'Create JSON with payload of example user info',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'scope?': type('string'),
        'userId?': type('string'),
      }),
    )
    .output(type({})),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesProtocolMappers: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/evaluate-scopes/protocol-mappers',
      tags: ['Clients'],
      summary:
        'Return list of all protocol mappers, which will be used when generating tokens issued for particular client.',
      description:
        'This means protocol mappers assigned to this client directly and protocol mappers assigned to all client scopes of this client.',
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string'), 'scope?': type('string') }))
    .output(type(ProtocolMapperEvaluationRepresentationSchema).array()),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdGranted: oc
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
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        roleContainerId: type('string'),
        'scope?': type('string'),
      }),
    )
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdNotGranted: oc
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
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        roleContainerId: type('string'),
        'scope?': type('string'),
      }),
    )
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmClientsClientUuidInstallationProvidersProviderId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/installation/providers/{providerId}',
      tags: ['Clients'],
    })
    .input(
      type({ realm: type('string'), 'client-uuid': type('string'), providerId: type('string') }),
    ),
  getAdminRealmsRealmClientsClientUuidManagementPermissions: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/management/permissions',
      tags: ['Clients'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') }))
    .output(ManagementPermissionReferenceSchema),
  putAdminRealmsRealmClientsClientUuidManagementPermissions: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/clients/{client-uuid}/management/permissions',
      tags: ['Clients'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'enabled?': type('boolean'),
        'resource?': type('string'),
        'scopePermissions?': type({ '[string]': 'string' }),
      }),
    )
    .output(ManagementPermissionReferenceSchema),
  postAdminRealmsRealmClientsClientUuidNodes: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/clients/{client-uuid}/nodes',
      tags: ['Clients'],
      summary:
        'Register a cluster node with the client Manually register cluster node to this client - usually it’s not needed to call this directly as adapter should handle by sending registration request to Keycloak',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') })),
  deleteAdminRealmsRealmClientsClientUuidNodesNode: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/clients/{client-uuid}/nodes/{node}',
      tags: ['Clients'],
      summary: 'Unregister a cluster node from the client',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string'), node: type('string') })),
  getAdminRealmsRealmClientsClientUuidOfflineSessionCount: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/offline-session-count',
      tags: ['Clients'],
      summary:
        'Get application offline session count Returns a number of offline user sessions associated with this client { "count": number }',
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') }))
    .output(
      type({
        '[string]': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getAdminRealmsRealmClientsClientUuidOfflineSessions: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/offline-sessions',
      tags: ['Clients'],
      summary:
        'Get offline sessions for client. Returns a list of offline user sessions associated with this client',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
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
    .output(type(UserSessionRepresentationSchema).array()),
  getAdminRealmsRealmClientsClientUuidOptionalClientScopes: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/optional-client-scopes',
      tags: ['Clients'],
      summary: 'Get optional client scopes.  Only name and ids are returned.',
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') }))
    .output(type(ClientScopeRepresentationSchema).array()),
  putAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeId: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/clients/{client-uuid}/optional-client-scopes/{clientScopeId}',
      tags: ['Clients'],
      successStatus: 204,
    })
    .input(
      type({ realm: type('string'), 'client-uuid': type('string'), clientScopeId: type('string') }),
    ),
  deleteAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/clients/{client-uuid}/optional-client-scopes/{clientScopeId}',
      tags: ['Clients'],
      successStatus: 204,
    })
    .input(
      type({ realm: type('string'), 'client-uuid': type('string'), clientScopeId: type('string') }),
    ),
  postAdminRealmsRealmClientsClientUuidProtocolMappersAddModels: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/clients/{client-uuid}/protocol-mappers/add-models',
      tags: ['Protocol Mappers'],
      summary: 'Create multiple mappers',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') })),
  getAdminRealmsRealmClientsClientUuidProtocolMappersModels: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/protocol-mappers/models',
      tags: ['Protocol Mappers'],
      summary: 'Get mappers',
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') }))
    .output(type(ProtocolMapperRepresentationSchema).array()),
  postAdminRealmsRealmClientsClientUuidProtocolMappersModels: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/clients/{client-uuid}/protocol-mappers/models',
      tags: ['Protocol Mappers'],
      summary: 'Create a mapper',
      successStatus: 201,
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'protocol?': type('string'),
        'protocolMapper?': type('string'),
        'consentRequired?': type('boolean'),
        'consentText?': type('string'),
        'config?': type({ '[string]': 'string' }),
      }),
    ),
  getAdminRealmsRealmClientsClientUuidProtocolMappersModelsId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/protocol-mappers/models/{id}',
      tags: ['Protocol Mappers'],
      summary: 'Get mapper by id',
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string'), id: type('string') }))
    .output(ProtocolMapperRepresentationSchema),
  putAdminRealmsRealmClientsClientUuidProtocolMappersModelsId: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/clients/{client-uuid}/protocol-mappers/models/{id}',
      tags: ['Protocol Mappers'],
      summary: 'Update the mapper',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        id: type('string'),
        'name?': type('string'),
        'protocol?': type('string'),
        'protocolMapper?': type('string'),
        'consentRequired?': type('boolean'),
        'consentText?': type('string'),
        'config?': type({ '[string]': 'string' }),
      }),
    ),
  deleteAdminRealmsRealmClientsClientUuidProtocolMappersModelsId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/clients/{client-uuid}/protocol-mappers/models/{id}',
      tags: ['Protocol Mappers'],
      summary: 'Delete the mapper',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string'), id: type('string') })),
  getAdminRealmsRealmClientsClientUuidProtocolMappersProtocolProtocol: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/protocol-mappers/protocol/{protocol}',
      tags: ['Protocol Mappers'],
      summary: 'Get mappers by name for a specific protocol',
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string'), protocol: type('string') }))
    .output(type(ProtocolMapperRepresentationSchema).array()),
  postAdminRealmsRealmClientsClientUuidPushRevocation: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/clients/{client-uuid}/push-revocation',
      tags: ['Clients'],
      summary:
        "Push the client's revocation policy to its admin URL If the client has an admin URL, push revocation policy to it.",
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') }))
    .output(GlobalRequestResultSchema),
  postAdminRealmsRealmClientsClientUuidRegistrationAccessToken: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/clients/{client-uuid}/registration-access-token',
      tags: ['Clients'],
      summary: 'Generate a new registration access token for the client',
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') }))
    .output(ClientRepresentationSchema),
  getAdminRealmsRealmClientsClientUuidRoles: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/roles',
      tags: ['Roles'],
      summary: 'Get all roles for the realm or client',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(type(RoleRepresentationSchema).array()),
  postAdminRealmsRealmClientsClientUuidRoles: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/clients/{client-uuid}/roles',
      tags: ['Roles'],
      summary: 'Create a new role for the realm or client',
      successStatus: 201,
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'scopeParamRequired?': type('boolean'),
        'composite?': type('boolean'),
        'composites?': CompositesSchema,
        'clientRole?': type('boolean'),
        'containerId?': type('string'),
        'attributes?': type({ '[string]': 'string[]' }),
      }),
    ),
  getAdminRealmsRealmClientsClientUuidRolesRoleName: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/roles/{role-name}',
      tags: ['Roles'],
      summary: 'Get a role by name',
    })
    .input(
      type({ realm: type('string'), 'client-uuid': type('string'), 'role-name': type('string') }),
    )
    .output(RoleRepresentationSchema),
  putAdminRealmsRealmClientsClientUuidRolesRoleName: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/clients/{client-uuid}/roles/{role-name}',
      tags: ['Roles'],
      summary: 'Update a role by name',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'role-name': type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'scopeParamRequired?': type('boolean'),
        'composite?': type('boolean'),
        'composites?': CompositesSchema,
        'clientRole?': type('boolean'),
        'containerId?': type('string'),
        'attributes?': type({ '[string]': 'string[]' }),
      }),
    ),
  deleteAdminRealmsRealmClientsClientUuidRolesRoleName: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/clients/{client-uuid}/roles/{role-name}',
      tags: ['Roles'],
      summary: 'Delete a role by name',
      successStatus: 204,
    })
    .input(
      type({ realm: type('string'), 'client-uuid': type('string'), 'role-name': type('string') }),
    ),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameComposites: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/roles/{role-name}/composites',
      tags: ['Roles'],
      summary: 'Get composites of the role',
    })
    .input(
      type({ realm: type('string'), 'client-uuid': type('string'), 'role-name': type('string') }),
    )
    .output(type(RoleRepresentationSchema).array()),
  postAdminRealmsRealmClientsClientUuidRolesRoleNameComposites: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/clients/{client-uuid}/roles/{role-name}/composites',
      tags: ['Roles'],
      summary: 'Add a composite to the role',
      successStatus: 204,
    })
    .input(
      type({ realm: type('string'), 'client-uuid': type('string'), 'role-name': type('string') }),
    ),
  deleteAdminRealmsRealmClientsClientUuidRolesRoleNameComposites: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/clients/{client-uuid}/roles/{role-name}/composites',
      tags: ['Roles'],
      summary: "Remove roles from the role's composite",
      successStatus: 204,
    })
    .input(
      type({ realm: type('string'), 'client-uuid': type('string'), 'role-name': type('string') }),
    ),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesClientsTargetClientUuid: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/roles/{role-name}/composites/clients/{targetClientUuid}',
      tags: ['Roles'],
      summary: "Get client-level roles for the client that are in the role's composite",
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'role-name': type('string'),
        targetClientUuid: type('string'),
      }),
    )
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesRealm: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/roles/{role-name}/composites/realm',
      tags: ['Roles'],
      summary: "Get realm-level roles of the role's composite",
    })
    .input(
      type({ realm: type('string'), 'client-uuid': type('string'), 'role-name': type('string') }),
    )
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameGroups: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/roles/{role-name}/groups',
      tags: ['Roles'],
      summary: 'Returns a stream of groups that have the specified role name',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'role-name': type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(type(GroupRepresentationSchema).array()),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissions: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/roles/{role-name}/management/permissions',
      tags: ['Roles'],
      summary:
        'Return object stating whether role Authorization permissions have been initialized or not and a reference',
    })
    .input(
      type({ realm: type('string'), 'client-uuid': type('string'), 'role-name': type('string') }),
    )
    .output(ManagementPermissionReferenceSchema),
  putAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissions: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/clients/{client-uuid}/roles/{role-name}/management/permissions',
      tags: ['Roles'],
      summary:
        'Return object stating whether role Authorization permissions have been initialized or not and a reference',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'role-name': type('string'),
        'enabled?': type('boolean'),
        'resource?': type('string'),
        'scopePermissions?': type({ '[string]': 'string' }),
      }),
    )
    .output(ManagementPermissionReferenceSchema),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameUsers: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/roles/{role-name}/users',
      tags: ['Roles'],
      summary: 'Returns a stream of users that have the specified role name.',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'role-name': type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(type(UserRepresentationSchema).array()),
  getAdminRealmsRealmClientsClientUuidScopeMappings: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/scope-mappings',
      tags: ['Scope Mappings'],
      summary: 'Get all scope mappings for the client',
      deprecated: true,
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') }))
    .output(MappingsRepresentationSchema),
  getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClient: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/scope-mappings/clients/{client}',
      tags: ['Scope Mappings'],
      summary: "Get the roles associated with a client's scope Returns roles for the client.",
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string'), client: type('string') }))
    .output(type(RoleRepresentationSchema).array()),
  postAdminRealmsRealmClientsClientUuidScopeMappingsClientsClient: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/clients/{client-uuid}/scope-mappings/clients/{client}',
      tags: ['Scope Mappings'],
      summary: "Add client-level roles to the client's scope",
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string'), client: type('string') })),
  deleteAdminRealmsRealmClientsClientUuidScopeMappingsClientsClient: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/clients/{client-uuid}/scope-mappings/clients/{client}',
      tags: ['Scope Mappings'],
      summary: "Remove client-level roles from the client's scope.",
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string'), client: type('string') })),
  getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientAvailable: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/scope-mappings/clients/{client}/available',
      tags: ['Scope Mappings'],
      summary:
        "The available client-level roles Returns the roles for the client that can be associated with the client's scope",
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string'), client: type('string') }))
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientComposite: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/scope-mappings/clients/{client}/composite',
      tags: ['Scope Mappings'],
      summary:
        "Get effective client roles Returns the roles for the client that are associated with the client's scope.",
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        client: type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmClientsClientUuidScopeMappingsRealm: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/scope-mappings/realm',
      tags: ['Scope Mappings'],
      summary: "Get realm-level roles associated with the client's scope",
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') }))
    .output(type(RoleRepresentationSchema).array()),
  postAdminRealmsRealmClientsClientUuidScopeMappingsRealm: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/clients/{client-uuid}/scope-mappings/realm',
      tags: ['Scope Mappings'],
      summary: "Add a set of realm-level roles to the client's scope",
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') })),
  deleteAdminRealmsRealmClientsClientUuidScopeMappingsRealm: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/clients/{client-uuid}/scope-mappings/realm',
      tags: ['Scope Mappings'],
      summary: "Remove a set of realm-level roles from the client's scope",
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') })),
  getAdminRealmsRealmClientsClientUuidScopeMappingsRealmAvailable: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/scope-mappings/realm/available',
      tags: ['Scope Mappings'],
      summary: "Get realm-level roles that are available to attach to this client's scope",
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') }))
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmClientsClientUuidScopeMappingsRealmComposite: oc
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
      type({
        realm: type('string'),
        'client-uuid': type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmClientsClientUuidServiceAccountUser: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/service-account-user',
      tags: ['Clients'],
      summary: 'Get a user dedicated to the service account',
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') }))
    .output(UserRepresentationSchema),
  getAdminRealmsRealmClientsClientUuidSessionCount: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/session-count',
      tags: ['Clients'],
      summary:
        'Get application session count Returns a number of user sessions associated with this client { "count": number }',
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') }))
    .output(
      type({
        '[string]': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getAdminRealmsRealmClientsClientUuidTestNodesAvailable: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/test-nodes-available',
      tags: ['Clients'],
      summary:
        "Test if registered cluster nodes are available Tests availability by sending 'ping' request to all cluster nodes.",
    })
    .input(type({ realm: type('string'), 'client-uuid': type('string') }))
    .output(GlobalRequestResultSchema),
  getAdminRealmsRealmClientsClientUuidUserSessions: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/clients/{client-uuid}/user-sessions',
      tags: ['Clients'],
      summary:
        'Get user sessions for client. Returns a list of user sessions associated with this client.\n',
    })
    .input(
      type({
        realm: type('string'),
        'client-uuid': type('string'),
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
    .output(type(UserSessionRepresentationSchema).array()),
  getAdminRealmsRealmComponents: oc
    .route({ method: 'GET', path: '/admin/realms/{realm}/components', tags: ['Component'] })
    .input(
      type({
        realm: type('string'),
        'name?': type('string'),
        'parent?': type('string'),
        'providerId?': type('string'),
        'type?': type('string'),
      }),
    )
    .output(type(ComponentRepresentationSchema).array()),
  postAdminRealmsRealmComponents: oc
    .route({ method: 'POST', path: '/admin/realms/{realm}/components', tags: ['Component'] })
    .input(
      type({
        realm: type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'providerId?': type('string'),
        'providerType?': type('string'),
        'parentId?': type('string'),
        'subType?': type('string'),
        'config?': MultivaluedHashMapStringStringSchema,
      }),
    ),
  getAdminRealmsRealmComponentsId: oc
    .route({ method: 'GET', path: '/admin/realms/{realm}/components/{id}', tags: ['Component'] })
    .input(type({ realm: type('string'), id: type('string') }))
    .output(ComponentRepresentationSchema),
  putAdminRealmsRealmComponentsId: oc
    .route({ method: 'PUT', path: '/admin/realms/{realm}/components/{id}', tags: ['Component'] })
    .input(
      type({
        realm: type('string'),
        id: type('string'),
        'name?': type('string'),
        'providerId?': type('string'),
        'providerType?': type('string'),
        'parentId?': type('string'),
        'subType?': type('string'),
        'config?': MultivaluedHashMapStringStringSchema,
      }),
    ),
  deleteAdminRealmsRealmComponentsId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/components/{id}',
      tags: ['Component'],
      successStatus: 204,
    })
    .input(type({ realm: type('string'), id: type('string') })),
  getAdminRealmsRealmComponentsIdSubComponentTypes: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/components/{id}/sub-component-types',
      tags: ['Component'],
      summary:
        'List of subcomponent types that are available to configure for a particular parent component.',
    })
    .input(type({ realm: type('string'), id: type('string'), 'type?': type('string') }))
    .output(type(ComponentTypeRepresentationSchema).array()),
  getAdminRealmsRealmCredentialRegistrators: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/credential-registrators',
      tags: ['Realms Admin'],
    })
    .input(type({ realm: type('string') }))
    .output(type('string[]')),
  getAdminRealmsRealmDefaultDefaultClientScopes: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/default-default-client-scopes',
      tags: ['Realms Admin'],
      summary: 'Get realm default client scopes. Only name and ids are returned.',
    })
    .input(type({ realm: type('string') }))
    .output(type(ClientScopeRepresentationSchema).array()),
  putAdminRealmsRealmDefaultDefaultClientScopesClientScopeId: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/default-default-client-scopes/{clientScopeId}',
      tags: ['Realms Admin'],
      successStatus: 204,
    })
    .input(type({ realm: type('string'), clientScopeId: type('string') })),
  deleteAdminRealmsRealmDefaultDefaultClientScopesClientScopeId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/default-default-client-scopes/{clientScopeId}',
      tags: ['Realms Admin'],
      successStatus: 204,
    })
    .input(type({ realm: type('string'), clientScopeId: type('string') })),
  getAdminRealmsRealmDefaultGroups: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/default-groups',
      tags: ['Realms Admin'],
      summary: 'Get group hierarchy.  Only name and ids are returned.',
    })
    .input(type({ realm: type('string') }))
    .output(type(GroupRepresentationSchema).array()),
  putAdminRealmsRealmDefaultGroupsGroupId: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/default-groups/{groupId}',
      tags: ['Realms Admin'],
      successStatus: 204,
    })
    .input(type({ realm: type('string'), groupId: type('string') })),
  deleteAdminRealmsRealmDefaultGroupsGroupId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/default-groups/{groupId}',
      tags: ['Realms Admin'],
      successStatus: 204,
    })
    .input(type({ realm: type('string'), groupId: type('string') })),
  getAdminRealmsRealmDefaultOptionalClientScopes: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/default-optional-client-scopes',
      tags: ['Realms Admin'],
      summary: 'Get realm optional client scopes. Only name and ids are returned.',
    })
    .input(type({ realm: type('string') }))
    .output(type(ClientScopeRepresentationSchema).array()),
  putAdminRealmsRealmDefaultOptionalClientScopesClientScopeId: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/default-optional-client-scopes/{clientScopeId}',
      tags: ['Realms Admin'],
      successStatus: 204,
    })
    .input(type({ realm: type('string'), clientScopeId: type('string') })),
  deleteAdminRealmsRealmDefaultOptionalClientScopesClientScopeId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/default-optional-client-scopes/{clientScopeId}',
      tags: ['Realms Admin'],
      successStatus: 204,
    })
    .input(type({ realm: type('string'), clientScopeId: type('string') })),
  getAdminRealmsRealmEvents: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/events',
      tags: ['Realms Admin'],
      summary:
        'Get events Returns all events, or filters them based on URL query parameters listed here',
    })
    .input(
      type({
        realm: type('string'),
        'client?': type('string'),
        'dateFrom?': type('string'),
        'dateTo?': type('string'),
        'direction?': type('string'),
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
    .output(type(EventRepresentationSchema).array()),
  deleteAdminRealmsRealmEvents: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/events',
      tags: ['Realms Admin'],
      summary: 'Delete all events',
      successStatus: 204,
    })
    .input(type({ realm: type('string') })),
  getAdminRealmsRealmEventsConfig: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/events/config',
      tags: ['Realms Admin'],
      summary:
        'Get the events provider configuration Returns JSON object with events provider configuration',
    })
    .input(type({ realm: type('string') }))
    .output(RealmEventsConfigRepresentationSchema),
  putAdminRealmsRealmEventsConfig: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/events/config',
      tags: ['Realms Admin'],
      description: 'Update the events provider Change the events provider and/or its configuration',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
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
        'enabledEventTypes?': type('string[]'),
        'adminEventsEnabled?': type('boolean'),
        'adminEventsDetailsEnabled?': type('boolean'),
      }),
    ),
  getAdminRealmsRealmGroupByPathPath: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/group-by-path/{path}',
      tags: ['Realms Admin'],
    })
    .input(type({ realm: type('string'), path: type('string').and(/.*/) }))
    .output(GroupRepresentationSchema),
  getAdminRealmsRealmGroups: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/groups',
      tags: ['Groups'],
      summary:
        'Get group hierarchy.  Only `name` and `id` are returned.  `subGroups` are only returned when using the `search` or `q` parameter. If none of these parameters is provided, the top-level groups are returned without `subGroups` being filled.',
    })
    .input(
      type({
        realm: type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'populateHierarchy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'q?': type('string'),
        'search?': type('string'),
        'subGroupsCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(GroupRepresentationSchema).array()),
  postAdminRealmsRealmGroups: oc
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
      type({
        realm: type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'path?': type('string'),
        'parentId?': type('string'),
        'subGroupCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'subGroups?': type(GroupRepresentationSchema).array(),
        'attributes?': type({ '[string]': 'string[]' }),
        'realmRoles?': type('string[]'),
        'clientRoles?': type({ '[string]': 'string[]' }),
        'access?': type({ '[string]': 'boolean' }),
      }),
    ),
  getAdminRealmsRealmGroupsCount: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/groups/count',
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
    .output(
      type({
        '[string]': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getAdminRealmsRealmGroupsGroupId: oc
    .route({ method: 'GET', path: '/admin/realms/{realm}/groups/{group-id}', tags: ['Groups'] })
    .input(type({ realm: type('string'), 'group-id': type('string') }))
    .output(GroupRepresentationSchema),
  putAdminRealmsRealmGroupsGroupId: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/groups/{group-id}',
      tags: ['Groups'],
      summary: 'Update group, ignores subgroups.',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        'group-id': type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'path?': type('string'),
        'parentId?': type('string'),
        'subGroupCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'subGroups?': type(GroupRepresentationSchema).array(),
        'attributes?': type({ '[string]': 'string[]' }),
        'realmRoles?': type('string[]'),
        'clientRoles?': type({ '[string]': 'string[]' }),
        'access?': type({ '[string]': 'boolean' }),
      }),
    ),
  deleteAdminRealmsRealmGroupsGroupId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/groups/{group-id}',
      tags: ['Groups'],
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'group-id': type('string') })),
  getAdminRealmsRealmGroupsGroupIdChildren: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/groups/{group-id}/children',
      tags: ['Groups'],
      summary:
        'Return a paginated list of subgroups that have a parent group corresponding to the group on the URL',
    })
    .input(
      type({
        realm: type('string'),
        'group-id': type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'subGroupsCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(GroupRepresentationSchema).array()),
  postAdminRealmsRealmGroupsGroupIdChildren: oc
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
      type({
        realm: type('string'),
        'group-id': type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'path?': type('string'),
        'parentId?': type('string'),
        'subGroupCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'subGroups?': type(GroupRepresentationSchema).array(),
        'attributes?': type({ '[string]': 'string[]' }),
        'realmRoles?': type('string[]'),
        'clientRoles?': type({ '[string]': 'string[]' }),
        'access?': type({ '[string]': 'boolean' }),
      }),
    ),
  getAdminRealmsRealmGroupsGroupIdManagementPermissions: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/groups/{group-id}/management/permissions',
      tags: ['Groups'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
    })
    .input(type({ realm: type('string'), 'group-id': type('string') }))
    .output(ManagementPermissionReferenceSchema),
  putAdminRealmsRealmGroupsGroupIdManagementPermissions: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/groups/{group-id}/management/permissions',
      tags: ['Groups'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
    })
    .input(
      type({
        realm: type('string'),
        'group-id': type('string'),
        'enabled?': type('boolean'),
        'resource?': type('string'),
        'scopePermissions?': type({ '[string]': 'string' }),
      }),
    )
    .output(ManagementPermissionReferenceSchema),
  getAdminRealmsRealmGroupsGroupIdMembers: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/groups/{group-id}/members',
      tags: ['Groups'],
      summary: 'Get users Returns a stream of users, filtered according to query parameters',
    })
    .input(
      type({
        realm: type('string'),
        'group-id': type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(type(UserRepresentationSchema).array()),
  getAdminRealmsRealmGroupsGroupIdRoleMappings: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/groups/{group-id}/role-mappings',
      tags: ['Role Mapper'],
      summary: 'Get role mappings',
    })
    .input(type({ realm: type('string'), 'group-id': type('string') }))
    .output(MappingsRepresentationSchema),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/groups/{group-id}/role-mappings/clients/{client-id}',
      tags: ['Client Role Mappings'],
      summary: 'Get client-level role mappings for the user or group, and the app',
    })
    .input(type({ realm: type('string'), 'group-id': type('string'), 'client-id': type('string') }))
    .output(type(RoleRepresentationSchema).array()),
  postAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientId: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/groups/{group-id}/role-mappings/clients/{client-id}',
      tags: ['Client Role Mappings'],
      summary: 'Add client-level roles to the user or group role mapping',
      successStatus: 204,
    })
    .input(
      type({ realm: type('string'), 'group-id': type('string'), 'client-id': type('string') }),
    ),
  deleteAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/groups/{group-id}/role-mappings/clients/{client-id}',
      tags: ['Client Role Mappings'],
      summary: 'Delete client-level roles from user or group role mapping',
      successStatus: 204,
    })
    .input(
      type({ realm: type('string'), 'group-id': type('string'), 'client-id': type('string') }),
    ),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdAvailable: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/groups/{group-id}/role-mappings/clients/{client-id}/available',
      tags: ['Client Role Mappings'],
      summary: 'Get available client-level roles that can be mapped to the user or group',
    })
    .input(type({ realm: type('string'), 'group-id': type('string'), 'client-id': type('string') }))
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdComposite: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/groups/{group-id}/role-mappings/clients/{client-id}/composite',
      tags: ['Client Role Mappings'],
      summary: 'Get effective client-level role mappings This recurses any composite roles',
    })
    .input(
      type({
        realm: type('string'),
        'group-id': type('string'),
        'client-id': type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsRealm: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/groups/{group-id}/role-mappings/realm',
      tags: ['Role Mapper'],
      summary: 'Get realm-level role mappings',
    })
    .input(type({ realm: type('string'), 'group-id': type('string') }))
    .output(type(RoleRepresentationSchema).array()),
  postAdminRealmsRealmGroupsGroupIdRoleMappingsRealm: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/groups/{group-id}/role-mappings/realm',
      tags: ['Role Mapper'],
      summary: 'Add realm-level role mappings to the user',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'group-id': type('string') })),
  deleteAdminRealmsRealmGroupsGroupIdRoleMappingsRealm: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/groups/{group-id}/role-mappings/realm',
      tags: ['Role Mapper'],
      summary: 'Delete realm-level role mappings',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'group-id': type('string') })),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmAvailable: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/groups/{group-id}/role-mappings/realm/available',
      tags: ['Role Mapper'],
      summary: 'Get realm-level roles that can be mapped',
    })
    .input(type({ realm: type('string'), 'group-id': type('string') }))
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmComposite: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/groups/{group-id}/role-mappings/realm/composite',
      tags: ['Role Mapper'],
      summary:
        'Get effective realm-level role mappings This will recurse all composite roles to get the result.',
    })
    .input(
      type({
        realm: type('string'),
        'group-id': type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(RoleRepresentationSchema).array()),
  postAdminRealmsRealmIdentityProviderImportConfig: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/identity-provider/import-config',
      tags: ['Identity Providers'],
      summary: 'Import identity provider from JSON body',
      description: 'Import identity provider from uploaded JSON file',
    })
    .input(type({ realm: type('string') }))
    .output(type({ '[string]': 'string' })),
  getAdminRealmsRealmIdentityProviderInstances: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/identity-provider/instances',
      tags: ['Identity Providers'],
      summary: 'List identity providers',
    })
    .input(
      type({
        realm: type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'capability?': type('string'),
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
        'realmOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': type('string'),
        'type?': type('string'),
      }),
    )
    .output(type(IdentityProviderRepresentationSchema).array()),
  postAdminRealmsRealmIdentityProviderInstances: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/identity-provider/instances',
      tags: ['Identity Providers'],
      summary: 'Create a new identity provider',
      successStatus: 201,
    })
    .input(
      type({
        realm: type('string'),
        'alias?': type('string'),
        'displayName?': type('string'),
        'internalId?': type('string'),
        'providerId?': type('string'),
        'enabled?': type('boolean'),
        'updateProfileFirstLoginMode?': type('string'),
        'trustEmail?': type('boolean'),
        'storeToken?': type('boolean'),
        'addReadTokenRoleOnCreate?': type('boolean'),
        'authenticateByDefault?': type('boolean'),
        'linkOnly?': type('boolean'),
        'hideOnLogin?': type('boolean'),
        'firstBrokerLoginFlowAlias?': type('string'),
        'postBrokerLoginFlowAlias?': type('string'),
        'organizationLinks?': type(OrganizationIdentityProviderLinkRepresentationSchema).array(),
        'config?': type({ '[string]': 'string' }),
        'types?': type('string[]'),
        'updateProfileFirstLogin?': type('boolean'),
        'organizationId?': type('string'),
      }),
    ),
  getAdminRealmsRealmIdentityProviderInstancesAlias: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/identity-provider/instances/{alias}',
      tags: ['Identity Providers'],
      summary: 'Get the identity provider',
    })
    .input(type({ realm: type('string'), alias: type('string') }))
    .output(IdentityProviderRepresentationSchema),
  putAdminRealmsRealmIdentityProviderInstancesAlias: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/identity-provider/instances/{alias}',
      tags: ['Identity Providers'],
      summary: 'Update the identity provider',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        alias: type('string'),
        'displayName?': type('string'),
        'internalId?': type('string'),
        'providerId?': type('string'),
        'enabled?': type('boolean'),
        'updateProfileFirstLoginMode?': type('string'),
        'trustEmail?': type('boolean'),
        'storeToken?': type('boolean'),
        'addReadTokenRoleOnCreate?': type('boolean'),
        'authenticateByDefault?': type('boolean'),
        'linkOnly?': type('boolean'),
        'hideOnLogin?': type('boolean'),
        'firstBrokerLoginFlowAlias?': type('string'),
        'postBrokerLoginFlowAlias?': type('string'),
        'organizationLinks?': type(OrganizationIdentityProviderLinkRepresentationSchema).array(),
        'config?': type({ '[string]': 'string' }),
        'types?': type('string[]'),
        'updateProfileFirstLogin?': type('boolean'),
        'organizationId?': type('string'),
      }),
    ),
  deleteAdminRealmsRealmIdentityProviderInstancesAlias: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/identity-provider/instances/{alias}',
      tags: ['Identity Providers'],
      summary: 'Delete the identity provider',
    })
    .input(type({ realm: type('string'), alias: type('string') })),
  getAdminRealmsRealmIdentityProviderInstancesAliasExport: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/identity-provider/instances/{alias}/export',
      tags: ['Identity Providers'],
      summary: 'Export public broker configuration for identity provider',
    })
    .input(type({ realm: type('string'), alias: type('string'), 'format?': type('string') })),
  getAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissions: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/identity-provider/instances/{alias}/management/permissions',
      tags: ['Identity Providers'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
    })
    .input(type({ realm: type('string'), alias: type('string') }))
    .output(ManagementPermissionReferenceSchema),
  putAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissions: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/identity-provider/instances/{alias}/management/permissions',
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
        'scopePermissions?': type({ '[string]': 'string' }),
      }),
    )
    .output(ManagementPermissionReferenceSchema),
  getAdminRealmsRealmIdentityProviderInstancesAliasMapperTypes: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/identity-provider/instances/{alias}/mapper-types',
      tags: ['Identity Providers'],
      summary: 'Get mapper types for identity provider',
    })
    .input(type({ realm: type('string'), alias: type('string') })),
  getAdminRealmsRealmIdentityProviderInstancesAliasMappers: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/identity-provider/instances/{alias}/mappers',
      tags: ['Identity Providers'],
      summary: 'Get mappers for identity provider',
    })
    .input(type({ realm: type('string'), alias: type('string') }))
    .output(type(IdentityProviderMapperRepresentationSchema).array()),
  postAdminRealmsRealmIdentityProviderInstancesAliasMappers: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/identity-provider/instances/{alias}/mappers',
      tags: ['Identity Providers'],
      summary: 'Add a mapper to identity provider',
    })
    .input(
      type({
        realm: type('string'),
        alias: type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'identityProviderAlias?': type('string'),
        'identityProviderMapper?': type('string'),
        'config?': type({ '[string]': 'string' }),
      }),
    ),
  getAdminRealmsRealmIdentityProviderInstancesAliasMappersId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/identity-provider/instances/{alias}/mappers/{id}',
      tags: ['Identity Providers'],
      summary: 'Get mapper by id for the identity provider',
    })
    .input(type({ realm: type('string'), alias: type('string'), id: type('string') }))
    .output(IdentityProviderMapperRepresentationSchema),
  putAdminRealmsRealmIdentityProviderInstancesAliasMappersId: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/identity-provider/instances/{alias}/mappers/{id}',
      tags: ['Identity Providers'],
      summary: 'Update a mapper for the identity provider',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        alias: type('string'),
        id: type('string'),
        'name?': type('string'),
        'identityProviderAlias?': type('string'),
        'identityProviderMapper?': type('string'),
        'config?': type({ '[string]': 'string' }),
      }),
    ),
  deleteAdminRealmsRealmIdentityProviderInstancesAliasMappersId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/identity-provider/instances/{alias}/mappers/{id}',
      tags: ['Identity Providers'],
      summary: 'Delete a mapper for the identity provider',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), alias: type('string'), id: type('string') })),
  getAdminRealmsRealmIdentityProviderInstancesAliasReloadKeys: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/identity-provider/instances/{alias}/reload-keys',
      tags: ['Identity Providers'],
      summary:
        'Reaload keys for the identity provider if the provider supports it, "true" is returned if reload was performed, "false" if not.',
    })
    .input(type({ realm: type('string'), alias: type('string') }))
    .output(type('boolean')),
  getAdminRealmsRealmIdentityProviderProvidersProviderId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/identity-provider/providers/{provider_id}',
      tags: ['Identity Providers'],
      summary: 'Get the identity provider factory for that provider id',
    })
    .input(type({ realm: type('string'), provider_id: type('string') }))
    .output(type({})),
  postAdminRealmsRealmIdentityProviderUploadCertificate: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/identity-provider/upload-certificate',
      tags: ['Client Attribute Certificate'],
      summary:
        'Uploads a certificate, prepares the jwks or public key associated, and returns the certificate representation.',
    })
    .input(type({ realm: type('string') }))
    .output(CertificateRepresentationSchema),
  getAdminRealmsRealmKeys: oc
    .route({ method: 'GET', path: '/admin/realms/{realm}/keys', tags: ['Key'] })
    .input(type({ realm: type('string') }))
    .output(KeysMetadataRepresentationSchema),
  getAdminRealmsRealmLocalization: oc
    .route({ method: 'GET', path: '/admin/realms/{realm}/localization', tags: ['Realms Admin'] })
    .input(type({ realm: type('string') }))
    .output(type('string[]')),
  getAdminRealmsRealmLocalizationLocale: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/localization/{locale}',
      tags: ['Realms Admin'],
    })
    .input(
      type({
        realm: type('string'),
        locale: type('string'),
        'useRealmDefaultLocaleFallback?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type({ '[string]': 'string' })),
  postAdminRealmsRealmLocalizationLocale: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/localization/{locale}',
      tags: ['Realms Admin'],
      summary: 'Import localization from uploaded JSON file',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), locale: type('string') })),
  deleteAdminRealmsRealmLocalizationLocale: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/localization/{locale}',
      tags: ['Realms Admin'],
      successStatus: 204,
    })
    .input(type({ realm: type('string'), locale: type('string') })),
  getAdminRealmsRealmLocalizationLocaleKey: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/localization/{locale}/{key}',
      tags: ['Realms Admin'],
    })
    .input(type({ realm: type('string'), key: type('string'), locale: type('string') })),
  putAdminRealmsRealmLocalizationLocaleKey: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/localization/{locale}/{key}',
      tags: ['Realms Admin'],
      successStatus: 204,
    })
    .input(type({ realm: type('string'), key: type('string'), locale: type('string') })),
  deleteAdminRealmsRealmLocalizationLocaleKey: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/localization/{locale}/{key}',
      tags: ['Realms Admin'],
      successStatus: 204,
    })
    .input(type({ realm: type('string'), key: type('string'), locale: type('string') })),
  postAdminRealmsRealmLogoutAll: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/logout-all',
      tags: ['Realms Admin'],
      summary: 'Removes all user sessions.',
      description:
        'Any client that has an admin url will also be told to invalidate any sessions they have.',
    })
    .input(type({ realm: type('string') }))
    .output(GlobalRequestResultSchema),
  getAdminRealmsRealmOrganizations: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations',
      tags: ['Organizations'],
      summary:
        'Returns a paginated list of organizations filtered according to the specified parameters',
    })
    .input(
      type({
        realm: type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'identityProvider?': type('string'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'q?': type('string'),
        'search?': type('string'),
      }),
    )
    .output(type(OrganizationRepresentationSchema).array()),
  postAdminRealmsRealmOrganizations: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/organizations',
      tags: ['Organizations'],
      summary: 'Creates a new organization',
      successStatus: 201,
    })
    .input(
      type({
        realm: type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'alias?': type('string'),
        'enabled?': type('boolean'),
        'description?': type('string'),
        'redirectUrl?': type('string'),
        'attributes?': type({ '[string]': 'string[]' }),
        'domains?': type(OrganizationDomainRepresentationSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'members?': type(MemberRepresentationSchema).array(),
        'identityProviders?': type(IdentityProviderRepresentationSchema).array(),
        'groups?': type(GroupRepresentationSchema).array(),
      }),
    ),
  getAdminRealmsRealmOrganizationsCount: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/count',
      tags: ['Organizations'],
      summary: 'Returns the organizations counts.',
    })
    .input(
      type({
        realm: type('string'),
        'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'identityProvider?': type('string'),
        'q?': type('string'),
        'search?': type('string'),
      }),
    )
    .output(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ),
  getAdminRealmsRealmOrganizationsMembersMemberIdOrganizations: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/members/{member-id}/organizations',
      tags: ['Organizations'],
      summary: 'Returns the organizations associated with the user that has the specified id',
    })
    .input(
      type({
        realm: type('string'),
        'member-id': type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(OrganizationRepresentationSchema).array()),
  getAdminRealmsRealmOrganizationsOrgId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}',
      tags: ['Organizations'],
      summary: 'Returns the organization representation',
    })
    .input(type({ realm: type('string'), 'org-id': type('string') }))
    .output(OrganizationRepresentationSchema),
  putAdminRealmsRealmOrganizationsOrgId: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/organizations/{org-id}',
      tags: ['Organizations'],
      summary: 'Updates the organization',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        'org-id': type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'alias?': type('string'),
        'enabled?': type('boolean'),
        'description?': type('string'),
        'redirectUrl?': type('string'),
        'attributes?': type({ '[string]': 'string[]' }),
        'domains?': type(OrganizationDomainRepresentationSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'members?': type(MemberRepresentationSchema).array(),
        'identityProviders?': type(IdentityProviderRepresentationSchema).array(),
        'groups?': type(GroupRepresentationSchema).array(),
      }),
    ),
  deleteAdminRealmsRealmOrganizationsOrgId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/organizations/{org-id}',
      tags: ['Organizations'],
      summary: 'Deletes the organization',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'org-id': type('string') })),
  getAdminRealmsRealmOrganizationsOrgIdGroups: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}/groups',
      tags: ['Organizations'],
      summary: 'Get organization groups',
      description:
        'Returns organization groups. When `search` parameter is provided, groups are searched by name. When `q` parameter is provided, groups are searched by attributes. If neither parameter is provided, top-level groups are returned.',
    })
    .input(
      type({
        realm: type('string'),
        'org-id': type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'populateHierarchy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'q?': type('string'),
        'search?': type('string'),
        'subGroupsCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(GroupRepresentationSchema).array()),
  postAdminRealmsRealmOrganizationsOrgIdGroups: oc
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
      type({
        realm: type('string'),
        'org-id': type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'path?': type('string'),
        'parentId?': type('string'),
        'subGroupCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'subGroups?': type(GroupRepresentationSchema).array(),
        'attributes?': type({ '[string]': 'string[]' }),
        'realmRoles?': type('string[]'),
        'clientRoles?': type({ '[string]': 'string[]' }),
        'access?': type({ '[string]': 'boolean' }),
      }),
    ),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupByPathPath: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}/groups/group-by-path/{path}',
      tags: ['Organizations'],
      summary: 'Get organization group by path',
      description: 'Returns the organization group with the specified path',
    })
    .input(
      type({
        realm: type('string'),
        'org-id': type('string'),
        path: type('string').and(/.*/),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'subGroupsCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(GroupRepresentationSchema),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}',
      tags: ['Organizations'],
      summary: 'Get organization group representation',
    })
    .input(
      type({
        realm: type('string'),
        'org-id': type('string'),
        'group-id': type('string'),
        'subGroupsCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(GroupRepresentationSchema),
  putAdminRealmsRealmOrganizationsOrgIdGroupsGroupId: oc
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
      type({
        realm: type('string'),
        'org-id': type('string'),
        'group-id': type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'path?': type('string'),
        'parentId?': type('string'),
        'subGroupCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'subGroups?': type(GroupRepresentationSchema).array(),
        'attributes?': type({ '[string]': 'string[]' }),
        'realmRoles?': type('string[]'),
        'clientRoles?': type({ '[string]': 'string[]' }),
        'access?': type({ '[string]': 'boolean' }),
      }),
    ),
  deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}',
      tags: ['Organizations'],
      summary: 'Delete the organization group',
      description: 'Deletes the organization group and all its subgroups',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'org-id': type('string'), 'group-id': type('string') })),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildren: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/children',
      tags: ['Organizations'],
      summary: 'Get subgroups of this organization group',
      description: 'Returns a paginated stream of subgroups that belong to this organization group',
    })
    .input(
      type({
        realm: type('string'),
        'org-id': type('string'),
        'group-id': type('string'),
        'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'subGroupsCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(GroupRepresentationSchema).array()),
  postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildren: oc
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
      type({
        realm: type('string'),
        'org-id': type('string'),
        'group-id': type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'path?': type('string'),
        'parentId?': type('string'),
        'subGroupCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'subGroups?': type(GroupRepresentationSchema).array(),
        'attributes?': type({ '[string]': 'string[]' }),
        'realmRoles?': type('string[]'),
        'clientRoles?': type({ '[string]': 'string[]' }),
        'access?': type({ '[string]': 'boolean' }),
      }),
    ),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembers: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/members',
      tags: ['Organizations'],
      summary: 'Get members of this organization group',
      description: 'Returns a paginated list of organization members that belong to this group',
    })
    .input(
      type({
        realm: type('string'),
        'org-id': type('string'),
        'group-id': type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(type(MemberRepresentationSchema).array()),
  putAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserId: oc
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
      type({
        realm: type('string'),
        'org-id': type('string'),
        'group-id': type('string'),
        userId: type('string'),
      }),
    ),
  deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserId: oc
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
      type({
        realm: type('string'),
        'org-id': type('string'),
        'group-id': type('string'),
        userId: type('string'),
      }),
    ),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappings: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/role-mappings',
      tags: ['Role Mapper'],
      summary: 'Get role mappings',
    })
    .input(type({ realm: type('string'), 'org-id': type('string'), 'group-id': type('string') }))
    .output(MappingsRepresentationSchema),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/role-mappings/clients/{client-id}',
      tags: ['Client Role Mappings'],
      summary: 'Get client-level role mappings for the user or group, and the app',
    })
    .input(
      type({
        realm: type('string'),
        'org-id': type('string'),
        'group-id': type('string'),
        'client-id': type('string'),
      }),
    )
    .output(type(RoleRepresentationSchema).array()),
  postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientId: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/role-mappings/clients/{client-id}',
      tags: ['Client Role Mappings'],
      summary: 'Add client-level roles to the user or group role mapping',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        'org-id': type('string'),
        'group-id': type('string'),
        'client-id': type('string'),
      }),
    ),
  deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/role-mappings/clients/{client-id}',
      tags: ['Client Role Mappings'],
      summary: 'Delete client-level roles from user or group role mapping',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        'org-id': type('string'),
        'group-id': type('string'),
        'client-id': type('string'),
      }),
    ),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdAvailable: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/role-mappings/clients/{client-id}/available',
      tags: ['Client Role Mappings'],
      summary: 'Get available client-level roles that can be mapped to the user or group',
    })
    .input(
      type({
        realm: type('string'),
        'org-id': type('string'),
        'group-id': type('string'),
        'client-id': type('string'),
      }),
    )
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdComposite: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/role-mappings/clients/{client-id}/composite',
      tags: ['Client Role Mappings'],
      summary: 'Get effective client-level role mappings This recurses any composite roles',
    })
    .input(
      type({
        realm: type('string'),
        'org-id': type('string'),
        'group-id': type('string'),
        'client-id': type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealm: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/role-mappings/realm',
      tags: ['Role Mapper'],
      summary: 'Get realm-level role mappings',
    })
    .input(type({ realm: type('string'), 'org-id': type('string'), 'group-id': type('string') }))
    .output(type(RoleRepresentationSchema).array()),
  postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealm: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/role-mappings/realm',
      tags: ['Role Mapper'],
      summary: 'Add realm-level role mappings to the user',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'org-id': type('string'), 'group-id': type('string') })),
  deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealm: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/role-mappings/realm',
      tags: ['Role Mapper'],
      summary: 'Delete realm-level role mappings',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'org-id': type('string'), 'group-id': type('string') })),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmAvailable: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/role-mappings/realm/available',
      tags: ['Role Mapper'],
      summary: 'Get realm-level roles that can be mapped',
    })
    .input(type({ realm: type('string'), 'org-id': type('string'), 'group-id': type('string') }))
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmComposite: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}/groups/{group-id}/role-mappings/realm/composite',
      tags: ['Role Mapper'],
      summary:
        'Get effective realm-level role mappings This will recurse all composite roles to get the result.',
    })
    .input(
      type({
        realm: type('string'),
        'org-id': type('string'),
        'group-id': type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmOrganizationsOrgIdIdentityProviders: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}/identity-providers',
      tags: ['Organizations'],
      summary: 'Returns all identity providers associated with the organization',
    })
    .input(type({ realm: type('string'), 'org-id': type('string') }))
    .output(type(IdentityProviderRepresentationSchema).array()),
  postAdminRealmsRealmOrganizationsOrgIdIdentityProviders: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/organizations/{org-id}/identity-providers',
      tags: ['Organizations'],
      summary: 'Adds the identity provider with the specified id to the organization',
      description:
        'Adds, or associates, an existing identity provider with the organization. If no identity provider is found, or if it is already associated with the organization, an error response is returned',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'org-id': type('string') })),
  getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAlias: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}/identity-providers/{alias}',
      tags: ['Organizations'],
      summary:
        'Returns the identity provider associated with the organization that has the specified alias',
      description:
        'Searches for an identity provider with the given alias. If one is found and is associated with the organization, it is returned. Otherwise, an error response with status NOT_FOUND is returned',
    })
    .input(type({ realm: type('string'), 'org-id': type('string'), alias: type('string') }))
    .output(IdentityProviderRepresentationSchema),
  putAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAlias: oc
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
      type({
        realm: type('string'),
        'org-id': type('string'),
        alias: type('string'),
        'organizationId?': type('string'),
        'autoMembership?': type('boolean'),
        'membershipType?': type('string'),
      }),
    ),
  deleteAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAlias: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/organizations/{org-id}/identity-providers/{alias}',
      tags: ['Organizations'],
      summary: 'Removes the identity provider with the specified alias from the organization',
      description:
        'Breaks the association between the identity provider and the organization. The provider itself is not deleted. If no provider is found, or if it is not currently associated with the org, an error response is returned',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'org-id': type('string'), alias: type('string') })),
  getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasGroups: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}/identity-providers/{alias}/groups',
      tags: ['Organizations'],
      summary: 'Returns organization groups for the identity provider',
      description:
        'Returns organization groups that can be used in identity provider mappers. Only returns groups if the identity provider is associated with the organization.',
    })
    .input(
      type({
        realm: type('string'),
        'org-id': type('string'),
        alias: type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'q?': type('string'),
        'search?': type('string'),
        'subGroupsCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(GroupRepresentationSchema).array()),
  getAdminRealmsRealmOrganizationsOrgIdInvitations: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}/invitations',
      tags: ['Organizations'],
      summary: 'Get invitations for the organization',
      successDescription: 'Success',
    })
    .input(
      type({
        realm: type('string'),
        'org-id': type('string'),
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
        'status?': type('string'),
      }),
    )
    .output(type(OrganizationInvitationRepresentationSchema).array()),
  getAdminRealmsRealmOrganizationsOrgIdInvitationsId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}/invitations/{id}',
      tags: ['Organizations'],
      summary: 'Get invitation by ID',
      successDescription: 'Success',
    })
    .input(type({ realm: type('string'), 'org-id': type('string'), id: type('string') }))
    .output(OrganizationInvitationRepresentationSchema),
  deleteAdminRealmsRealmOrganizationsOrgIdInvitationsId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/organizations/{org-id}/invitations/{id}',
      tags: ['Organizations'],
      summary: 'Delete an invitation',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'org-id': type('string'), id: type('string') })),
  postAdminRealmsRealmOrganizationsOrgIdInvitationsIdResend: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/organizations/{org-id}/invitations/{id}/resend',
      tags: ['Organizations'],
      summary: 'Resend an invitation',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'org-id': type('string'), id: type('string') })),
  getAdminRealmsRealmOrganizationsOrgIdMembers: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}/members',
      tags: ['Organizations'],
      summary:
        'Returns a paginated list of organization members filtered according to the specified parameters',
    })
    .input(
      type({
        realm: type('string'),
        'org-id': type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'membershipType?': type('string'),
        'search?': type('string'),
      }),
    )
    .output(type(MemberRepresentationSchema).array()),
  postAdminRealmsRealmOrganizationsOrgIdMembers: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/organizations/{org-id}/members',
      tags: ['Organizations'],
      summary: 'Adds the user with the specified id as a member of the organization',
      description:
        'Adds, or associates, an existing user with the organization. If no user is found, or if it is already associated with the organization, an error response is returned',
      successStatus: 201,
    })
    .input(type({ realm: type('string'), 'org-id': type('string') })),
  getAdminRealmsRealmOrganizationsOrgIdMembersCount: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}/members/count',
      tags: ['Organizations'],
      summary: 'Returns number of members in the organization.',
    })
    .input(type({ realm: type('string'), 'org-id': type('string') }))
    .output(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ),
  postAdminRealmsRealmOrganizationsOrgIdMembersInviteExistingUser: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/organizations/{org-id}/members/invite-existing-user',
      tags: ['Organizations'],
      summary: 'Invites an existing user to the organization, using the specified user id',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'org-id': type('string') })),
  postAdminRealmsRealmOrganizationsOrgIdMembersInviteUser: oc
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
    .input(type({ realm: type('string'), 'org-id': type('string'), 'client_id?': type('string') })),
  getAdminRealmsRealmOrganizationsOrgIdMembersMemberId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}/members/{member-id}',
      tags: ['Organizations'],
      summary: 'Returns the member of the organization with the specified id',
      description:
        'Searches for auser with the given id. If one is found, and is currently a member of the organization, returns it. Otherwise,an error response with status NOT_FOUND is returned',
    })
    .input(type({ realm: type('string'), 'org-id': type('string'), 'member-id': type('string') }))
    .output(MemberRepresentationSchema),
  deleteAdminRealmsRealmOrganizationsOrgIdMembersMemberId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/organizations/{org-id}/members/{member-id}',
      tags: ['Organizations'],
      summary: 'Removes the user with the specified id from the organization',
      description:
        'Breaks the association between the user and organization. The user itself is deleted in case the membership is managed, otherwise the user is not deleted. If no user is found, or if they are not a member of the organization, an error response is returned',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'org-id': type('string'), 'member-id': type('string') })),
  getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdGroups: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}/members/{member-id}/groups',
      tags: ['Organizations'],
      summary: 'Returns the organization group memberships for a member with the specified id',
      description:
        'Searches for auser with the given id. If one is found, and is currently a member of the organization, returns the groups from the organizationwhere the user is member of. Otherwise, an error response with status NOT_FOUND is returned',
    })
    .input(
      type({
        realm: type('string'),
        'org-id': type('string'),
        'member-id': type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(type(GroupRepresentationSchema).array()),
  putAdminRealmsRealmOrganizationsOrgIdMembersMemberIdMembershipType: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/organizations/{org-id}/members/{member-id}/membership-type',
      tags: ['Organizations'],
      summary: 'Updates the membership type of the member with the specified id',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'org-id': type('string'), 'member-id': type('string') })),
  getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdOrganizations: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/organizations/{org-id}/members/{member-id}/organizations',
      tags: ['Organizations'],
      summary: 'Returns the organizations associated with the user that has the specified id',
    })
    .input(
      type({
        realm: type('string'),
        'org-id': type('string'),
        'member-id': type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(OrganizationRepresentationSchema).array()),
  postAdminRealmsRealmPartialExport: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/partial-export',
      tags: ['Realms Admin'],
      summary: 'Partial export of existing realm into a JSON file.',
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
    .output(RealmRepresentationSchema),
  postAdminRealmsRealmPartialImport: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/partialImport',
      tags: ['Realms Admin'],
      summary: 'Partial import from a JSON file to an existing realm.',
    })
    .input(type({ realm: type('string') }))
    .output(type({})),
  postAdminRealmsRealmPushRevocation: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/push-revocation',
      tags: ['Realms Admin'],
      summary:
        "Push the realm's revocation policy to any client that has an admin url associated with it.",
    })
    .input(type({ realm: type('string') }))
    .output(GlobalRequestResultSchema),
  getAdminRealmsRealmRoles: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/roles',
      tags: ['Roles'],
      summary: 'Get all roles for the realm or client',
    })
    .input(
      type({
        realm: type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(type(RoleRepresentationSchema).array()),
  postAdminRealmsRealmRoles: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/roles',
      tags: ['Roles'],
      summary: 'Create a new role for the realm or client',
      successStatus: 201,
    })
    .input(
      type({
        realm: type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'scopeParamRequired?': type('boolean'),
        'composite?': type('boolean'),
        'composites?': CompositesSchema,
        'clientRole?': type('boolean'),
        'containerId?': type('string'),
        'attributes?': type({ '[string]': 'string[]' }),
      }),
    ),
  getAdminRealmsRealmRolesByIdRoleId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/roles-by-id/{role-id}',
      tags: ['Roles (by ID)'],
      summary: "Get a specific role's representation",
    })
    .input(type({ realm: type('string'), 'role-id': type('string') }))
    .output(RoleRepresentationSchema),
  putAdminRealmsRealmRolesByIdRoleId: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/roles-by-id/{role-id}',
      tags: ['Roles (by ID)'],
      summary: 'Update the role',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        'role-id': type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'scopeParamRequired?': type('boolean'),
        'composite?': type('boolean'),
        'composites?': CompositesSchema,
        'clientRole?': type('boolean'),
        'containerId?': type('string'),
        'attributes?': type({ '[string]': 'string[]' }),
      }),
    ),
  deleteAdminRealmsRealmRolesByIdRoleId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/roles-by-id/{role-id}',
      tags: ['Roles (by ID)'],
      summary: 'Delete the role',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'role-id': type('string') })),
  getAdminRealmsRealmRolesByIdRoleIdComposites: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/roles-by-id/{role-id}/composites',
      tags: ['Roles (by ID)'],
      summary:
        "Get role's children Returns a set of role's children provided the role is a composite.",
    })
    .input(
      type({
        realm: type('string'),
        'role-id': type('string'),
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
    .output(type(RoleRepresentationSchema).array()),
  postAdminRealmsRealmRolesByIdRoleIdComposites: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/roles-by-id/{role-id}/composites',
      tags: ['Roles (by ID)'],
      summary: 'Make the role a composite role by associating some child roles',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'role-id': type('string') })),
  deleteAdminRealmsRealmRolesByIdRoleIdComposites: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/roles-by-id/{role-id}/composites',
      tags: ['Roles (by ID)'],
      summary: "Remove a set of roles from the role's composite",
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'role-id': type('string') })),
  getAdminRealmsRealmRolesByIdRoleIdCompositesClientsClientUuid: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/roles-by-id/{role-id}/composites/clients/{clientUuid}',
      tags: ['Roles (by ID)'],
      summary: "Get client-level roles for the client that are in the role's composite",
    })
    .input(type({ realm: type('string'), clientUuid: type('string'), 'role-id': type('string') }))
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmRolesByIdRoleIdCompositesRealm: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/roles-by-id/{role-id}/composites/realm',
      tags: ['Roles (by ID)'],
      summary: "Get realm-level roles that are in the role's composite",
    })
    .input(type({ realm: type('string'), 'role-id': type('string') }))
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmRolesByIdRoleIdManagementPermissions: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/roles-by-id/{role-id}/management/permissions',
      tags: ['Roles (by ID)'],
      summary:
        'Return object stating whether role Authorization permissions have been initialized or not and a reference',
    })
    .input(type({ realm: type('string'), 'role-id': type('string') }))
    .output(ManagementPermissionReferenceSchema),
  putAdminRealmsRealmRolesByIdRoleIdManagementPermissions: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/roles-by-id/{role-id}/management/permissions',
      tags: ['Roles (by ID)'],
      summary:
        'Return object stating whether role Authorization permissions have been initialized or not and a reference',
    })
    .input(
      type({
        realm: type('string'),
        'role-id': type('string'),
        'enabled?': type('boolean'),
        'resource?': type('string'),
        'scopePermissions?': type({ '[string]': 'string' }),
      }),
    )
    .output(ManagementPermissionReferenceSchema),
  getAdminRealmsRealmRolesRoleName: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/roles/{role-name}',
      tags: ['Roles'],
      summary: 'Get a role by name',
    })
    .input(type({ realm: type('string'), 'role-name': type('string') }))
    .output(RoleRepresentationSchema),
  putAdminRealmsRealmRolesRoleName: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/roles/{role-name}',
      tags: ['Roles'],
      summary: 'Update a role by name',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        'role-name': type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'scopeParamRequired?': type('boolean'),
        'composite?': type('boolean'),
        'composites?': CompositesSchema,
        'clientRole?': type('boolean'),
        'containerId?': type('string'),
        'attributes?': type({ '[string]': 'string[]' }),
      }),
    ),
  deleteAdminRealmsRealmRolesRoleName: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/roles/{role-name}',
      tags: ['Roles'],
      summary: 'Delete a role by name',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'role-name': type('string') })),
  getAdminRealmsRealmRolesRoleNameComposites: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/roles/{role-name}/composites',
      tags: ['Roles'],
      summary: 'Get composites of the role',
    })
    .input(type({ realm: type('string'), 'role-name': type('string') }))
    .output(type(RoleRepresentationSchema).array()),
  postAdminRealmsRealmRolesRoleNameComposites: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/roles/{role-name}/composites',
      tags: ['Roles'],
      summary: 'Add a composite to the role',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'role-name': type('string') })),
  deleteAdminRealmsRealmRolesRoleNameComposites: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/roles/{role-name}/composites',
      tags: ['Roles'],
      summary: "Remove roles from the role's composite",
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'role-name': type('string') })),
  getAdminRealmsRealmRolesRoleNameCompositesClientsTargetClientUuid: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/roles/{role-name}/composites/clients/{targetClientUuid}',
      tags: ['Roles'],
      summary: "Get client-level roles for the client that are in the role's composite",
    })
    .input(
      type({
        realm: type('string'),
        'role-name': type('string'),
        targetClientUuid: type('string'),
      }),
    )
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmRolesRoleNameCompositesRealm: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/roles/{role-name}/composites/realm',
      tags: ['Roles'],
      summary: "Get realm-level roles of the role's composite",
    })
    .input(type({ realm: type('string'), 'role-name': type('string') }))
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmRolesRoleNameGroups: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/roles/{role-name}/groups',
      tags: ['Roles'],
      summary: 'Returns a stream of groups that have the specified role name',
    })
    .input(
      type({
        realm: type('string'),
        'role-name': type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(type(GroupRepresentationSchema).array()),
  getAdminRealmsRealmRolesRoleNameManagementPermissions: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/roles/{role-name}/management/permissions',
      tags: ['Roles'],
      summary:
        'Return object stating whether role Authorization permissions have been initialized or not and a reference',
    })
    .input(type({ realm: type('string'), 'role-name': type('string') }))
    .output(ManagementPermissionReferenceSchema),
  putAdminRealmsRealmRolesRoleNameManagementPermissions: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/roles/{role-name}/management/permissions',
      tags: ['Roles'],
      summary:
        'Return object stating whether role Authorization permissions have been initialized or not and a reference',
    })
    .input(
      type({
        realm: type('string'),
        'role-name': type('string'),
        'enabled?': type('boolean'),
        'resource?': type('string'),
        'scopePermissions?': type({ '[string]': 'string' }),
      }),
    )
    .output(ManagementPermissionReferenceSchema),
  getAdminRealmsRealmRolesRoleNameUsers: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/roles/{role-name}/users',
      tags: ['Roles'],
      summary: 'Returns a stream of users that have the specified role name.',
    })
    .input(
      type({
        realm: type('string'),
        'role-name': type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(type(UserRepresentationSchema).array()),
  deleteAdminRealmsRealmSessionsSession: oc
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
      type({
        realm: type('string'),
        session: type('string'),
        'isOffline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  postAdminRealmsRealmTestSMTPConnection: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/testSMTPConnection',
      tags: ['Realms Admin'],
      summary: 'Test SMTP connection with current logged in user',
      deprecated: true,
      successStatus: 204,
    })
    .input(type({ realm: type('string') })),
  getAdminRealmsRealmUsers: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/users',
      tags: ['Users'],
      summary: 'Get users Returns a stream of users, filtered according to query parameters.',
      description:
        "Returns a stream of users. Note that the 'credentials' field in the returned UserRepresentation objects is typically not populated for performance reasons. If specific credential metadata is required, use the dedicated 'GET /admin/realms/{realm}/users/{user-id}/credentials' endpoint.",
    })
    .input(
      type({
        realm: type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'createdAfter?': type('string'),
        'createdBefore?': type('string'),
        'email?': type('string'),
        'emailVerified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'firstName?': type('string'),
        'idpAlias?': type('string'),
        'idpUserId?': type('string'),
        'lastName?': type('string'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'q?': type('string'),
        'search?': type('string'),
        'username?': type('string'),
      }),
    )
    .output(type(UserRepresentationSchema).array()),
  postAdminRealmsRealmUsers: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/users',
      tags: ['Users'],
      summary: 'Create a new user Username must be unique.',
      successStatus: 201,
    })
    .input(
      type({
        realm: type('string'),
        'id?': type('string'),
        'username?': type('string'),
        'firstName?': type('string'),
        'lastName?': type('string'),
        'email?': type('string'),
        'emailVerified?': type('boolean'),
        'attributes?': type({ '[string]': 'string[]' }),
        'userProfileMetadata?': UserProfileMetadataSchema,
        'enabled?': type('boolean'),
        'self?': type('string'),
        'origin?': type('string'),
        'createdTimestamp?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'totp?': type('boolean'),
        'federationLink?': type('string'),
        'serviceAccountClientId?': type('string'),
        'credentials?': type(CredentialRepresentationSchema).array(),
        'disableableCredentialTypes?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'requiredActions?': type('string[]'),
        'federatedIdentities?': type(FederatedIdentityRepresentationSchema).array(),
        'realmRoles?': type('string[]'),
        'clientRoles?': type({ '[string]': 'string[]' }),
        'clientConsents?': type(UserConsentRepresentationSchema).array(),
        'notBefore?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'verifiableCredentials?': type(UserVerifiableCredentialRepresentationSchema).array(),
        'issuedVerifiableCredentials?': type(
          IssuedVerifiableCredentialRepresentationSchema,
        ).array(),
        'applicationRoles?': type({ '[string]': 'string[]' }),
        'socialLinks?': type(SocialLinkRepresentationSchema).array(),
        'groups?': type('string[]'),
        'access?': type({ '[string]': 'boolean' }),
      }),
    ),
  getAdminRealmsRealmUsersManagementPermissions: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/users-management-permissions',
      tags: ['Realms Admin'],
    })
    .input(type({ realm: type('string') }))
    .output(ManagementPermissionReferenceSchema),
  putAdminRealmsRealmUsersManagementPermissions: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/users-management-permissions',
      tags: ['Realms Admin'],
    })
    .input(
      type({
        realm: type('string'),
        'enabled?': type('boolean'),
        'resource?': type('string'),
        'scopePermissions?': type({ '[string]': 'string' }),
      }),
    )
    .output(ManagementPermissionReferenceSchema),
  getAdminRealmsRealmUsersCount: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/users/count',
      tags: ['Users'],
      summary: 'Returns the number of users that match the given criteria.',
      description:
        'It can be called in three different ways. 1. Don’t specify any criteria and pass {@code null}. The number of all users within that realm will be returned. <p> 2. If {@code search} is specified other criteria such as {@code last} will be ignored even though you set them. The {@code search} string will be matched against the first and last name, the username and the email of a user. <p> 3. If {@code search} is unspecified but any of {@code last}, {@code first}, {@code email} or {@code username} those criteria are matched against their respective fields on a user entity. Combined with a logical and.',
    })
    .input(
      type({
        realm: type('string'),
        'createdAfter?': type('string'),
        'createdBefore?': type('string'),
        'email?': type('string'),
        'emailVerified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'firstName?': type('string'),
        'idpAlias?': type('string'),
        'idpUserId?': type('string'),
        'lastName?': type('string'),
        'q?': type('string'),
        'search?': type('string'),
        'username?': type('string'),
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
  getAdminRealmsRealmUsersProfile: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/users/profile',
      tags: ['Users'],
      description: 'Get the configuration for the user profile',
    })
    .input(type({ realm: type('string') }))
    .output(UPConfigSchema),
  putAdminRealmsRealmUsersProfile: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/users/profile',
      tags: ['Users'],
      description: 'Set the configuration for the user profile',
    })
    .input(
      type({
        realm: type('string'),
        'attributes?': type(UPAttributeSchema).array(),
        'groups?': type(UPGroupSchema).array(),
        'unmanagedAttributePolicy?': UnmanagedAttributePolicySchema,
      }),
    )
    .output(UPConfigSchema),
  getAdminRealmsRealmUsersProfileMetadata: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/users/profile/metadata',
      tags: ['Users'],
      description: 'Get the UserProfileMetadata from the configuration',
    })
    .input(type({ realm: type('string') }))
    .output(UserProfileMetadataSchema),
  getAdminRealmsRealmUsersUserId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/users/{user-id}',
      tags: ['Users'],
      summary: 'Get representation of the user',
    })
    .input(
      type({
        realm: type('string'),
        'user-id': type('string'),
        'userProfileMetadata?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(UserRepresentationSchema),
  putAdminRealmsRealmUsersUserId: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/users/{user-id}',
      tags: ['Users'],
      summary: 'Update the user',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        'user-id': type('string'),
        'id?': type('string'),
        'username?': type('string'),
        'firstName?': type('string'),
        'lastName?': type('string'),
        'email?': type('string'),
        'emailVerified?': type('boolean'),
        'attributes?': type({ '[string]': 'string[]' }),
        'userProfileMetadata?': UserProfileMetadataSchema,
        'enabled?': type('boolean'),
        'self?': type('string'),
        'origin?': type('string'),
        'createdTimestamp?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'totp?': type('boolean'),
        'federationLink?': type('string'),
        'serviceAccountClientId?': type('string'),
        'credentials?': type(CredentialRepresentationSchema).array(),
        'disableableCredentialTypes?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'requiredActions?': type('string[]'),
        'federatedIdentities?': type(FederatedIdentityRepresentationSchema).array(),
        'realmRoles?': type('string[]'),
        'clientRoles?': type({ '[string]': 'string[]' }),
        'clientConsents?': type(UserConsentRepresentationSchema).array(),
        'notBefore?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'verifiableCredentials?': type(UserVerifiableCredentialRepresentationSchema).array(),
        'issuedVerifiableCredentials?': type(
          IssuedVerifiableCredentialRepresentationSchema,
        ).array(),
        'applicationRoles?': type({ '[string]': 'string[]' }),
        'socialLinks?': type(SocialLinkRepresentationSchema).array(),
        'groups?': type('string[]'),
        'access?': type({ '[string]': 'boolean' }),
      }),
    ),
  deleteAdminRealmsRealmUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/users/{user-id}',
      tags: ['Users'],
      summary: 'Delete the user',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'user-id': type('string') })),
  getAdminRealmsRealmUsersUserIdConfiguredUserStorageCredentialTypes: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/users/{user-id}/configured-user-storage-credential-types',
      tags: ['Users'],
      summary:
        'Return credential types, which are provided by the user storage where user is stored.',
      description:
        'Returned values can contain for example "password", "otp" etc. This will always return empty list for "local" users, which are not backed by any user storage',
    })
    .input(type({ realm: type('string'), 'user-id': type('string') }))
    .output(type('string[]')),
  getAdminRealmsRealmUsersUserIdConsents: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/users/{user-id}/consents',
      tags: ['Users'],
      summary: 'Get consents granted by the user',
    })
    .input(type({ realm: type('string'), 'user-id': type('string') }))
    .output(type(type({ '[string]': 'unknown' })).array()),
  deleteAdminRealmsRealmUsersUserIdConsentsClient: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/users/{user-id}/consents/{client}',
      tags: ['Users'],
      summary: 'Revoke consent and offline tokens for particular client from user',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'user-id': type('string'), client: type('string') })),
  getAdminRealmsRealmUsersUserIdCredentials: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/users/{user-id}/credentials',
      tags: ['Users'],
    })
    .input(type({ realm: type('string'), 'user-id': type('string') }))
    .output(type(CredentialRepresentationSchema).array()),
  deleteAdminRealmsRealmUsersUserIdCredentialsCredentialId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/users/{user-id}/credentials/{credentialId}',
      tags: ['Users'],
      summary: 'Remove a credential for a user',
      successStatus: 204,
    })
    .input(
      type({ realm: type('string'), 'user-id': type('string'), credentialId: type('string') }),
    ),
  postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveAfterNewPreviousCredentialId: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/users/{user-id}/credentials/{credentialId}/moveAfter/{newPreviousCredentialId}',
      tags: ['Users'],
      summary: 'Move a credential to a position behind another credential',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        'user-id': type('string'),
        credentialId: type('string'),
        newPreviousCredentialId: type('string'),
      }),
    ),
  postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveToFirst: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/users/{user-id}/credentials/{credentialId}/moveToFirst',
      tags: ['Users'],
      summary: 'Move a credential to a first position in the credentials list of the user',
      successStatus: 204,
    })
    .input(
      type({ realm: type('string'), 'user-id': type('string'), credentialId: type('string') }),
    ),
  putAdminRealmsRealmUsersUserIdCredentialsCredentialIdUserLabel: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/users/{user-id}/credentials/{credentialId}/userLabel',
      tags: ['Users'],
      summary: 'Update a credential label for a user',
      successStatus: 204,
    })
    .input(
      type({ realm: type('string'), 'user-id': type('string'), credentialId: type('string') }),
    ),
  putAdminRealmsRealmUsersUserIdDisableCredentialTypes: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/users/{user-id}/disable-credential-types',
      tags: ['Users'],
      summary: 'Disable all credentials for a user of a specific type',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'user-id': type('string') })),
  putAdminRealmsRealmUsersUserIdExecuteActionsEmail: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/users/{user-id}/execute-actions-email',
      tags: ['Users'],
      summary:
        'Send an email to the user with a link they can click to execute particular actions.',
      description:
        'An email contains a link the user can click to perform a set of required actions. The redirectUri and clientId parameters are optional. If no redirect is given, then there will be no link back to click after actions have completed. Redirect uri must be a valid uri for the particular clientId.',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        'user-id': type('string'),
        'client_id?': type('string'),
        'lifespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'redirect_uri?': type('string'),
      }),
    ),
  getAdminRealmsRealmUsersUserIdFederatedIdentity: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/users/{user-id}/federated-identity',
      tags: ['Users'],
      summary: 'Get social logins associated with the user',
    })
    .input(type({ realm: type('string'), 'user-id': type('string') }))
    .output(type(FederatedIdentityRepresentationSchema).array()),
  postAdminRealmsRealmUsersUserIdFederatedIdentityProvider: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/users/{user-id}/federated-identity/{provider}',
      tags: ['Users'],
      summary: 'Add a social login provider to the user',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        'user-id': type('string'),
        provider: type('string'),
        'identityProvider?': type('string'),
        'userId?': type('string'),
        'userName?': type('string'),
      }),
    ),
  deleteAdminRealmsRealmUsersUserIdFederatedIdentityProvider: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/users/{user-id}/federated-identity/{provider}',
      tags: ['Users'],
      summary: 'Remove a social login provider from user',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'user-id': type('string'), provider: type('string') })),
  getAdminRealmsRealmUsersUserIdGroups: oc
    .route({ method: 'GET', path: '/admin/realms/{realm}/users/{user-id}/groups', tags: ['Users'] })
    .input(
      type({
        realm: type('string'),
        'user-id': type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .output(type(GroupRepresentationSchema).array()),
  getAdminRealmsRealmUsersUserIdGroupsCount: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/users/{user-id}/groups/count',
      tags: ['Users'],
    })
    .input(type({ realm: type('string'), 'user-id': type('string'), 'search?': type('string') }))
    .output(
      type({
        '[string]': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  putAdminRealmsRealmUsersUserIdGroupsGroupId: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/users/{user-id}/groups/{groupId}',
      tags: ['Users'],
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'user-id': type('string'), groupId: type('string') })),
  deleteAdminRealmsRealmUsersUserIdGroupsGroupId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/users/{user-id}/groups/{groupId}',
      tags: ['Users'],
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'user-id': type('string'), groupId: type('string') })),
  postAdminRealmsRealmUsersUserIdImpersonation: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/users/{user-id}/impersonation',
      tags: ['Users'],
      summary: 'Impersonate the user',
    })
    .input(type({ realm: type('string'), 'user-id': type('string') }))
    .output(type({ '[string]': 'unknown' })),
  postAdminRealmsRealmUsersUserIdLogout: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/users/{user-id}/logout',
      tags: ['Users'],
      summary:
        'Remove all user sessions associated with the user Also send notification to all clients that have an admin URL to invalidate the sessions for the particular user.',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'user-id': type('string') })),
  getAdminRealmsRealmUsersUserIdOfflineSessionsClientUuid: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/users/{user-id}/offline-sessions/{clientUuid}',
      tags: ['Users'],
      summary: 'Get offline sessions associated with the user and client',
    })
    .input(type({ realm: type('string'), 'user-id': type('string'), clientUuid: type('string') }))
    .output(type(UserSessionRepresentationSchema).array()),
  putAdminRealmsRealmUsersUserIdResetPassword: oc
    .route({
      method: 'PUT',
      path: '/admin/realms/{realm}/users/{user-id}/reset-password',
      tags: ['Users'],
      summary: 'Set up a new password for the user.',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        'user-id': type('string'),
        'id?': type('string'),
        'type?': type('string'),
        'userLabel?': type('string'),
        'createdDate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'secretData?': type('string'),
        'credentialData?': type('string'),
        'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'value?': type('string'),
        'temporary?': type('boolean'),
        'device?': type('string'),
        'hashedSaltedValue?': type('string'),
        'salt?': type('string'),
        'hashIterations?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'counter?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'algorithm?': type('string'),
        'digits?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'period?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'config?': MultivaluedHashMapStringStringSchema,
        'federationLink?': type('string'),
      }),
    ),
  putAdminRealmsRealmUsersUserIdResetPasswordEmail: oc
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
      type({
        realm: type('string'),
        'user-id': type('string'),
        'client_id?': type('string'),
        'redirect_uri?': type('string'),
      }),
    ),
  getAdminRealmsRealmUsersUserIdRoleMappings: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/users/{user-id}/role-mappings',
      tags: ['Role Mapper'],
      summary: 'Get role mappings',
    })
    .input(type({ realm: type('string'), 'user-id': type('string') }))
    .output(MappingsRepresentationSchema),
  getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/users/{user-id}/role-mappings/clients/{client-id}',
      tags: ['Client Role Mappings'],
      summary: 'Get client-level role mappings for the user or group, and the app',
    })
    .input(type({ realm: type('string'), 'user-id': type('string'), 'client-id': type('string') }))
    .output(type(RoleRepresentationSchema).array()),
  postAdminRealmsRealmUsersUserIdRoleMappingsClientsClientId: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/users/{user-id}/role-mappings/clients/{client-id}',
      tags: ['Client Role Mappings'],
      summary: 'Add client-level roles to the user or group role mapping',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'user-id': type('string'), 'client-id': type('string') })),
  deleteAdminRealmsRealmUsersUserIdRoleMappingsClientsClientId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/users/{user-id}/role-mappings/clients/{client-id}',
      tags: ['Client Role Mappings'],
      summary: 'Delete client-level roles from user or group role mapping',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'user-id': type('string'), 'client-id': type('string') })),
  getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdAvailable: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/users/{user-id}/role-mappings/clients/{client-id}/available',
      tags: ['Client Role Mappings'],
      summary: 'Get available client-level roles that can be mapped to the user or group',
    })
    .input(type({ realm: type('string'), 'user-id': type('string'), 'client-id': type('string') }))
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdComposite: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/users/{user-id}/role-mappings/clients/{client-id}/composite',
      tags: ['Client Role Mappings'],
      summary: 'Get effective client-level role mappings This recurses any composite roles',
    })
    .input(
      type({
        realm: type('string'),
        'user-id': type('string'),
        'client-id': type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmUsersUserIdRoleMappingsRealm: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/users/{user-id}/role-mappings/realm',
      tags: ['Role Mapper'],
      summary: 'Get realm-level role mappings',
    })
    .input(type({ realm: type('string'), 'user-id': type('string') }))
    .output(type(RoleRepresentationSchema).array()),
  postAdminRealmsRealmUsersUserIdRoleMappingsRealm: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/users/{user-id}/role-mappings/realm',
      tags: ['Role Mapper'],
      summary: 'Add realm-level role mappings to the user',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'user-id': type('string') })),
  deleteAdminRealmsRealmUsersUserIdRoleMappingsRealm: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/users/{user-id}/role-mappings/realm',
      tags: ['Role Mapper'],
      summary: 'Delete realm-level role mappings',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'user-id': type('string') })),
  getAdminRealmsRealmUsersUserIdRoleMappingsRealmAvailable: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/users/{user-id}/role-mappings/realm/available',
      tags: ['Role Mapper'],
      summary: 'Get realm-level roles that can be mapped',
    })
    .input(type({ realm: type('string'), 'user-id': type('string') }))
    .output(type(RoleRepresentationSchema).array()),
  getAdminRealmsRealmUsersUserIdRoleMappingsRealmComposite: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/users/{user-id}/role-mappings/realm/composite',
      tags: ['Role Mapper'],
      summary:
        'Get effective realm-level role mappings This will recurse all composite roles to get the result.',
    })
    .input(
      type({
        realm: type('string'),
        'user-id': type('string'),
        'briefRepresentation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(RoleRepresentationSchema).array()),
  putAdminRealmsRealmUsersUserIdSendVerifyEmail: oc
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
      type({
        realm: type('string'),
        'user-id': type('string'),
        'client_id?': type('string'),
        'lifespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'redirect_uri?': type('string'),
      }),
    ),
  getAdminRealmsRealmUsersUserIdSessions: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/users/{user-id}/sessions',
      tags: ['Users'],
      summary: 'Get sessions associated with the user',
    })
    .input(type({ realm: type('string'), 'user-id': type('string') }))
    .output(type(UserSessionRepresentationSchema).array()),
  getAdminRealmsRealmUsersUserIdUnmanagedAttributes: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/users/{user-id}/unmanagedAttributes',
      tags: ['Users'],
    })
    .input(type({ realm: type('string'), 'user-id': type('string') }))
    .output(type({ '[string]': 'string[]' })),
  getAdminRealmsRealmWorkflows: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/workflows',
      tags: ['Workflows'],
      summary: 'List workflows',
      description: 'List workflows filtered by name and paginated using first and max parameters.',
    })
    .input(
      type({
        realm: type('string'),
        'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .output(WorkflowRepresentationSchema),
  postAdminRealmsRealmWorkflows: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/workflows',
      tags: ['Workflows'],
      summary: 'Create workflow',
      description: 'Create a new workflow from the provided representation.',
      successStatus: 201,
    })
    .input(
      type({
        realm: type('string'),
        'id?': type('string'),
        'name?': type('string'),
        'enabled?': type('boolean'),
        'on?': type('string'),
        'schedule?': WorkflowScheduleRepresentationSchema,
        'concurrency?': WorkflowConcurrencyRepresentationSchema,
        'if?': type('string'),
        'steps?': type(WorkflowStepRepresentationSchema).array(),
        'state?': WorkflowStateRepresentationSchema,
        'with?': MultivaluedHashMapStringStringSchema,
        'cancelInProgress?': type('string'),
        'restartInProgress?': type('string'),
      }),
    ),
  postAdminRealmsRealmWorkflowsMigrate: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/workflows/migrate',
      tags: ['Workflows'],
      summary: 'Migrate scheduled resources from one step to another',
      description:
        'Migrate scheduled resources from one step to another step in the same or in a different workflow.',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), 'from?': type('string'), 'to?': type('string') })),
  getAdminRealmsRealmWorkflowsScheduledResourceId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/workflows/scheduled/{resource-id}',
      tags: ['Workflows'],
      summary: 'List scheduled workflows for resource',
      description: 'Return workflows that have scheduled steps for the given resource identifier.',
    })
    .input(type({ realm: type('string'), 'resource-id': type('string') }))
    .output(WorkflowRepresentationSchema),
  getAdminRealmsRealmWorkflowsId: oc
    .route({
      method: 'GET',
      path: '/admin/realms/{realm}/workflows/{id}',
      tags: ['Workflows'],
      summary: 'Get workflow',
      description:
        'Get the workflow representation. Optionally exclude the workflow id from the response.',
    })
    .input(
      type({
        realm: type('string'),
        id: type('string'),
        'includeId?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(WorkflowRepresentationSchema),
  putAdminRealmsRealmWorkflowsId: oc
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
      type({
        realm: type('string'),
        id: type('string'),
        'name?': type('string'),
        'enabled?': type('boolean'),
        'on?': type('string'),
        'schedule?': WorkflowScheduleRepresentationSchema,
        'concurrency?': WorkflowConcurrencyRepresentationSchema,
        'if?': type('string'),
        'steps?': type(WorkflowStepRepresentationSchema).array(),
        'state?': WorkflowStateRepresentationSchema,
        'with?': MultivaluedHashMapStringStringSchema,
        'cancelInProgress?': type('string'),
        'restartInProgress?': type('string'),
      }),
    ),
  deleteAdminRealmsRealmWorkflowsId: oc
    .route({
      method: 'DELETE',
      path: '/admin/realms/{realm}/workflows/{id}',
      tags: ['Workflows'],
      summary: 'Delete workflow',
      description: 'Delete the workflow and its configuration.',
      successStatus: 204,
    })
    .input(type({ realm: type('string'), id: type('string') })),
  postAdminRealmsRealmWorkflowsIdActivateTypeResourceId: oc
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
      type({
        realm: type('string'),
        id: type('string'),
        resourceId: type('string'),
        type: type({}),
        'notBefore?': type('string'),
      }),
    ),
  postAdminRealmsRealmWorkflowsIdDeactivateTypeResourceId: oc
    .route({
      method: 'POST',
      path: '/admin/realms/{realm}/workflows/{id}/deactivate/{type}/{resourceId}',
      tags: ['Workflows'],
      summary: 'Deactivate workflow for resource',
      description: 'Deactivate the workflow for the given resource type and identifier.',
      successStatus: 204,
    })
    .input(
      type({
        realm: type('string'),
        id: type('string'),
        resourceId: type('string'),
        type: type({}),
      }),
    ),
}
