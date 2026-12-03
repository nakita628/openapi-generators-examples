import { type, scope } from 'arktype'

export const LogicSchema = type("'POSITIVE' | 'NEGATIVE'")

export type LogicSchema = typeof LogicSchema.infer

export const DecisionStrategySchema = type("'AFFIRMATIVE' | 'UNANIMOUS' | 'CONSENSUS'")

export type DecisionStrategySchema = typeof DecisionStrategySchema.infer

export const ResourceOwnerRepresentationSchema = type({ 'id?': 'string', 'name?': 'string' })

export type ResourceOwnerRepresentationSchema = typeof ResourceOwnerRepresentationSchema.infer

export const ResourceRepresentationSchema = scope({
  ResourceOwnerRepresentationSchema: ResourceOwnerRepresentationSchema,
  LogicSchema: LogicSchema,
  DecisionStrategySchema: DecisionStrategySchema,
  ScopeRepresentationSchema: {
    'id?': 'string',
    'name?': 'string',
    'iconUri?': 'string',
    'policies?': 'PolicyRepresentationSchema[]',
    'resources?': 'ResourceRepresentationSchema[]',
    'displayName?': 'string',
  },
  ResourceRepresentationSchema: {
    '_id?': 'string',
    'name?': 'string',
    'uris?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'type?': 'string',
    'scopes?': [
      'ScopeRepresentationSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
    'icon_uri?': 'string',
    'owner?': 'ResourceOwnerRepresentationSchema',
    'ownerManagedAccess?': 'boolean',
    'displayName?': 'string',
    'attributes?': { '[string]': 'string[]' },
    'uri?': 'string',
    'scopesUma?': [
      'ScopeRepresentationSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
  },
  PolicyRepresentationSchema: {
    'id?': 'string',
    'name?': 'string',
    'description?': 'string',
    'type?': 'string',
    'policies?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'resources?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'scopes?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'logic?': 'LogicSchema',
    'decisionStrategy?': 'DecisionStrategySchema',
    'owner?': 'string',
    'resourceType?': 'string',
    'resourcesData?': [
      'ResourceRepresentationSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
    'scopesData?': [
      'ScopeRepresentationSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
    'config?': { '[string]': 'string' },
  },
}).export().ResourceRepresentationSchema

export type ResourceRepresentationSchema = typeof ResourceRepresentationSchema.infer

export const ScopeRepresentationSchema = scope({
  ResourceOwnerRepresentationSchema: ResourceOwnerRepresentationSchema,
  LogicSchema: LogicSchema,
  DecisionStrategySchema: DecisionStrategySchema,
  ScopeRepresentationSchema: {
    'id?': 'string',
    'name?': 'string',
    'iconUri?': 'string',
    'policies?': 'PolicyRepresentationSchema[]',
    'resources?': 'ResourceRepresentationSchema[]',
    'displayName?': 'string',
  },
  ResourceRepresentationSchema: {
    '_id?': 'string',
    'name?': 'string',
    'uris?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'type?': 'string',
    'scopes?': [
      'ScopeRepresentationSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
    'icon_uri?': 'string',
    'owner?': 'ResourceOwnerRepresentationSchema',
    'ownerManagedAccess?': 'boolean',
    'displayName?': 'string',
    'attributes?': { '[string]': 'string[]' },
    'uri?': 'string',
    'scopesUma?': [
      'ScopeRepresentationSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
  },
  PolicyRepresentationSchema: {
    'id?': 'string',
    'name?': 'string',
    'description?': 'string',
    'type?': 'string',
    'policies?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'resources?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'scopes?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'logic?': 'LogicSchema',
    'decisionStrategy?': 'DecisionStrategySchema',
    'owner?': 'string',
    'resourceType?': 'string',
    'resourcesData?': [
      'ResourceRepresentationSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
    'scopesData?': [
      'ScopeRepresentationSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
    'config?': { '[string]': 'string' },
  },
}).export().ScopeRepresentationSchema

export type ScopeRepresentationSchema = typeof ScopeRepresentationSchema.infer

export const PolicyRepresentationSchema = scope({
  ResourceOwnerRepresentationSchema: ResourceOwnerRepresentationSchema,
  LogicSchema: LogicSchema,
  DecisionStrategySchema: DecisionStrategySchema,
  ScopeRepresentationSchema: {
    'id?': 'string',
    'name?': 'string',
    'iconUri?': 'string',
    'policies?': 'PolicyRepresentationSchema[]',
    'resources?': 'ResourceRepresentationSchema[]',
    'displayName?': 'string',
  },
  ResourceRepresentationSchema: {
    '_id?': 'string',
    'name?': 'string',
    'uris?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'type?': 'string',
    'scopes?': [
      'ScopeRepresentationSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
    'icon_uri?': 'string',
    'owner?': 'ResourceOwnerRepresentationSchema',
    'ownerManagedAccess?': 'boolean',
    'displayName?': 'string',
    'attributes?': { '[string]': 'string[]' },
    'uri?': 'string',
    'scopesUma?': [
      'ScopeRepresentationSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
  },
  PolicyRepresentationSchema: {
    'id?': 'string',
    'name?': 'string',
    'description?': 'string',
    'type?': 'string',
    'policies?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'resources?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'scopes?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'logic?': 'LogicSchema',
    'decisionStrategy?': 'DecisionStrategySchema',
    'owner?': 'string',
    'resourceType?': 'string',
    'resourcesData?': [
      'ResourceRepresentationSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
    'scopesData?': [
      'ScopeRepresentationSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
    'config?': { '[string]': 'string' },
  },
}).export().PolicyRepresentationSchema

export type PolicyRepresentationSchema = typeof PolicyRepresentationSchema.infer

export const AbstractPolicyRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'description?': 'string',
  'type?': 'string',
  'policies?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'resources?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'scopes?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'logic?': LogicSchema,
  'decisionStrategy?': DecisionStrategySchema,
  'owner?': 'string',
  'resourceType?': 'string',
  'resourcesData?': type(ResourceRepresentationSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'scopesData?': type(ScopeRepresentationSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type AbstractPolicyRepresentationSchema = typeof AbstractPolicyRepresentationSchema.infer

export const AccessSchema = type({
  'roles?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'verify_caller?': 'boolean',
})

export type AccessSchema = typeof AccessSchema.infer

export const PermissionSchema = type({
  'rsid?': 'string',
  'rsname?': 'string',
  'scopes?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'claims?': type({
    '[string]': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ),
  }),
})

export type PermissionSchema = typeof PermissionSchema.infer

export const AuthorizationSchema = type({ 'permissions?': type(PermissionSchema).array() })

export type AuthorizationSchema = typeof AuthorizationSchema.infer

export const ConfirmationSchema = type({
  'x5t#S256?': 'string',
  'jkt?': 'string',
  'kc-jkt-type?': 'string',
})

export type ConfirmationSchema = typeof ConfirmationSchema.infer

export const AuthorizationDetailsJSONRepresentationSchema = type({
  'type?': 'string',
  'locations?': 'string[]',
  'actions?': 'string[]',
  'datatypes?': 'string[]',
  'identifier?': 'string',
  'privileges?': 'string[]',
  'customData?': type({ '[string]': 'unknown' }),
})

export type AuthorizationDetailsJSONRepresentationSchema =
  typeof AuthorizationDetailsJSONRepresentationSchema.infer

export const AccessTokenSchema = type({
  'jti?': 'string',
  'exp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'nbf?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'iat?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'iss?': 'string',
  'sub?': 'string',
  'typ?': 'string',
  'azp?': 'string',
  'otherClaims?': type({ '[string]': 'unknown' }),
  'nonce?': 'string',
  'auth_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sid?': 'string',
  'at_hash?': 'string',
  'c_hash?': 'string',
  'name?': 'string',
  'given_name?': 'string',
  'family_name?': 'string',
  'middle_name?': 'string',
  'nickname?': 'string',
  'preferred_username?': 'string',
  'profile?': 'string',
  'picture?': 'string',
  'website?': 'string',
  'email?': 'string',
  'email_verified?': 'boolean',
  'gender?': 'string',
  'birthdate?': 'string',
  'zoneinfo?': 'string',
  'locale?': 'string',
  'phone_number?': 'string',
  'phone_number_verified?': 'boolean',
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'claims_locales?': 'string',
  'acr?': 'string',
  's_hash?': 'string',
  'trusted-certs?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'allowed-origins?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'realm_access?': AccessSchema,
  'resource_access?': type({ '[string]': AccessSchema }),
  'authorization?': AuthorizationSchema,
  'cnf?': ConfirmationSchema,
  'scope?': 'string',
  'authorization_details?': type(AuthorizationDetailsJSONRepresentationSchema).array(),
})

export type AccessTokenSchema = typeof AccessTokenSchema.infer

export const AuthDetailsRepresentationSchema = type({
  'realmId?': 'string',
  'clientId?': 'string',
  'userId?': 'string',
  'ipAddress?': 'string',
})

export type AuthDetailsRepresentationSchema = typeof AuthDetailsRepresentationSchema.infer

export const AdminEventRepresentationSchema = type({
  'id?': 'string',
  'time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'realmId?': 'string',
  'authDetails?': AuthDetailsRepresentationSchema,
  'operationType?': 'string',
  'resourceType?': 'string',
  'resourcePath?': 'string',
  'representation?': 'string',
  'error?': 'string',
  'details?': type({ '[string]': 'string' }),
})

export type AdminEventRepresentationSchema = typeof AdminEventRepresentationSchema.infer

export const ProtocolMapperRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'protocol?': 'string',
  'protocolMapper?': 'string',
  'consentRequired?': 'boolean',
  'consentText?': 'string',
  'config?': type({ '[string]': 'string' }),
})

export type ProtocolMapperRepresentationSchema = typeof ProtocolMapperRepresentationSchema.infer

export const PolicyEnforcementModeSchema = type("'ENFORCING' | 'PERMISSIVE' | 'DISABLED'")

export type PolicyEnforcementModeSchema = typeof PolicyEnforcementModeSchema.infer

export const ResourceTypeSchema = type({
  'type?': 'string',
  'scopes?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'scopeAliases?': type({
    '[string]': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ),
  }),
  'groupType?': 'string',
})

export type ResourceTypeSchema = typeof ResourceTypeSchema.infer

export const AuthorizationSchemaSchema = type({
  'resourceTypes?': type({ '[string]': ResourceTypeSchema }),
})

export type AuthorizationSchemaSchema = typeof AuthorizationSchemaSchema.infer

export const ResourceServerRepresentationSchema = type({
  'id?': 'string',
  'clientId?': 'string',
  'name?': 'string',
  'allowRemoteResourceManagement?': 'boolean',
  'policyEnforcementMode?': PolicyEnforcementModeSchema,
  'resources?': type(ResourceRepresentationSchema).array(),
  'policies?': type(PolicyRepresentationSchema).array(),
  'scopes?': type(ScopeRepresentationSchema).array(),
  'decisionStrategy?': DecisionStrategySchema,
  'authorizationSchema?': AuthorizationSchemaSchema,
})

export type ResourceServerRepresentationSchema = typeof ResourceServerRepresentationSchema.infer

export const ClaimRepresentationSchema = type({
  'name?': 'boolean',
  'username?': 'boolean',
  'profile?': 'boolean',
  'picture?': 'boolean',
  'website?': 'boolean',
  'email?': 'boolean',
  'gender?': 'boolean',
  'locale?': 'boolean',
  'address?': 'boolean',
  'phone?': 'boolean',
})

export type ClaimRepresentationSchema = typeof ClaimRepresentationSchema.infer

export const ApplicationRepresentationSchema = type({
  'id?': 'string',
  'clientId?': 'string',
  'description?': 'string',
  'type?': 'string',
  'rootUrl?': 'string',
  'adminUrl?': 'string',
  'baseUrl?': 'string',
  'surrogateAuthRequired?': 'boolean',
  'enabled?': 'boolean',
  'alwaysDisplayInConsole?': 'boolean',
  'clientAuthenticatorType?': 'string',
  'secret?': 'string',
  'registrationAccessToken?': 'string',
  'defaultRoles?': 'string[]',
  'redirectUris?': 'string[]',
  'webOrigins?': 'string[]',
  'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bearerOnly?': 'boolean',
  'consentRequired?': 'boolean',
  'standardFlowEnabled?': 'boolean',
  'implicitFlowEnabled?': 'boolean',
  'directAccessGrantsEnabled?': 'boolean',
  'serviceAccountsEnabled?': 'boolean',
  'authorizationServicesEnabled?': 'boolean',
  'directGrantsOnly?': 'boolean',
  'publicClient?': 'boolean',
  'frontchannelLogout?': 'boolean',
  'protocol?': 'string',
  'attributes?': type({ '[string]': 'string' }),
  'authenticationFlowBindingOverrides?': type({ '[string]': 'string' }),
  'fullScopeAllowed?': 'boolean',
  'nodeReRegistrationTimeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'registeredNodes?': type({
    '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }),
  'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
  'clientTemplate?': 'string',
  'useTemplateConfig?': 'boolean',
  'useTemplateScope?': 'boolean',
  'useTemplateMappers?': 'boolean',
  'defaultClientScopes?': 'string[]',
  'optionalClientScopes?': 'string[]',
  'authorizationSettings?': ResourceServerRepresentationSchema,
  'access?': type({ '[string]': 'boolean' }),
  'origin?': 'string',
  'name?': 'string',
  'claims?': ClaimRepresentationSchema,
})

export type ApplicationRepresentationSchema = typeof ApplicationRepresentationSchema.infer

export const AuthenticationExecutionExportRepresentationSchema = type({
  'authenticatorConfig?': 'string',
  'authenticator?': 'string',
  'authenticatorFlow?': 'boolean',
  'requirement?': 'string',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'autheticatorFlow?': 'boolean',
  'flowAlias?': 'string',
  'userSetupAllowed?': 'boolean',
})

export type AuthenticationExecutionExportRepresentationSchema =
  typeof AuthenticationExecutionExportRepresentationSchema.infer

export const AuthenticationExecutionInfoRepresentationSchema = type({
  'id?': 'string',
  'requirement?': 'string',
  'displayName?': 'string',
  'alias?': 'string',
  'description?': 'string',
  'requirementChoices?': 'string[]',
  'configurable?': 'boolean',
  'authenticationFlow?': 'boolean',
  'providerId?': 'string',
  'authenticationConfig?': 'string',
  'flowId?': 'string',
  'level?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'index?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type AuthenticationExecutionInfoRepresentationSchema =
  typeof AuthenticationExecutionInfoRepresentationSchema.infer

export const AuthenticationExecutionRepresentationSchema = type({
  'authenticatorConfig?': 'string',
  'authenticator?': 'string',
  'authenticatorFlow?': 'boolean',
  'requirement?': 'string',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'autheticatorFlow?': 'boolean',
  'id?': 'string',
  'flowId?': 'string',
  'parentFlow?': 'string',
})

export type AuthenticationExecutionRepresentationSchema =
  typeof AuthenticationExecutionRepresentationSchema.infer

export const AuthenticationFlowRepresentationSchema = type({
  'id?': 'string',
  'alias?': 'string',
  'description?': 'string',
  'providerId?': 'string',
  'topLevel?': 'boolean',
  'builtIn?': 'boolean',
  'authenticationExecutions?': type(AuthenticationExecutionExportRepresentationSchema).array(),
})

export type AuthenticationFlowRepresentationSchema =
  typeof AuthenticationFlowRepresentationSchema.infer

export const ConfigPropertyRepresentationSchema = type({
  'name?': 'string',
  'label?': 'string',
  'helpText?': 'string',
  'type?': 'string',
  'defaultValue?': 'unknown',
  'options?': 'string[]',
  'secret?': 'boolean',
  'required?': 'boolean',
  'readOnly?': 'boolean',
})

export type ConfigPropertyRepresentationSchema = typeof ConfigPropertyRepresentationSchema.infer

export const AuthenticatorConfigInfoRepresentationSchema = type({
  'name?': 'string',
  'providerId?': 'string',
  'helpText?': 'string',
  'properties?': type(ConfigPropertyRepresentationSchema).array(),
})

export type AuthenticatorConfigInfoRepresentationSchema =
  typeof AuthenticatorConfigInfoRepresentationSchema.infer

export const AuthenticatorConfigRepresentationSchema = type({
  'id?': 'string',
  'alias?': 'string',
  'config?': type({ '[string]': 'string' }),
})

export type AuthenticatorConfigRepresentationSchema =
  typeof AuthenticatorConfigRepresentationSchema.infer

export const BruteForceStrategySchema = type("'LINEAR' | 'MULTIPLE'")

export type BruteForceStrategySchema = typeof BruteForceStrategySchema.infer

export const CertificateRepresentationSchema = type({
  'privateKey?': 'string',
  'publicKey?': 'string',
  'certificate?': 'string',
  'kid?': 'string',
  'jwks?': 'string',
})

export type CertificateRepresentationSchema = typeof CertificateRepresentationSchema.infer

export const ClientInitialAccessCreatePresentationSchema = type({
  'expiration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webOrigins?': 'string[]',
})

export type ClientInitialAccessCreatePresentationSchema =
  typeof ClientInitialAccessCreatePresentationSchema.infer

export const ClientInitialAccessPresentationSchema = type({
  'id?': 'string',
  'token?': 'string',
  'timestamp?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'expiration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'remainingCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ClientInitialAccessPresentationSchema =
  typeof ClientInitialAccessPresentationSchema.infer

export const CompositesSchema = type({
  'realm?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'client?': type({ '[string]': 'string[]' }),
  'application?': type({ '[string]': 'string[]' }),
})

export type CompositesSchema = typeof CompositesSchema.infer

export const RoleRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'description?': 'string',
  'scopeParamRequired?': 'boolean',
  'composite?': 'boolean',
  'composites?': CompositesSchema,
  'clientRole?': 'boolean',
  'containerId?': 'string',
  'attributes?': type({ '[string]': 'string[]' }),
})

export type RoleRepresentationSchema = typeof RoleRepresentationSchema.infer

export const ClientMappingsRepresentationSchema = type({
  'id?': 'string',
  'client?': 'string',
  'mappings?': type(RoleRepresentationSchema).array(),
})

export type ClientMappingsRepresentationSchema = typeof ClientMappingsRepresentationSchema.infer

export const RawJsonValueSchema = type({ 'value?': 'unknown', 'empty?': 'boolean' })

export type RawJsonValueSchema = typeof RawJsonValueSchema.infer

export const ClientPolicyConditionRepresentationSchema = type({
  'condition?': 'string',
  'configuration?': RawJsonValueSchema.describe('Configuration settings as a JSON object'),
})

export type ClientPolicyConditionRepresentationSchema =
  typeof ClientPolicyConditionRepresentationSchema.infer

export const ClientPolicyRepresentationSchema = type({
  'name?': 'string',
  'description?': 'string',
  'enabled?': 'boolean',
  'mode?': 'string',
  'conditions?': type(ClientPolicyConditionRepresentationSchema).array(),
  'profiles?': 'string[]',
})

export type ClientPolicyRepresentationSchema = typeof ClientPolicyRepresentationSchema.infer

export const ClientPoliciesRepresentationSchema = type({
  'policies?': type(ClientPolicyRepresentationSchema).array(),
  'globalPolicies?': type(ClientPolicyRepresentationSchema).array(),
})

export type ClientPoliciesRepresentationSchema = typeof ClientPoliciesRepresentationSchema.infer

export const ClientPolicyExecutorRepresentationSchema = type({
  'executor?': 'string',
  'configuration?': RawJsonValueSchema.describe('Configuration settings as a JSON object'),
})

export type ClientPolicyExecutorRepresentationSchema =
  typeof ClientPolicyExecutorRepresentationSchema.infer

export const ClientProfileRepresentationSchema = type({
  'name?': 'string',
  'description?': 'string',
  'executors?': type(ClientPolicyExecutorRepresentationSchema).array(),
})

export type ClientProfileRepresentationSchema = typeof ClientProfileRepresentationSchema.infer

export const ClientProfilesRepresentationSchema = type({
  'profiles?': type(ClientProfileRepresentationSchema).array(),
  'globalProfiles?': type(ClientProfileRepresentationSchema).array(),
})

export type ClientProfilesRepresentationSchema = typeof ClientProfilesRepresentationSchema.infer

export const ClientRepresentationSchema = type({
  'id?': 'string',
  'clientId?': 'string',
  'name?': 'string',
  'description?': 'string',
  'type?': 'string',
  'rootUrl?': 'string',
  'adminUrl?': 'string',
  'baseUrl?': 'string',
  'surrogateAuthRequired?': 'boolean',
  'enabled?': 'boolean',
  'alwaysDisplayInConsole?': 'boolean',
  'clientAuthenticatorType?': 'string',
  'secret?': 'string',
  'registrationAccessToken?': 'string',
  'defaultRoles?': 'string[]',
  'redirectUris?': 'string[]',
  'webOrigins?': 'string[]',
  'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bearerOnly?': 'boolean',
  'consentRequired?': 'boolean',
  'standardFlowEnabled?': 'boolean',
  'implicitFlowEnabled?': 'boolean',
  'directAccessGrantsEnabled?': 'boolean',
  'serviceAccountsEnabled?': 'boolean',
  'authorizationServicesEnabled?': 'boolean',
  'directGrantsOnly?': 'boolean',
  'publicClient?': 'boolean',
  'frontchannelLogout?': 'boolean',
  'protocol?': 'string',
  'attributes?': type({ '[string]': 'string' }),
  'authenticationFlowBindingOverrides?': type({ '[string]': 'string' }),
  'fullScopeAllowed?': 'boolean',
  'nodeReRegistrationTimeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'registeredNodes?': type({
    '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }),
  'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
  'clientTemplate?': 'string',
  'useTemplateConfig?': 'boolean',
  'useTemplateScope?': 'boolean',
  'useTemplateMappers?': 'boolean',
  'defaultClientScopes?': 'string[]',
  'optionalClientScopes?': 'string[]',
  'authorizationSettings?': ResourceServerRepresentationSchema,
  'access?': type({ '[string]': 'boolean' }),
  'origin?': 'string',
})

export type ClientRepresentationSchema = typeof ClientRepresentationSchema.infer

export const ClientScopeRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'description?': 'string',
  'protocol?': 'string',
  'attributes?': type({ '[string]': 'string' }),
  'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
})

export type ClientScopeRepresentationSchema = typeof ClientScopeRepresentationSchema.infer

export const ClientTemplateRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'description?': 'string',
  'protocol?': 'string',
  'fullScopeAllowed?': 'boolean',
  'bearerOnly?': 'boolean',
  'consentRequired?': 'boolean',
  'standardFlowEnabled?': 'boolean',
  'implicitFlowEnabled?': 'boolean',
  'directAccessGrantsEnabled?': 'boolean',
  'serviceAccountsEnabled?': 'boolean',
  'publicClient?': 'boolean',
  'frontchannelLogout?': 'boolean',
  'attributes?': type({ '[string]': 'string' }),
  'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
})

export type ClientTemplateRepresentationSchema = typeof ClientTemplateRepresentationSchema.infer

export const PropertyConfigSchema = type({ 'applicable?': 'boolean', 'value?': 'unknown' })

export type PropertyConfigSchema = typeof PropertyConfigSchema.infer

export const ClientTypeRepresentationSchema = type({
  'name?': 'string',
  'provider?': 'string',
  'parent?': 'string',
  'config?': type({ '[string]': PropertyConfigSchema }),
})

export type ClientTypeRepresentationSchema = typeof ClientTypeRepresentationSchema.infer

export const ClientTypesRepresentationSchema = type({
  'client-types?': type(ClientTypeRepresentationSchema).array(),
  'global-client-types?': type(ClientTypeRepresentationSchema).array(),
})

export type ClientTypesRepresentationSchema = typeof ClientTypesRepresentationSchema.infer

export const MultivaluedHashMapStringStringSchema = type({ '[string]': 'string[]' })

export type MultivaluedHashMapStringStringSchema = typeof MultivaluedHashMapStringStringSchema.infer

export const ComponentExportRepresentationSchema = scope({
  MultivaluedHashMapStringStringSchema: MultivaluedHashMapStringStringSchema,
  MultivaluedHashMapStringComponentExportRepresentationSchema: {
    '[string]': 'ComponentExportRepresentationSchema[]',
  },
  ComponentExportRepresentationSchema: {
    'id?': 'string',
    'name?': 'string',
    'providerId?': 'string',
    'subType?': 'string',
    'subComponents?': 'MultivaluedHashMapStringComponentExportRepresentationSchema',
    'config?': 'MultivaluedHashMapStringStringSchema',
  },
}).export().ComponentExportRepresentationSchema

export type ComponentExportRepresentationSchema = typeof ComponentExportRepresentationSchema.infer

export const MultivaluedHashMapStringComponentExportRepresentationSchema = scope({
  MultivaluedHashMapStringStringSchema: MultivaluedHashMapStringStringSchema,
  MultivaluedHashMapStringComponentExportRepresentationSchema: {
    '[string]': 'ComponentExportRepresentationSchema[]',
  },
  ComponentExportRepresentationSchema: {
    'id?': 'string',
    'name?': 'string',
    'providerId?': 'string',
    'subType?': 'string',
    'subComponents?': 'MultivaluedHashMapStringComponentExportRepresentationSchema',
    'config?': 'MultivaluedHashMapStringStringSchema',
  },
}).export().MultivaluedHashMapStringComponentExportRepresentationSchema

export type MultivaluedHashMapStringComponentExportRepresentationSchema =
  typeof MultivaluedHashMapStringComponentExportRepresentationSchema.infer

export const ComponentRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'providerId?': 'string',
  'providerType?': 'string',
  'parentId?': 'string',
  'subType?': 'string',
  'config?': MultivaluedHashMapStringStringSchema,
})

export type ComponentRepresentationSchema = typeof ComponentRepresentationSchema.infer

export const ComponentTypeRepresentationSchema = type({
  'id?': 'string',
  'helpText?': 'string',
  'properties?': type(ConfigPropertyRepresentationSchema).array(),
  'clientProperties?': type(ConfigPropertyRepresentationSchema).array(),
  'metadata?': type({ '[string]': 'unknown' }),
})

export type ComponentTypeRepresentationSchema = typeof ComponentTypeRepresentationSchema.infer

export const CredentialRepresentationSchema = type({
  'id?': 'string',
  'type?': 'string',
  'userLabel?': 'string',
  'createdDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'secretData?': 'string',
  'credentialData?': 'string',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'value?': 'string',
  'temporary?': 'boolean',
  'device?': 'string',
  'hashedSaltedValue?': 'string',
  'salt?': 'string',
  'hashIterations?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'counter?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'algorithm?': 'string',
  'digits?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'period?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'config?': MultivaluedHashMapStringStringSchema,
  'federationLink?': 'string',
})

export type CredentialRepresentationSchema = typeof CredentialRepresentationSchema.infer

export const DecisionEffectSchema = type("'PERMIT' | 'DENY'")

export type DecisionEffectSchema = typeof DecisionEffectSchema.infer

export const ErrorRepresentationSchema = scope({
  ErrorRepresentationSchema: {
    'field?': 'string',
    'errorMessage?': 'string',
    'params?': 'unknown[]',
    'errors?': 'ErrorRepresentationSchema[]',
  },
}).export().ErrorRepresentationSchema

export type ErrorRepresentationSchema = typeof ErrorRepresentationSchema.infer

export const PolicyResultRepresentationSchema = scope({
  PolicyRepresentationSchema: PolicyRepresentationSchema,
  DecisionEffectSchema: DecisionEffectSchema,
  PolicyResultRepresentationSchema: {
    'policy?': 'PolicyRepresentationSchema',
    'status?': 'DecisionEffectSchema',
    'associatedPolicies?': 'PolicyResultRepresentationSchema[]',
    'scopes?': ['string[]', ':', (data: unknown[], ctx) => new Set(data).size === data.length],
    'resourceType?': 'string',
  },
}).export().PolicyResultRepresentationSchema

export type PolicyResultRepresentationSchema = typeof PolicyResultRepresentationSchema.infer

export const EvaluationResultRepresentationSchema = type({
  'resource?': ResourceRepresentationSchema,
  'scopes?': type(ScopeRepresentationSchema).array(),
  'policies?': type(PolicyResultRepresentationSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'status?': DecisionEffectSchema,
  'allowedScopes?': type(ScopeRepresentationSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'deniedScopes?': type(ScopeRepresentationSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type EvaluationResultRepresentationSchema = typeof EvaluationResultRepresentationSchema.infer

export const EventRepresentationSchema = type({
  'id?': 'string',
  'time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'type?': 'string',
  'realmId?': 'string',
  'clientId?': 'string',
  'userId?': 'string',
  'sessionId?': 'string',
  'ipAddress?': 'string',
  'error?': 'string',
  'details?': type({ '[string]': 'string' }),
})

export type EventRepresentationSchema = typeof EventRepresentationSchema.infer

export const FederatedIdentityRepresentationSchema = type({
  'identityProvider?': 'string',
  'userId?': 'string',
  'userName?': 'string',
})

export type FederatedIdentityRepresentationSchema =
  typeof FederatedIdentityRepresentationSchema.infer

export const GlobalRequestResultSchema = type({
  'successRequests?': 'string[]',
  'failedRequests?': 'string[]',
})

export type GlobalRequestResultSchema = typeof GlobalRequestResultSchema.infer

export const GroupRepresentationSchema = scope({
  GroupRepresentationSchema: {
    'id?': 'string',
    'name?': 'string',
    'description?': 'string',
    'path?': 'string',
    'parentId?': 'string',
    'subGroupCount?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'subGroups?': 'GroupRepresentationSchema[]',
    'attributes?': { '[string]': 'string[]' },
    'realmRoles?': 'string[]',
    'clientRoles?': { '[string]': 'string[]' },
    'access?': { '[string]': 'boolean' },
  },
}).export().GroupRepresentationSchema

export type GroupRepresentationSchema = typeof GroupRepresentationSchema.infer

export const IDTokenSchema = type({
  'jti?': 'string',
  'exp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'nbf?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'iat?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'iss?': 'string',
  'sub?': 'string',
  'typ?': 'string',
  'azp?': 'string',
  'otherClaims?': type({ '[string]': 'unknown' }),
  'nonce?': 'string',
  'auth_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sid?': 'string',
  'at_hash?': 'string',
  'c_hash?': 'string',
  'name?': 'string',
  'given_name?': 'string',
  'family_name?': 'string',
  'middle_name?': 'string',
  'nickname?': 'string',
  'preferred_username?': 'string',
  'profile?': 'string',
  'picture?': 'string',
  'website?': 'string',
  'email?': 'string',
  'email_verified?': 'boolean',
  'gender?': 'string',
  'birthdate?': 'string',
  'zoneinfo?': 'string',
  'locale?': 'string',
  'phone_number?': 'string',
  'phone_number_verified?': 'boolean',
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'claims_locales?': 'string',
  'acr?': 'string',
  's_hash?': 'string',
})

export type IDTokenSchema = typeof IDTokenSchema.infer

export const IdentityProviderMapperRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'identityProviderAlias?': 'string',
  'identityProviderMapper?': 'string',
  'config?': type({ '[string]': 'string' }),
})

export type IdentityProviderMapperRepresentationSchema =
  typeof IdentityProviderMapperRepresentationSchema.infer

export const IdentityProviderMapperTypeRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'category?': 'string',
  'helpText?': 'string',
  'properties?': type(ConfigPropertyRepresentationSchema).array(),
})

export type IdentityProviderMapperTypeRepresentationSchema =
  typeof IdentityProviderMapperTypeRepresentationSchema.infer

export const OrganizationIdentityProviderLinkRepresentationSchema = type({
  'organizationId?': 'string',
  'autoMembership?': 'boolean',
  'membershipType?': 'string',
})

export type OrganizationIdentityProviderLinkRepresentationSchema =
  typeof OrganizationIdentityProviderLinkRepresentationSchema.infer

export const IdentityProviderRepresentationSchema = type({
  'alias?': 'string',
  'displayName?': 'string',
  'internalId?': 'string',
  'providerId?': 'string',
  'enabled?': 'boolean',
  'updateProfileFirstLoginMode?': 'string',
  'trustEmail?': 'boolean',
  'storeToken?': 'boolean',
  'addReadTokenRoleOnCreate?': 'boolean',
  'authenticateByDefault?': 'boolean',
  'linkOnly?': 'boolean',
  'hideOnLogin?': 'boolean',
  'firstBrokerLoginFlowAlias?': 'string',
  'postBrokerLoginFlowAlias?': 'string',
  'organizationLinks?': type(OrganizationIdentityProviderLinkRepresentationSchema).array(),
  'config?': type({ '[string]': 'string' }),
  'types?': 'string[]',
  'updateProfileFirstLogin?': 'boolean',
  'organizationId?': 'string',
})

export type IdentityProviderRepresentationSchema = typeof IdentityProviderRepresentationSchema.infer

export const IssuedVerifiableCredentialRepresentationSchema = type({
  'id?': 'string',
  'userId?': 'string',
  'credentialType?': 'string',
  'issuedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'expiresAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'clientId?': 'string',
  'clientName?': 'string',
  'clientBaseUrl?': 'string',
  'revision?': 'string',
})

export type IssuedVerifiableCredentialRepresentationSchema =
  typeof IssuedVerifiableCredentialRepresentationSchema.infer

export const KeyUseSchema = type("'SIG' | 'ENC' | 'JWT_SVID'")

export type KeyUseSchema = typeof KeyUseSchema.infer

export const KeyMetadataRepresentationSchema = type({
  'providerId?': 'string',
  'providerPriority?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'kid?': 'string',
  'status?': 'string',
  'type?': 'string',
  'algorithm?': 'string',
  'publicKey?': 'string',
  'certificate?': 'string',
  'use?': KeyUseSchema,
  'validTo?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type KeyMetadataRepresentationSchema = typeof KeyMetadataRepresentationSchema.infer

export const KeyStoreConfigSchema = type({
  'realmCertificate?': 'boolean',
  'storePassword?': 'string',
  'keyPassword?': 'string',
  'keyAlias?': 'string',
  'realmAlias?': 'string',
  'format?': 'string',
  'keySize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'validity?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type KeyStoreConfigSchema = typeof KeyStoreConfigSchema.infer

export const KeysMetadataRepresentationSchema = type({
  'active?': type({ '[string]': 'string' }),
  'keys?': type(KeyMetadataRepresentationSchema).array(),
})

export type KeysMetadataRepresentationSchema = typeof KeysMetadataRepresentationSchema.infer

export const ManagementPermissionReferenceSchema = type({
  'enabled?': 'boolean',
  'resource?': 'string',
  'scopePermissions?': type({ '[string]': 'string' }),
})

export type ManagementPermissionReferenceSchema = typeof ManagementPermissionReferenceSchema.infer

export const MappingsRepresentationSchema = type({
  'realmMappings?': type(RoleRepresentationSchema).array(),
  'clientMappings?': type({ '[string]': ClientMappingsRepresentationSchema }),
})

export type MappingsRepresentationSchema = typeof MappingsRepresentationSchema.infer

export const UserProfileAttributeMetadataSchema = type({
  'name?': 'string',
  'displayName?': 'string',
  'required?': 'boolean',
  'readOnly?': 'boolean',
  'annotations?': type({ '[string]': 'unknown' }),
  'validators?': type({ '[string]': type({ '[string]': 'unknown' }) }),
  'group?': 'string',
  'multivalued?': 'boolean',
  'defaultValue?': 'string',
})

export type UserProfileAttributeMetadataSchema = typeof UserProfileAttributeMetadataSchema.infer

export const UserProfileAttributeGroupMetadataSchema = type({
  'name?': 'string',
  'displayHeader?': 'string',
  'displayDescription?': 'string',
  'annotations?': type({ '[string]': 'unknown' }),
})

export type UserProfileAttributeGroupMetadataSchema =
  typeof UserProfileAttributeGroupMetadataSchema.infer

export const UserProfileMetadataSchema = type({
  'attributes?': type(UserProfileAttributeMetadataSchema).array(),
  'groups?': type(UserProfileAttributeGroupMetadataSchema).array(),
})

export type UserProfileMetadataSchema = typeof UserProfileMetadataSchema.infer

export const UserConsentRepresentationSchema = type({
  'clientId?': 'string',
  'grantedClientScopes?': 'string[]',
  'createdDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'lastUpdatedDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'grantedRealmRoles?': 'string[]',
})

export type UserConsentRepresentationSchema = typeof UserConsentRepresentationSchema.infer

export const UserVerifiableCredentialRepresentationSchema = type({
  'credentialScopeName?': 'string',
  'credentialConfigurationId?': 'string',
  'revision?': 'string',
  'createdDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'updatedDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'userAttributes?': type({ '[string]': 'string[]' }),
})

export type UserVerifiableCredentialRepresentationSchema =
  typeof UserVerifiableCredentialRepresentationSchema.infer

export const SocialLinkRepresentationSchema = type({
  'socialProvider?': 'string',
  'socialUserId?': 'string',
  'socialUsername?': 'string',
})

export type SocialLinkRepresentationSchema = typeof SocialLinkRepresentationSchema.infer

export const MembershipTypeSchema = type("'UNMANAGED' | 'MANAGED'")

export type MembershipTypeSchema = typeof MembershipTypeSchema.infer

export const MemberRepresentationSchema = type({
  'id?': 'string',
  'username?': 'string',
  'firstName?': 'string',
  'lastName?': 'string',
  'email?': 'string',
  'emailVerified?': 'boolean',
  'attributes?': type({ '[string]': 'string[]' }),
  'userProfileMetadata?': UserProfileMetadataSchema,
  'enabled?': 'boolean',
  'self?': 'string',
  'origin?': 'string',
  'createdTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totp?': 'boolean',
  'federationLink?': 'string',
  'serviceAccountClientId?': 'string',
  'credentials?': type(CredentialRepresentationSchema).array(),
  'disableableCredentialTypes?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'requiredActions?': 'string[]',
  'federatedIdentities?': type(FederatedIdentityRepresentationSchema).array(),
  'realmRoles?': 'string[]',
  'clientRoles?': type({ '[string]': 'string[]' }),
  'clientConsents?': type(UserConsentRepresentationSchema).array(),
  'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'verifiableCredentials?': type(UserVerifiableCredentialRepresentationSchema).array(),
  'issuedVerifiableCredentials?': type(IssuedVerifiableCredentialRepresentationSchema).array(),
  'applicationRoles?': type({ '[string]': 'string[]' }),
  'socialLinks?': type(SocialLinkRepresentationSchema).array(),
  'groups?': 'string[]',
  'access?': type({ '[string]': 'boolean' }),
  'membershipType?': MembershipTypeSchema,
})

export type MemberRepresentationSchema = typeof MemberRepresentationSchema.infer

export const OAuthClientRepresentationSchema = type({
  'id?': 'string',
  'clientId?': 'string',
  'description?': 'string',
  'type?': 'string',
  'rootUrl?': 'string',
  'adminUrl?': 'string',
  'baseUrl?': 'string',
  'surrogateAuthRequired?': 'boolean',
  'enabled?': 'boolean',
  'alwaysDisplayInConsole?': 'boolean',
  'clientAuthenticatorType?': 'string',
  'secret?': 'string',
  'registrationAccessToken?': 'string',
  'defaultRoles?': 'string[]',
  'redirectUris?': 'string[]',
  'webOrigins?': 'string[]',
  'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bearerOnly?': 'boolean',
  'consentRequired?': 'boolean',
  'standardFlowEnabled?': 'boolean',
  'implicitFlowEnabled?': 'boolean',
  'directAccessGrantsEnabled?': 'boolean',
  'serviceAccountsEnabled?': 'boolean',
  'authorizationServicesEnabled?': 'boolean',
  'directGrantsOnly?': 'boolean',
  'publicClient?': 'boolean',
  'frontchannelLogout?': 'boolean',
  'protocol?': 'string',
  'attributes?': type({ '[string]': 'string' }),
  'authenticationFlowBindingOverrides?': type({ '[string]': 'string' }),
  'fullScopeAllowed?': 'boolean',
  'nodeReRegistrationTimeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'registeredNodes?': type({
    '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }),
  'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
  'clientTemplate?': 'string',
  'useTemplateConfig?': 'boolean',
  'useTemplateScope?': 'boolean',
  'useTemplateMappers?': 'boolean',
  'defaultClientScopes?': 'string[]',
  'optionalClientScopes?': 'string[]',
  'authorizationSettings?': ResourceServerRepresentationSchema,
  'access?': type({ '[string]': 'boolean' }),
  'origin?': 'string',
  'name?': 'string',
  'claims?': ClaimRepresentationSchema,
})

export type OAuthClientRepresentationSchema = typeof OAuthClientRepresentationSchema.infer

export const OrganizationDomainRepresentationSchema = type({
  'name?': 'string',
  'verified?': 'boolean',
  'identityProviderAlias?': 'string',
  'autoRedirect?': 'boolean',
})

export type OrganizationDomainRepresentationSchema =
  typeof OrganizationDomainRepresentationSchema.infer

export const StatusSchema = type("'PENDING' | 'EXPIRED'")

export type StatusSchema = typeof StatusSchema.infer

export const OrganizationInvitationRepresentationSchema = type({
  'id?': 'string',
  'organizationId?': 'string',
  'email?': 'string',
  'firstName?': 'string',
  'lastName?': 'string',
  'sentDate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'expiresAt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'status?': StatusSchema,
  'inviteLink?': 'string',
})

export type OrganizationInvitationRepresentationSchema =
  typeof OrganizationInvitationRepresentationSchema.infer

export const OrganizationRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'alias?': 'string',
  'enabled?': 'boolean',
  'description?': 'string',
  'redirectUrl?': 'string',
  'attributes?': type({ '[string]': 'string[]' }),
  'domains?': type(OrganizationDomainRepresentationSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'members?': type(MemberRepresentationSchema).array(),
  'identityProviders?': type(IdentityProviderRepresentationSchema).array(),
  'groups?': type(GroupRepresentationSchema).array(),
})

export type OrganizationRepresentationSchema = typeof OrganizationRepresentationSchema.infer

export const PolicyEvaluationRequestSchema = type({
  'context?': type({ '[string]': type({ '[string]': 'string' }) }),
  'resources?': type(ResourceRepresentationSchema).array(),
  'resourceType?': 'string',
  'clientId?': 'string',
  'userId?': 'string',
  'roleIds?': 'string[]',
  'entitlements?': 'boolean',
})

export type PolicyEvaluationRequestSchema = typeof PolicyEvaluationRequestSchema.infer

export const PolicyEvaluationResponseSchema = type({
  'results?': type(EvaluationResultRepresentationSchema).array(),
  'entitlements?': 'boolean',
  'status?': DecisionEffectSchema,
  'rpt?': AccessTokenSchema,
})

export type PolicyEvaluationResponseSchema = typeof PolicyEvaluationResponseSchema.infer

export const PolicyProviderRepresentationSchema = type({
  'type?': 'string',
  'name?': 'string',
  'group?': 'string',
  'description?': 'string',
  'code?': 'string',
})

export type PolicyProviderRepresentationSchema = typeof PolicyProviderRepresentationSchema.infer

export const ProtocolMapperEvaluationRepresentationSchema = type({
  'mapperId?': 'string',
  'mapperName?': 'string',
  'containerId?': 'string',
  'containerName?': 'string',
  'containerType?': 'string',
  'protocolMapper?': 'string',
})

export type ProtocolMapperEvaluationRepresentationSchema =
  typeof ProtocolMapperEvaluationRepresentationSchema.infer

export const PublishedRealmRepresentationSchema = type({
  'realm?': 'string',
  'public_key?': 'string',
  'token-service?': 'string',
  'account-service?': 'string',
  'tokens-not-before?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type PublishedRealmRepresentationSchema = typeof PublishedRealmRepresentationSchema.infer

export const RealmEventsConfigRepresentationSchema = type({
  'eventsEnabled?': 'boolean',
  'eventsExpiration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'eventsListeners?': 'string[]',
  'enabledEventTypes?': 'string[]',
  'adminEventsEnabled?': 'boolean',
  'adminEventsDetailsEnabled?': 'boolean',
})

export type RealmEventsConfigRepresentationSchema =
  typeof RealmEventsConfigRepresentationSchema.infer

export const RolesRepresentationSchema = type({
  'realm?': type(RoleRepresentationSchema).array(),
  'client?': type({ '[string]': type(RoleRepresentationSchema).array() }),
  'application?': type({ '[string]': type(RoleRepresentationSchema).array() }),
})

export type RolesRepresentationSchema = typeof RolesRepresentationSchema.infer

export const UserRepresentationSchema = type({
  'id?': 'string',
  'username?': 'string',
  'firstName?': 'string',
  'lastName?': 'string',
  'email?': 'string',
  'emailVerified?': 'boolean',
  'attributes?': type({ '[string]': 'string[]' }),
  'userProfileMetadata?': UserProfileMetadataSchema,
  'enabled?': 'boolean',
  'self?': 'string',
  'origin?': 'string',
  'createdTimestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totp?': 'boolean',
  'federationLink?': 'string',
  'serviceAccountClientId?': 'string',
  'credentials?': type(CredentialRepresentationSchema).array(),
  'disableableCredentialTypes?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'requiredActions?': 'string[]',
  'federatedIdentities?': type(FederatedIdentityRepresentationSchema).array(),
  'realmRoles?': 'string[]',
  'clientRoles?': type({ '[string]': 'string[]' }),
  'clientConsents?': type(UserConsentRepresentationSchema).array(),
  'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'verifiableCredentials?': type(UserVerifiableCredentialRepresentationSchema).array(),
  'issuedVerifiableCredentials?': type(IssuedVerifiableCredentialRepresentationSchema).array(),
  'applicationRoles?': type({ '[string]': 'string[]' }),
  'socialLinks?': type(SocialLinkRepresentationSchema).array(),
  'groups?': 'string[]',
  'access?': type({ '[string]': 'boolean' }),
})

export type UserRepresentationSchema = typeof UserRepresentationSchema.infer

export const ScopeMappingRepresentationSchema = type({
  'self?': 'string',
  'client?': 'string',
  'clientTemplate?': 'string',
  'clientScope?': 'string',
  'roles?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type ScopeMappingRepresentationSchema = typeof ScopeMappingRepresentationSchema.infer

export const UserFederationProviderRepresentationSchema = type({
  'id?': 'string',
  'displayName?': 'string',
  'providerName?': 'string',
  'config?': type({ '[string]': 'string' }),
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'fullSyncPeriod?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'changedSyncPeriod?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastSync?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type UserFederationProviderRepresentationSchema =
  typeof UserFederationProviderRepresentationSchema.infer

export const UserFederationMapperRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'federationProviderDisplayName?': 'string',
  'federationMapperType?': 'string',
  'config?': type({ '[string]': 'string' }),
})

export type UserFederationMapperRepresentationSchema =
  typeof UserFederationMapperRepresentationSchema.infer

export const RequiredActionProviderRepresentationSchema = type({
  'alias?': 'string',
  'name?': 'string',
  'providerId?': 'string',
  'enabled?': 'boolean',
  'defaultAction?': 'boolean',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'config?': type({ '[string]': 'string' }),
})

export type RequiredActionProviderRepresentationSchema =
  typeof RequiredActionProviderRepresentationSchema.infer

export const RealmRepresentationSchema = type({
  'id?': 'string',
  'realm?': 'string',
  'displayName?': 'string',
  'displayNameHtml?': 'string',
  'notBefore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'defaultSignatureAlgorithm?': 'string',
  'revokeRefreshToken?': 'boolean',
  'refreshTokenMaxReuse?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'accessTokenLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'accessTokenLifespanForImplicitFlow?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ssoSessionIdleTimeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ssoSessionMaxLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ssoSessionIdleTimeoutRememberMe?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ssoSessionMaxLifespanRememberMe?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'offlineSessionIdleTimeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'offlineSessionMaxLifespanEnabled?': 'boolean',
  'offlineSessionMaxLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'clientSessionIdleTimeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'clientSessionMaxLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'clientOfflineSessionIdleTimeout?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'clientOfflineSessionMaxLifespan?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'accessCodeLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'accessCodeLifespanUserAction?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'accessCodeLifespanLogin?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'actionTokenGeneratedByAdminLifespan?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'actionTokenGeneratedByUserLifespan?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'oauth2DeviceCodeLifespan?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'oauth2DevicePollingInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'enabled?': 'boolean',
  'sslRequired?': 'string',
  'passwordCredentialGrantAllowed?': 'boolean',
  'registrationAllowed?': 'boolean',
  'registrationEmailAsUsername?': 'boolean',
  'rememberMe?': 'boolean',
  'verifyEmail?': 'boolean',
  'loginWithEmailAllowed?': 'boolean',
  'duplicateEmailsAllowed?': 'boolean',
  'resetPasswordAllowed?': 'boolean',
  'editUsernameAllowed?': 'boolean',
  'userCacheEnabled?': 'boolean',
  'realmCacheEnabled?': 'boolean',
  'bruteForceProtected?': 'boolean',
  'permanentLockout?': 'boolean',
  'maxTemporaryLockouts?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bruteForceStrategy?': BruteForceStrategySchema,
  'maxFailureWaitSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minimumQuickLoginWaitSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'waitIncrementSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'quickLoginCheckMilliSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'maxDeltaTimeSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'failureFactor?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maxSecondaryAuthFailures?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'privateKey?': 'string',
  'publicKey?': 'string',
  'certificate?': 'string',
  'codeSecret?': 'string',
  'roles?': RolesRepresentationSchema,
  'groups?': type(GroupRepresentationSchema).array(),
  'defaultRoles?': 'string[]',
  'defaultRole?': RoleRepresentationSchema,
  'adminPermissionsClient?': ClientRepresentationSchema,
  'defaultGroups?': 'string[]',
  'requiredCredentials?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'passwordPolicy?': 'string',
  'otpPolicyType?': 'string',
  'otpPolicyAlgorithm?': 'string',
  'otpPolicyInitialCounter?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'otpPolicyDigits?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'otpPolicyLookAheadWindow?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'otpPolicyPeriod?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'otpPolicyCodeReusable?': 'boolean',
  'otpSupportedApplications?': 'string[]',
  'localizationTexts?': type({ '[string]': type({ '[string]': 'string' }) }),
  'webAuthnPolicyRpEntityName?': 'string',
  'webAuthnPolicySignatureAlgorithms?': 'string[]',
  'webAuthnPolicyRpId?': 'string',
  'webAuthnPolicyAttestationConveyancePreference?': 'string',
  'webAuthnPolicyAuthenticatorAttachment?': 'string',
  'webAuthnPolicyRequireResidentKey?': 'string',
  'webAuthnPolicyResidentKey?': 'string',
  'webAuthnPolicyUserVerificationRequirement?': 'string',
  'webAuthnPolicyCreateTimeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webAuthnPolicyAvoidSameAuthenticatorRegister?': 'boolean',
  'webAuthnPolicyAcceptableAaguids?': 'string[]',
  'webAuthnPolicyExtraOrigins?': 'string[]',
  'webAuthnPolicyPasswordlessRpEntityName?': 'string',
  'webAuthnPolicyPasswordlessSignatureAlgorithms?': 'string[]',
  'webAuthnPolicyPasswordlessRpId?': 'string',
  'webAuthnPolicyPasswordlessAttestationConveyancePreference?': 'string',
  'webAuthnPolicyPasswordlessAuthenticatorAttachment?': 'string',
  'webAuthnPolicyPasswordlessRequireResidentKey?': 'string',
  'webAuthnPolicyPasswordlessResidentKey?': 'string',
  'webAuthnPolicyPasswordlessUserVerificationRequirement?': 'string',
  'webAuthnPolicyPasswordlessCreateTimeout?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister?': 'boolean',
  'webAuthnPolicyPasswordlessAcceptableAaguids?': 'string[]',
  'webAuthnPolicyPasswordlessExtraOrigins?': 'string[]',
  'webAuthnPolicyPasswordlessPasskeysEnabled?': 'boolean',
  'webAuthnPolicyPasswordlessMediation?': 'string',
  'clientProfiles?': ClientProfilesRepresentationSchema,
  'clientPolicies?': ClientPoliciesRepresentationSchema,
  'users?': type(UserRepresentationSchema).array(),
  'federatedUsers?': type(UserRepresentationSchema).array(),
  'scopeMappings?': type(ScopeMappingRepresentationSchema).array(),
  'clientScopeMappings?': type({ '[string]': type(ScopeMappingRepresentationSchema).array() }),
  'clients?': type(ClientRepresentationSchema).array(),
  'clientScopes?': type(ClientScopeRepresentationSchema).array(),
  'defaultDefaultClientScopes?': 'string[]',
  'defaultOptionalClientScopes?': 'string[]',
  'browserSecurityHeaders?': type({ '[string]': 'string' }),
  'smtpServer?': type({ '[string]': 'string' }),
  'userFederationProviders?': type(UserFederationProviderRepresentationSchema).array(),
  'userFederationMappers?': type(UserFederationMapperRepresentationSchema).array(),
  'loginTheme?': 'string',
  'accountTheme?': 'string',
  'adminTheme?': 'string',
  'emailTheme?': 'string',
  'eventsEnabled?': 'boolean',
  'eventsExpiration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'eventsListeners?': 'string[]',
  'enabledEventTypes?': 'string[]',
  'adminEventsEnabled?': 'boolean',
  'adminEventsDetailsEnabled?': 'boolean',
  'identityProviders?': type(IdentityProviderRepresentationSchema).array(),
  'identityProviderMappers?': type(IdentityProviderMapperRepresentationSchema).array(),
  'protocolMappers?': type(ProtocolMapperRepresentationSchema).array(),
  'components?': MultivaluedHashMapStringComponentExportRepresentationSchema,
  'internationalizationEnabled?': 'boolean',
  'supportedLocales?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'defaultLocale?': 'string',
  'authenticationFlows?': type(AuthenticationFlowRepresentationSchema).array(),
  'authenticatorConfig?': type(AuthenticatorConfigRepresentationSchema).array(),
  'requiredActions?': type(RequiredActionProviderRepresentationSchema).array(),
  'browserFlow?': 'string',
  'registrationFlow?': 'string',
  'directGrantFlow?': 'string',
  'resetCredentialsFlow?': 'string',
  'clientAuthenticationFlow?': 'string',
  'dockerAuthenticationFlow?': 'string',
  'firstBrokerLoginFlow?': 'string',
  'attributes?': type({ '[string]': 'string' }),
  'keycloakVersion?': 'string',
  'userManagedAccessAllowed?': 'boolean',
  'organizationsEnabled?': 'boolean',
  'organizations?': type(OrganizationRepresentationSchema).array(),
  'verifiableCredentialsEnabled?': 'boolean',
  'adminPermissionsEnabled?': 'boolean',
  'social?': 'boolean',
  'updateProfileOnInitialSocialLogin?': 'boolean',
  'socialProviders?': type({ '[string]': 'string' }),
  'applicationScopeMappings?': type({ '[string]': type(ScopeMappingRepresentationSchema).array() }),
  'applications?': type(ApplicationRepresentationSchema).array(),
  'oauthClients?': type(OAuthClientRepresentationSchema).array(),
  'clientTemplates?': type(ClientTemplateRepresentationSchema).array(),
  'scimApiEnabled?': 'boolean',
})

export type RealmRepresentationSchema = typeof RealmRepresentationSchema.infer

export const RequiredActionConfigInfoRepresentationSchema = type({
  'properties?': type(ConfigPropertyRepresentationSchema).array(),
})

export type RequiredActionConfigInfoRepresentationSchema =
  typeof RequiredActionConfigInfoRepresentationSchema.infer

export const RequiredActionConfigRepresentationSchema = type({
  'config?': type({ '[string]': 'string' }),
})

export type RequiredActionConfigRepresentationSchema =
  typeof RequiredActionConfigRepresentationSchema.infer

export const SamlExampleResponseSchema = type({ 'samlResponse?': 'string' })

export type SamlExampleResponseSchema = typeof SamlExampleResponseSchema.infer

export const StepExecutionStatusSchema = type("'COMPLETED' | 'PENDING'")

export type StepExecutionStatusSchema = typeof StepExecutionStatusSchema.infer

export const UPAttributeRequiredSchema = type({
  'roles?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'scopes?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type UPAttributeRequiredSchema = typeof UPAttributeRequiredSchema.infer

export const UPAttributePermissionsSchema = type({
  'view?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'edit?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type UPAttributePermissionsSchema = typeof UPAttributePermissionsSchema.infer

export const UPAttributeSelectorSchema = type({
  'scopes?': type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type UPAttributeSelectorSchema = typeof UPAttributeSelectorSchema.infer

export const UPAttributeSchema = type({
  'name?': 'string',
  'displayName?': 'string',
  'validations?': type({ '[string]': type({ '[string]': 'unknown' }) }),
  'annotations?': type({ '[string]': 'unknown' }),
  'required?': UPAttributeRequiredSchema,
  'permissions?': UPAttributePermissionsSchema,
  'selector?': UPAttributeSelectorSchema,
  'group?': 'string',
  'multivalued?': 'boolean',
  'defaultValue?': 'string',
})

export type UPAttributeSchema = typeof UPAttributeSchema.infer

export const UPGroupSchema = type({
  'name?': 'string',
  'displayHeader?': 'string',
  'displayDescription?': 'string',
  'annotations?': type({ '[string]': 'unknown' }),
})

export type UPGroupSchema = typeof UPGroupSchema.infer

export const UnmanagedAttributePolicySchema = type("'ENABLED' | 'ADMIN_VIEW' | 'ADMIN_EDIT'")

export type UnmanagedAttributePolicySchema = typeof UnmanagedAttributePolicySchema.infer

export const UPConfigSchema = type({
  'attributes?': type(UPAttributeSchema).array(),
  'groups?': type(UPGroupSchema).array(),
  'unmanagedAttributePolicy?': UnmanagedAttributePolicySchema,
})

export type UPConfigSchema = typeof UPConfigSchema.infer

export const UserSessionRepresentationSchema = type({
  'id?': 'string',
  'username?': 'string',
  'userId?': 'string',
  'ipAddress?': 'string',
  'start?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'lastAccess?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'rememberMe?': 'boolean',
  'clients?': type({ '[string]': 'string' }),
  'transientUser?': 'boolean',
})

export type UserSessionRepresentationSchema = typeof UserSessionRepresentationSchema.infer

export const VerifiableCredentialOfferActionConfigSchema = type({
  'credentialConfigurationId?': 'string',
  'clientId?': 'string',
  'preAuthorized?': 'boolean',
})

export type VerifiableCredentialOfferActionConfigSchema =
  typeof VerifiableCredentialOfferActionConfigSchema.infer

export const WorkflowConcurrencyRepresentationSchema = type({
  'cancel-in-progress?': 'string',
  'restart-in-progress?': 'string',
})

export type WorkflowConcurrencyRepresentationSchema =
  typeof WorkflowConcurrencyRepresentationSchema.infer

export const WorkflowScheduleRepresentationSchema = type({
  'after?': 'string',
  'batch-size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type WorkflowScheduleRepresentationSchema = typeof WorkflowScheduleRepresentationSchema.infer

export const WorkflowStepRepresentationSchema = type({
  'uses?': 'string',
  'after?': 'string',
  'scheduled-at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'status?': StepExecutionStatusSchema,
  'id?': 'string',
  'config?': MultivaluedHashMapStringStringSchema,
})

export type WorkflowStepRepresentationSchema = typeof WorkflowStepRepresentationSchema.infer

export const WorkflowStateRepresentationSchema = type({ 'errors?': 'string[]' })

export type WorkflowStateRepresentationSchema = typeof WorkflowStateRepresentationSchema.infer

export const WorkflowRepresentationSchema = type({
  'id?': 'string',
  'name?': 'string',
  'enabled?': 'boolean',
  'on?': 'string',
  'schedule?': WorkflowScheduleRepresentationSchema,
  'concurrency?': WorkflowConcurrencyRepresentationSchema,
  'if?': 'string',
  'steps?': type(WorkflowStepRepresentationSchema).array(),
  'state?': WorkflowStateRepresentationSchema,
  'with?': MultivaluedHashMapStringStringSchema,
  'cancelInProgress?': 'string',
  'restartInProgress?': 'string',
})

export type WorkflowRepresentationSchema = typeof WorkflowRepresentationSchema.infer
