import * as v from 'valibot'

export const LogicSchema = v.picklist(['POSITIVE', 'NEGATIVE'])

export type LogicSchema = v.InferOutput<typeof LogicSchema>

export const DecisionStrategySchema = v.picklist(['AFFIRMATIVE', 'UNANIMOUS', 'CONSENSUS'])

export type DecisionStrategySchema = v.InferOutput<typeof DecisionStrategySchema>

export const ResourceOwnerRepresentationSchema = v.partial(
  v.object({ id: v.string(), name: v.string() }),
)

export type ResourceOwnerRepresentationSchema = v.InferOutput<
  typeof ResourceOwnerRepresentationSchema
>

type ResourceRepresentationType = {
  _id?: string | undefined
  name?: string | undefined
  uris?: string[] | undefined
  type?: string | undefined
  scopes?: v.InferOutput<typeof ScopeRepresentationSchema>[] | undefined
  icon_uri?: string | undefined
  owner?: v.InferOutput<typeof ResourceOwnerRepresentationSchema> | undefined
  ownerManagedAccess?: boolean | undefined
  displayName?: string | undefined
  attributes?: { [key: string]: string[] } | undefined
  uri?: string | undefined
  scopesUma?: v.InferOutput<typeof ScopeRepresentationSchema>[] | undefined
}

export const ResourceRepresentationSchema: v.GenericSchema<ResourceRepresentationType> = v.partial(
  v.object({
    _id: v.string(),
    name: v.string(),
    uris: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    type: v.string(),
    scopes: v.pipe(
      v.array(v.lazy(() => ScopeRepresentationSchema)),
      v.check((input) => new Set(input).size === input.length),
    ),
    icon_uri: v.string(),
    owner: v.pipe(ResourceOwnerRepresentationSchema, v.metadata({ readOnly: true })),
    ownerManagedAccess: v.boolean(),
    displayName: v.string(),
    attributes: v.record(v.string(), v.array(v.string())),
    uri: v.pipe(v.string(), v.metadata({ deprecated: true, writeOnly: true })),
    scopesUma: v.pipe(
      v.array(v.lazy(() => ScopeRepresentationSchema)),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
)

export type ResourceRepresentationSchema = v.InferOutput<typeof ResourceRepresentationSchema>

type ScopeRepresentationType = {
  id?: string | undefined
  name?: string | undefined
  iconUri?: string | undefined
  policies?: v.InferOutput<typeof PolicyRepresentationSchema>[] | undefined
  resources?: v.InferOutput<typeof ResourceRepresentationSchema>[] | undefined
  displayName?: string | undefined
}

export const ScopeRepresentationSchema: v.GenericSchema<ScopeRepresentationType> = v.partial(
  v.object({
    id: v.string(),
    name: v.string(),
    iconUri: v.string(),
    policies: v.array(v.lazy(() => PolicyRepresentationSchema)),
    resources: v.array(v.lazy(() => ResourceRepresentationSchema)),
    displayName: v.string(),
  }),
)

export type ScopeRepresentationSchema = v.InferOutput<typeof ScopeRepresentationSchema>

type PolicyRepresentationType = {
  id?: string | undefined
  name?: string | undefined
  description?: string | undefined
  type?: string | undefined
  policies?: string[] | undefined
  resources?: string[] | undefined
  scopes?: string[] | undefined
  logic?: v.InferOutput<typeof LogicSchema> | undefined
  decisionStrategy?: v.InferOutput<typeof DecisionStrategySchema> | undefined
  owner?: string | undefined
  resourceType?: string | undefined
  resourcesData?: v.InferOutput<typeof ResourceRepresentationSchema>[] | undefined
  scopesData?: v.InferOutput<typeof ScopeRepresentationSchema>[] | undefined
  config?: { [key: string]: string } | undefined
}

export const PolicyRepresentationSchema: v.GenericSchema<PolicyRepresentationType> = v.partial(
  v.object({
    id: v.string(),
    name: v.string(),
    description: v.string(),
    type: v.string(),
    policies: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    resources: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    scopes: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    logic: LogicSchema,
    decisionStrategy: DecisionStrategySchema,
    owner: v.string(),
    resourceType: v.string(),
    resourcesData: v.pipe(
      v.array(v.lazy(() => ResourceRepresentationSchema)),
      v.check((input) => new Set(input).size === input.length),
    ),
    scopesData: v.pipe(
      v.array(v.lazy(() => ScopeRepresentationSchema)),
      v.check((input) => new Set(input).size === input.length),
    ),
    config: v.record(v.string(), v.string()),
  }),
)

export type PolicyRepresentationSchema = v.InferOutput<typeof PolicyRepresentationSchema>

export const AbstractPolicyRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    name: v.string(),
    description: v.string(),
    type: v.string(),
    policies: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    resources: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    scopes: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    logic: LogicSchema,
    decisionStrategy: DecisionStrategySchema,
    owner: v.string(),
    resourceType: v.string(),
    resourcesData: v.pipe(
      v.array(ResourceRepresentationSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
    scopesData: v.pipe(
      v.array(ScopeRepresentationSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
)

export type AbstractPolicyRepresentationSchema = v.InferOutput<
  typeof AbstractPolicyRepresentationSchema
>

export const AccessSchema = v.partial(
  v.object({
    roles: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    verify_caller: v.boolean(),
  }),
)

export type AccessSchema = v.InferOutput<typeof AccessSchema>

export const PermissionSchema = v.partial(
  v.object({
    rsid: v.string(),
    rsname: v.string(),
    scopes: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    claims: v.record(
      v.string(),
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  }),
)

export type PermissionSchema = v.InferOutput<typeof PermissionSchema>

export const AuthorizationSchema = v.partial(v.object({ permissions: v.array(PermissionSchema) }))

export type AuthorizationSchema = v.InferOutput<typeof AuthorizationSchema>

export const ConfirmationSchema = v.partial(
  v.object({ 'x5t#S256': v.string(), jkt: v.string(), 'kc-jkt-type': v.string() }),
)

export type ConfirmationSchema = v.InferOutput<typeof ConfirmationSchema>

export const AuthorizationDetailsJSONRepresentationSchema = v.partial(
  v.object({
    type: v.string(),
    locations: v.array(v.string()),
    actions: v.array(v.string()),
    datatypes: v.array(v.string()),
    identifier: v.string(),
    privileges: v.array(v.string()),
    customData: v.record(v.string(), v.any()),
  }),
)

export type AuthorizationDetailsJSONRepresentationSchema = v.InferOutput<
  typeof AuthorizationDetailsJSONRepresentationSchema
>

export const AccessTokenSchema = v.partial(
  v.object({
    jti: v.string(),
    exp: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    nbf: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    iat: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    iss: v.string(),
    sub: v.string(),
    typ: v.string(),
    azp: v.string(),
    otherClaims: v.record(v.string(), v.any()),
    nonce: v.string(),
    auth_time: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sid: v.string(),
    at_hash: v.string(),
    c_hash: v.string(),
    name: v.string(),
    given_name: v.string(),
    family_name: v.string(),
    middle_name: v.string(),
    nickname: v.string(),
    preferred_username: v.string(),
    profile: v.string(),
    picture: v.string(),
    website: v.string(),
    email: v.string(),
    email_verified: v.boolean(),
    gender: v.string(),
    birthdate: v.string(),
    zoneinfo: v.string(),
    locale: v.string(),
    phone_number: v.string(),
    phone_number_verified: v.boolean(),
    updated_at: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    claims_locales: v.string(),
    acr: v.string(),
    s_hash: v.string(),
    'trusted-certs': v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    'allowed-origins': v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    realm_access: AccessSchema,
    resource_access: v.pipe(v.record(v.string(), AccessSchema), v.metadata({ writeOnly: true })),
    authorization: AuthorizationSchema,
    cnf: ConfirmationSchema,
    scope: v.string(),
    authorization_details: v.array(AuthorizationDetailsJSONRepresentationSchema),
  }),
)

export type AccessTokenSchema = v.InferOutput<typeof AccessTokenSchema>

export const AuthDetailsRepresentationSchema = v.partial(
  v.object({
    realmId: v.string(),
    clientId: v.string(),
    userId: v.string(),
    ipAddress: v.string(),
  }),
)

export type AuthDetailsRepresentationSchema = v.InferOutput<typeof AuthDetailsRepresentationSchema>

export const AdminEventRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    time: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    realmId: v.string(),
    authDetails: AuthDetailsRepresentationSchema,
    operationType: v.string(),
    resourceType: v.string(),
    resourcePath: v.string(),
    representation: v.string(),
    error: v.string(),
    details: v.record(v.string(), v.string()),
  }),
)

export type AdminEventRepresentationSchema = v.InferOutput<typeof AdminEventRepresentationSchema>

export const ProtocolMapperRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    name: v.string(),
    protocol: v.string(),
    protocolMapper: v.string(),
    consentRequired: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
    consentText: v.pipe(v.string(), v.metadata({ deprecated: true })),
    config: v.record(v.string(), v.string()),
  }),
)

export type ProtocolMapperRepresentationSchema = v.InferOutput<
  typeof ProtocolMapperRepresentationSchema
>

export const PolicyEnforcementModeSchema = v.picklist(['ENFORCING', 'PERMISSIVE', 'DISABLED'])

export type PolicyEnforcementModeSchema = v.InferOutput<typeof PolicyEnforcementModeSchema>

export const ResourceTypeSchema = v.partial(
  v.object({
    type: v.string(),
    scopes: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    scopeAliases: v.record(
      v.string(),
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    groupType: v.string(),
  }),
)

export type ResourceTypeSchema = v.InferOutput<typeof ResourceTypeSchema>

export const AuthorizationSchemaSchema = v.partial(
  v.object({ resourceTypes: v.record(v.string(), ResourceTypeSchema) }),
)

export type AuthorizationSchemaSchema = v.InferOutput<typeof AuthorizationSchemaSchema>

export const ResourceServerRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    clientId: v.string(),
    name: v.string(),
    allowRemoteResourceManagement: v.boolean(),
    policyEnforcementMode: PolicyEnforcementModeSchema,
    resources: v.array(ResourceRepresentationSchema),
    policies: v.array(PolicyRepresentationSchema),
    scopes: v.array(ScopeRepresentationSchema),
    decisionStrategy: DecisionStrategySchema,
    authorizationSchema: AuthorizationSchemaSchema,
  }),
)

export type ResourceServerRepresentationSchema = v.InferOutput<
  typeof ResourceServerRepresentationSchema
>

export const ClaimRepresentationSchema = v.partial(
  v.object({
    name: v.boolean(),
    username: v.boolean(),
    profile: v.boolean(),
    picture: v.boolean(),
    website: v.boolean(),
    email: v.boolean(),
    gender: v.boolean(),
    locale: v.boolean(),
    address: v.boolean(),
    phone: v.boolean(),
  }),
)

export type ClaimRepresentationSchema = v.InferOutput<typeof ClaimRepresentationSchema>

export const ApplicationRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      clientId: v.string(),
      description: v.string(),
      type: v.string(),
      rootUrl: v.string(),
      adminUrl: v.string(),
      baseUrl: v.string(),
      surrogateAuthRequired: v.boolean(),
      enabled: v.boolean(),
      alwaysDisplayInConsole: v.boolean(),
      clientAuthenticatorType: v.string(),
      secret: v.string(),
      registrationAccessToken: v.string(),
      defaultRoles: v.pipe(v.array(v.string()), v.metadata({ deprecated: true })),
      redirectUris: v.array(v.string()),
      webOrigins: v.array(v.string()),
      notBefore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      bearerOnly: v.boolean(),
      consentRequired: v.boolean(),
      standardFlowEnabled: v.boolean(),
      implicitFlowEnabled: v.boolean(),
      directAccessGrantsEnabled: v.boolean(),
      serviceAccountsEnabled: v.boolean(),
      authorizationServicesEnabled: v.boolean(),
      directGrantsOnly: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      publicClient: v.boolean(),
      frontchannelLogout: v.boolean(),
      protocol: v.string(),
      attributes: v.record(v.string(), v.string()),
      authenticationFlowBindingOverrides: v.record(v.string(), v.string()),
      fullScopeAllowed: v.boolean(),
      nodeReRegistrationTimeout: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      registeredNodes: v.record(
        v.string(),
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      protocolMappers: v.array(ProtocolMapperRepresentationSchema),
      clientTemplate: v.pipe(v.string(), v.metadata({ deprecated: true })),
      useTemplateConfig: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      useTemplateScope: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      useTemplateMappers: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      defaultClientScopes: v.array(v.string()),
      optionalClientScopes: v.array(v.string()),
      authorizationSettings: ResourceServerRepresentationSchema,
      access: v.record(v.string(), v.boolean()),
      origin: v.string(),
      name: v.string(),
      claims: v.pipe(ClaimRepresentationSchema, v.metadata({ deprecated: true })),
    }),
  ),
  v.metadata({ deprecated: true }),
)

export type ApplicationRepresentationSchema = v.InferOutput<typeof ApplicationRepresentationSchema>

export const AuthenticationExecutionExportRepresentationSchema = v.partial(
  v.object({
    authenticatorConfig: v.string(),
    authenticator: v.string(),
    authenticatorFlow: v.boolean(),
    requirement: v.string(),
    priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    autheticatorFlow: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
    flowAlias: v.string(),
    userSetupAllowed: v.boolean(),
  }),
)

export type AuthenticationExecutionExportRepresentationSchema = v.InferOutput<
  typeof AuthenticationExecutionExportRepresentationSchema
>

export const AuthenticationExecutionInfoRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    requirement: v.string(),
    displayName: v.string(),
    alias: v.string(),
    description: v.string(),
    requirementChoices: v.array(v.string()),
    configurable: v.boolean(),
    authenticationFlow: v.boolean(),
    providerId: v.string(),
    authenticationConfig: v.string(),
    flowId: v.string(),
    level: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    index: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AuthenticationExecutionInfoRepresentationSchema = v.InferOutput<
  typeof AuthenticationExecutionInfoRepresentationSchema
>

export const AuthenticationExecutionRepresentationSchema = v.partial(
  v.object({
    authenticatorConfig: v.string(),
    authenticator: v.string(),
    authenticatorFlow: v.boolean(),
    requirement: v.string(),
    priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    autheticatorFlow: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
    id: v.string(),
    flowId: v.string(),
    parentFlow: v.string(),
  }),
)

export type AuthenticationExecutionRepresentationSchema = v.InferOutput<
  typeof AuthenticationExecutionRepresentationSchema
>

export const AuthenticationFlowRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    alias: v.string(),
    description: v.string(),
    providerId: v.string(),
    topLevel: v.boolean(),
    builtIn: v.boolean(),
    authenticationExecutions: v.array(AuthenticationExecutionExportRepresentationSchema),
  }),
)

export type AuthenticationFlowRepresentationSchema = v.InferOutput<
  typeof AuthenticationFlowRepresentationSchema
>

export const ConfigPropertyRepresentationSchema = v.partial(
  v.object({
    name: v.string(),
    label: v.string(),
    helpText: v.string(),
    type: v.string(),
    defaultValue: v.any(),
    options: v.array(v.string()),
    secret: v.boolean(),
    required: v.boolean(),
    readOnly: v.boolean(),
  }),
)

export type ConfigPropertyRepresentationSchema = v.InferOutput<
  typeof ConfigPropertyRepresentationSchema
>

export const AuthenticatorConfigInfoRepresentationSchema = v.partial(
  v.object({
    name: v.string(),
    providerId: v.string(),
    helpText: v.string(),
    properties: v.array(ConfigPropertyRepresentationSchema),
  }),
)

export type AuthenticatorConfigInfoRepresentationSchema = v.InferOutput<
  typeof AuthenticatorConfigInfoRepresentationSchema
>

export const AuthenticatorConfigRepresentationSchema = v.partial(
  v.object({ id: v.string(), alias: v.string(), config: v.record(v.string(), v.string()) }),
)

export type AuthenticatorConfigRepresentationSchema = v.InferOutput<
  typeof AuthenticatorConfigRepresentationSchema
>

export const BruteForceStrategySchema = v.picklist(['LINEAR', 'MULTIPLE'])

export type BruteForceStrategySchema = v.InferOutput<typeof BruteForceStrategySchema>

export const CertificateRepresentationSchema = v.partial(
  v.object({
    privateKey: v.string(),
    publicKey: v.string(),
    certificate: v.string(),
    kid: v.string(),
    jwks: v.string(),
  }),
)

export type CertificateRepresentationSchema = v.InferOutput<typeof CertificateRepresentationSchema>

export const ClientInitialAccessCreatePresentationSchema = v.partial(
  v.object({
    expiration: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    webOrigins: v.array(v.string()),
  }),
)

export type ClientInitialAccessCreatePresentationSchema = v.InferOutput<
  typeof ClientInitialAccessCreatePresentationSchema
>

export const ClientInitialAccessPresentationSchema = v.partial(
  v.object({
    id: v.string(),
    token: v.string(),
    timestamp: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    expiration: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    remainingCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type ClientInitialAccessPresentationSchema = v.InferOutput<
  typeof ClientInitialAccessPresentationSchema
>

export const CompositesSchema = v.partial(
  v.object({
    realm: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    client: v.record(v.string(), v.array(v.string())),
    application: v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.metadata({ deprecated: true }),
    ),
  }),
)

export type CompositesSchema = v.InferOutput<typeof CompositesSchema>

export const RoleRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    name: v.string(),
    description: v.string(),
    scopeParamRequired: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
    composite: v.boolean(),
    composites: CompositesSchema,
    clientRole: v.boolean(),
    containerId: v.string(),
    attributes: v.record(v.string(), v.array(v.string())),
  }),
)

export type RoleRepresentationSchema = v.InferOutput<typeof RoleRepresentationSchema>

export const ClientMappingsRepresentationSchema = v.partial(
  v.object({ id: v.string(), client: v.string(), mappings: v.array(RoleRepresentationSchema) }),
)

export type ClientMappingsRepresentationSchema = v.InferOutput<
  typeof ClientMappingsRepresentationSchema
>

export const RawJsonValueSchema = v.partial(v.object({ value: v.any(), empty: v.boolean() }))

export type RawJsonValueSchema = v.InferOutput<typeof RawJsonValueSchema>

export const ClientPolicyConditionRepresentationSchema = v.partial(
  v.object({
    condition: v.string(),
    configuration: v.pipe(
      RawJsonValueSchema,
      v.description('Configuration settings as a JSON object'),
    ),
  }),
)

export type ClientPolicyConditionRepresentationSchema = v.InferOutput<
  typeof ClientPolicyConditionRepresentationSchema
>

export const ClientPolicyRepresentationSchema = v.partial(
  v.object({
    name: v.string(),
    description: v.string(),
    enabled: v.boolean(),
    mode: v.string(),
    conditions: v.array(ClientPolicyConditionRepresentationSchema),
    profiles: v.array(v.string()),
  }),
)

export type ClientPolicyRepresentationSchema = v.InferOutput<
  typeof ClientPolicyRepresentationSchema
>

export const ClientPoliciesRepresentationSchema = v.partial(
  v.object({
    policies: v.array(ClientPolicyRepresentationSchema),
    globalPolicies: v.array(ClientPolicyRepresentationSchema),
  }),
)

export type ClientPoliciesRepresentationSchema = v.InferOutput<
  typeof ClientPoliciesRepresentationSchema
>

export const ClientPolicyExecutorRepresentationSchema = v.partial(
  v.object({
    executor: v.string(),
    configuration: v.pipe(
      RawJsonValueSchema,
      v.description('Configuration settings as a JSON object'),
    ),
  }),
)

export type ClientPolicyExecutorRepresentationSchema = v.InferOutput<
  typeof ClientPolicyExecutorRepresentationSchema
>

export const ClientProfileRepresentationSchema = v.partial(
  v.object({
    name: v.string(),
    description: v.string(),
    executors: v.array(ClientPolicyExecutorRepresentationSchema),
  }),
)

export type ClientProfileRepresentationSchema = v.InferOutput<
  typeof ClientProfileRepresentationSchema
>

export const ClientProfilesRepresentationSchema = v.partial(
  v.object({
    profiles: v.array(ClientProfileRepresentationSchema),
    globalProfiles: v.array(ClientProfileRepresentationSchema),
  }),
)

export type ClientProfilesRepresentationSchema = v.InferOutput<
  typeof ClientProfilesRepresentationSchema
>

export const ClientRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    clientId: v.string(),
    name: v.string(),
    description: v.string(),
    type: v.string(),
    rootUrl: v.string(),
    adminUrl: v.string(),
    baseUrl: v.string(),
    surrogateAuthRequired: v.boolean(),
    enabled: v.boolean(),
    alwaysDisplayInConsole: v.boolean(),
    clientAuthenticatorType: v.string(),
    secret: v.string(),
    registrationAccessToken: v.string(),
    defaultRoles: v.pipe(v.array(v.string()), v.metadata({ deprecated: true })),
    redirectUris: v.array(v.string()),
    webOrigins: v.array(v.string()),
    notBefore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    bearerOnly: v.boolean(),
    consentRequired: v.boolean(),
    standardFlowEnabled: v.boolean(),
    implicitFlowEnabled: v.boolean(),
    directAccessGrantsEnabled: v.boolean(),
    serviceAccountsEnabled: v.boolean(),
    authorizationServicesEnabled: v.boolean(),
    directGrantsOnly: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
    publicClient: v.boolean(),
    frontchannelLogout: v.boolean(),
    protocol: v.string(),
    attributes: v.record(v.string(), v.string()),
    authenticationFlowBindingOverrides: v.record(v.string(), v.string()),
    fullScopeAllowed: v.boolean(),
    nodeReRegistrationTimeout: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    registeredNodes: v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    protocolMappers: v.array(ProtocolMapperRepresentationSchema),
    clientTemplate: v.pipe(v.string(), v.metadata({ deprecated: true })),
    useTemplateConfig: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
    useTemplateScope: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
    useTemplateMappers: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
    defaultClientScopes: v.array(v.string()),
    optionalClientScopes: v.array(v.string()),
    authorizationSettings: ResourceServerRepresentationSchema,
    access: v.record(v.string(), v.boolean()),
    origin: v.string(),
  }),
)

export type ClientRepresentationSchema = v.InferOutput<typeof ClientRepresentationSchema>

export const ClientScopeRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    name: v.string(),
    description: v.string(),
    protocol: v.string(),
    attributes: v.record(v.string(), v.string()),
    protocolMappers: v.array(ProtocolMapperRepresentationSchema),
  }),
)

export type ClientScopeRepresentationSchema = v.InferOutput<typeof ClientScopeRepresentationSchema>

export const ClientTemplateRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      description: v.string(),
      protocol: v.string(),
      fullScopeAllowed: v.boolean(),
      bearerOnly: v.boolean(),
      consentRequired: v.boolean(),
      standardFlowEnabled: v.boolean(),
      implicitFlowEnabled: v.boolean(),
      directAccessGrantsEnabled: v.boolean(),
      serviceAccountsEnabled: v.boolean(),
      publicClient: v.boolean(),
      frontchannelLogout: v.boolean(),
      attributes: v.record(v.string(), v.string()),
      protocolMappers: v.array(ProtocolMapperRepresentationSchema),
    }),
  ),
  v.metadata({ deprecated: true }),
)

export type ClientTemplateRepresentationSchema = v.InferOutput<
  typeof ClientTemplateRepresentationSchema
>

export const PropertyConfigSchema = v.partial(v.object({ applicable: v.boolean(), value: v.any() }))

export type PropertyConfigSchema = v.InferOutput<typeof PropertyConfigSchema>

export const ClientTypeRepresentationSchema = v.partial(
  v.object({
    name: v.string(),
    provider: v.string(),
    parent: v.string(),
    config: v.record(v.string(), PropertyConfigSchema),
  }),
)

export type ClientTypeRepresentationSchema = v.InferOutput<typeof ClientTypeRepresentationSchema>

export const ClientTypesRepresentationSchema = v.partial(
  v.object({
    'client-types': v.array(ClientTypeRepresentationSchema),
    'global-client-types': v.array(ClientTypeRepresentationSchema),
  }),
)

export type ClientTypesRepresentationSchema = v.InferOutput<typeof ClientTypesRepresentationSchema>

export const MultivaluedHashMapStringStringSchema = v.record(v.string(), v.array(v.string()))

export type MultivaluedHashMapStringStringSchema = v.InferOutput<
  typeof MultivaluedHashMapStringStringSchema
>

type ComponentExportRepresentationType = {
  id?: string | undefined
  name?: string | undefined
  providerId?: string | undefined
  subType?: string | undefined
  subComponents?:
    | v.InferOutput<typeof MultivaluedHashMapStringComponentExportRepresentationSchema>
    | undefined
  config?: v.InferOutput<typeof MultivaluedHashMapStringStringSchema> | undefined
}

export const ComponentExportRepresentationSchema: v.GenericSchema<ComponentExportRepresentationType> =
  v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      providerId: v.string(),
      subType: v.string(),
      subComponents: v.lazy(() => MultivaluedHashMapStringComponentExportRepresentationSchema),
      config: MultivaluedHashMapStringStringSchema,
    }),
  )

export type ComponentExportRepresentationSchema = v.InferOutput<
  typeof ComponentExportRepresentationSchema
>

type MultivaluedHashMapStringComponentExportRepresentationType = {
  [key: string]: v.InferOutput<typeof ComponentExportRepresentationSchema>[]
}

export const MultivaluedHashMapStringComponentExportRepresentationSchema: v.GenericSchema<MultivaluedHashMapStringComponentExportRepresentationType> =
  v.record(v.string(), v.array(v.lazy(() => ComponentExportRepresentationSchema)))

export type MultivaluedHashMapStringComponentExportRepresentationSchema = v.InferOutput<
  typeof MultivaluedHashMapStringComponentExportRepresentationSchema
>

export const ComponentRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    name: v.string(),
    providerId: v.string(),
    providerType: v.string(),
    parentId: v.string(),
    subType: v.string(),
    config: MultivaluedHashMapStringStringSchema,
  }),
)

export type ComponentRepresentationSchema = v.InferOutput<typeof ComponentRepresentationSchema>

export const ComponentTypeRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    helpText: v.string(),
    properties: v.array(ConfigPropertyRepresentationSchema),
    clientProperties: v.array(ConfigPropertyRepresentationSchema),
    metadata: v.record(v.string(), v.any()),
  }),
)

export type ComponentTypeRepresentationSchema = v.InferOutput<
  typeof ComponentTypeRepresentationSchema
>

export const CredentialRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    type: v.string(),
    userLabel: v.string(),
    createdDate: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    secretData: v.string(),
    credentialData: v.string(),
    priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    value: v.string(),
    temporary: v.boolean(),
    device: v.pipe(v.string(), v.metadata({ deprecated: true })),
    hashedSaltedValue: v.pipe(v.string(), v.metadata({ deprecated: true })),
    salt: v.pipe(v.string(), v.metadata({ deprecated: true })),
    hashIterations: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ deprecated: true }),
    ),
    counter: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ deprecated: true }),
    ),
    algorithm: v.pipe(v.string(), v.metadata({ deprecated: true })),
    digits: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ deprecated: true }),
    ),
    period: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ deprecated: true }),
    ),
    config: v.pipe(MultivaluedHashMapStringStringSchema, v.metadata({ deprecated: true })),
    federationLink: v.string(),
  }),
)

export type CredentialRepresentationSchema = v.InferOutput<typeof CredentialRepresentationSchema>

export const DecisionEffectSchema = v.picklist(['PERMIT', 'DENY'])

export type DecisionEffectSchema = v.InferOutput<typeof DecisionEffectSchema>

type ErrorRepresentationType = {
  field?: string | undefined
  errorMessage?: string | undefined
  params?: { [key: string]: unknown }[] | undefined
  errors?: ErrorRepresentationType[] | undefined
}

export const ErrorRepresentationSchema: v.GenericSchema<ErrorRepresentationType> = v.partial(
  v.object({
    field: v.string(),
    errorMessage: v.string(),
    params: v.array(v.any()),
    errors: v.array(v.lazy(() => ErrorRepresentationSchema)),
  }),
)

export type ErrorRepresentationSchema = v.InferOutput<typeof ErrorRepresentationSchema>

type PolicyResultRepresentationType = {
  policy?: v.InferOutput<typeof PolicyRepresentationSchema> | undefined
  status?: v.InferOutput<typeof DecisionEffectSchema> | undefined
  associatedPolicies?: PolicyResultRepresentationType[] | undefined
  scopes?: string[] | undefined
  resourceType?: string | undefined
}

export const PolicyResultRepresentationSchema: v.GenericSchema<PolicyResultRepresentationType> =
  v.partial(
    v.object({
      policy: PolicyRepresentationSchema,
      status: DecisionEffectSchema,
      associatedPolicies: v.array(v.lazy(() => PolicyResultRepresentationSchema)),
      scopes: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      resourceType: v.string(),
    }),
  )

export type PolicyResultRepresentationSchema = v.InferOutput<
  typeof PolicyResultRepresentationSchema
>

export const EvaluationResultRepresentationSchema = v.partial(
  v.object({
    resource: ResourceRepresentationSchema,
    scopes: v.array(ScopeRepresentationSchema),
    policies: v.pipe(
      v.array(PolicyResultRepresentationSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
    status: DecisionEffectSchema,
    allowedScopes: v.pipe(
      v.array(ScopeRepresentationSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
    deniedScopes: v.pipe(
      v.array(ScopeRepresentationSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
)

export type EvaluationResultRepresentationSchema = v.InferOutput<
  typeof EvaluationResultRepresentationSchema
>

export const EventRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    time: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    type: v.string(),
    realmId: v.string(),
    clientId: v.string(),
    userId: v.string(),
    sessionId: v.string(),
    ipAddress: v.string(),
    error: v.string(),
    details: v.record(v.string(), v.string()),
  }),
)

export type EventRepresentationSchema = v.InferOutput<typeof EventRepresentationSchema>

export const FederatedIdentityRepresentationSchema = v.partial(
  v.object({ identityProvider: v.string(), userId: v.string(), userName: v.string() }),
)

export type FederatedIdentityRepresentationSchema = v.InferOutput<
  typeof FederatedIdentityRepresentationSchema
>

export const GlobalRequestResultSchema = v.partial(
  v.object({ successRequests: v.array(v.string()), failedRequests: v.array(v.string()) }),
)

export type GlobalRequestResultSchema = v.InferOutput<typeof GlobalRequestResultSchema>

type GroupRepresentationType = {
  id?: string | undefined
  name?: string | undefined
  description?: string | undefined
  path?: string | undefined
  parentId?: string | undefined
  subGroupCount?: number | undefined
  subGroups?: GroupRepresentationType[] | undefined
  attributes?: { [key: string]: string[] } | undefined
  realmRoles?: string[] | undefined
  clientRoles?: { [key: string]: string[] } | undefined
  access?: { [key: string]: boolean } | undefined
}

export const GroupRepresentationSchema: v.GenericSchema<GroupRepresentationType> = v.partial(
  v.object({
    id: v.string(),
    name: v.string(),
    description: v.string(),
    path: v.string(),
    parentId: v.string(),
    subGroupCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    subGroups: v.array(v.lazy(() => GroupRepresentationSchema)),
    attributes: v.record(v.string(), v.array(v.string())),
    realmRoles: v.array(v.string()),
    clientRoles: v.record(v.string(), v.array(v.string())),
    access: v.record(v.string(), v.boolean()),
  }),
)

export type GroupRepresentationSchema = v.InferOutput<typeof GroupRepresentationSchema>

export const IDTokenSchema = v.partial(
  v.object({
    jti: v.string(),
    exp: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    nbf: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    iat: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    iss: v.string(),
    sub: v.string(),
    typ: v.string(),
    azp: v.string(),
    otherClaims: v.record(v.string(), v.any()),
    nonce: v.string(),
    auth_time: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sid: v.string(),
    at_hash: v.string(),
    c_hash: v.string(),
    name: v.string(),
    given_name: v.string(),
    family_name: v.string(),
    middle_name: v.string(),
    nickname: v.string(),
    preferred_username: v.string(),
    profile: v.string(),
    picture: v.string(),
    website: v.string(),
    email: v.string(),
    email_verified: v.boolean(),
    gender: v.string(),
    birthdate: v.string(),
    zoneinfo: v.string(),
    locale: v.string(),
    phone_number: v.string(),
    phone_number_verified: v.boolean(),
    updated_at: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    claims_locales: v.string(),
    acr: v.string(),
    s_hash: v.string(),
  }),
)

export type IDTokenSchema = v.InferOutput<typeof IDTokenSchema>

export const IdentityProviderMapperRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    name: v.string(),
    identityProviderAlias: v.string(),
    identityProviderMapper: v.string(),
    config: v.record(v.string(), v.string()),
  }),
)

export type IdentityProviderMapperRepresentationSchema = v.InferOutput<
  typeof IdentityProviderMapperRepresentationSchema
>

export const IdentityProviderMapperTypeRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    name: v.string(),
    category: v.string(),
    helpText: v.string(),
    properties: v.array(ConfigPropertyRepresentationSchema),
  }),
)

export type IdentityProviderMapperTypeRepresentationSchema = v.InferOutput<
  typeof IdentityProviderMapperTypeRepresentationSchema
>

export const OrganizationIdentityProviderLinkRepresentationSchema = v.partial(
  v.object({ organizationId: v.string(), autoMembership: v.boolean(), membershipType: v.string() }),
)

export type OrganizationIdentityProviderLinkRepresentationSchema = v.InferOutput<
  typeof OrganizationIdentityProviderLinkRepresentationSchema
>

export const IdentityProviderRepresentationSchema = v.partial(
  v.object({
    alias: v.string(),
    displayName: v.string(),
    internalId: v.string(),
    providerId: v.string(),
    enabled: v.boolean(),
    updateProfileFirstLoginMode: v.pipe(v.string(), v.metadata({ deprecated: true })),
    trustEmail: v.boolean(),
    storeToken: v.boolean(),
    addReadTokenRoleOnCreate: v.boolean(),
    authenticateByDefault: v.boolean(),
    linkOnly: v.boolean(),
    hideOnLogin: v.boolean(),
    firstBrokerLoginFlowAlias: v.string(),
    postBrokerLoginFlowAlias: v.string(),
    organizationLinks: v.array(OrganizationIdentityProviderLinkRepresentationSchema),
    config: v.record(v.string(), v.string()),
    types: v.array(v.string()),
    updateProfileFirstLogin: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
    organizationId: v.pipe(v.string(), v.metadata({ deprecated: true, writeOnly: true })),
  }),
)

export type IdentityProviderRepresentationSchema = v.InferOutput<
  typeof IdentityProviderRepresentationSchema
>

export const IssuedVerifiableCredentialRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    userId: v.string(),
    credentialType: v.string(),
    issuedAt: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    expiresAt: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    clientId: v.string(),
    clientName: v.string(),
    clientBaseUrl: v.string(),
    revision: v.string(),
  }),
)

export type IssuedVerifiableCredentialRepresentationSchema = v.InferOutput<
  typeof IssuedVerifiableCredentialRepresentationSchema
>

export const KeyUseSchema = v.picklist(['SIG', 'ENC', 'JWT_SVID'])

export type KeyUseSchema = v.InferOutput<typeof KeyUseSchema>

export const KeyMetadataRepresentationSchema = v.partial(
  v.object({
    providerId: v.string(),
    providerPriority: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    kid: v.string(),
    status: v.string(),
    type: v.string(),
    algorithm: v.string(),
    publicKey: v.string(),
    certificate: v.string(),
    use: KeyUseSchema,
    validTo: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type KeyMetadataRepresentationSchema = v.InferOutput<typeof KeyMetadataRepresentationSchema>

export const KeyStoreConfigSchema = v.partial(
  v.object({
    realmCertificate: v.boolean(),
    storePassword: v.string(),
    keyPassword: v.string(),
    keyAlias: v.string(),
    realmAlias: v.string(),
    format: v.string(),
    keySize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    validity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type KeyStoreConfigSchema = v.InferOutput<typeof KeyStoreConfigSchema>

export const KeysMetadataRepresentationSchema = v.partial(
  v.object({
    active: v.record(v.string(), v.string()),
    keys: v.array(KeyMetadataRepresentationSchema),
  }),
)

export type KeysMetadataRepresentationSchema = v.InferOutput<
  typeof KeysMetadataRepresentationSchema
>

export const ManagementPermissionReferenceSchema = v.partial(
  v.object({
    enabled: v.boolean(),
    resource: v.string(),
    scopePermissions: v.record(v.string(), v.string()),
  }),
)

export type ManagementPermissionReferenceSchema = v.InferOutput<
  typeof ManagementPermissionReferenceSchema
>

export const MappingsRepresentationSchema = v.partial(
  v.object({
    realmMappings: v.array(RoleRepresentationSchema),
    clientMappings: v.record(v.string(), ClientMappingsRepresentationSchema),
  }),
)

export type MappingsRepresentationSchema = v.InferOutput<typeof MappingsRepresentationSchema>

export const UserProfileAttributeMetadataSchema = v.partial(
  v.object({
    name: v.string(),
    displayName: v.string(),
    required: v.boolean(),
    readOnly: v.boolean(),
    annotations: v.record(v.string(), v.any()),
    validators: v.record(v.string(), v.record(v.string(), v.any())),
    group: v.string(),
    multivalued: v.boolean(),
    defaultValue: v.string(),
  }),
)

export type UserProfileAttributeMetadataSchema = v.InferOutput<
  typeof UserProfileAttributeMetadataSchema
>

export const UserProfileAttributeGroupMetadataSchema = v.partial(
  v.object({
    name: v.string(),
    displayHeader: v.string(),
    displayDescription: v.string(),
    annotations: v.record(v.string(), v.any()),
  }),
)

export type UserProfileAttributeGroupMetadataSchema = v.InferOutput<
  typeof UserProfileAttributeGroupMetadataSchema
>

export const UserProfileMetadataSchema = v.partial(
  v.object({
    attributes: v.array(UserProfileAttributeMetadataSchema),
    groups: v.array(UserProfileAttributeGroupMetadataSchema),
  }),
)

export type UserProfileMetadataSchema = v.InferOutput<typeof UserProfileMetadataSchema>

export const UserConsentRepresentationSchema = v.partial(
  v.object({
    clientId: v.string(),
    grantedClientScopes: v.array(v.string()),
    createdDate: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lastUpdatedDate: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    grantedRealmRoles: v.pipe(v.array(v.string()), v.metadata({ deprecated: true })),
  }),
)

export type UserConsentRepresentationSchema = v.InferOutput<typeof UserConsentRepresentationSchema>

export const UserVerifiableCredentialRepresentationSchema = v.partial(
  v.object({
    credentialScopeName: v.string(),
    credentialConfigurationId: v.string(),
    revision: v.string(),
    createdDate: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    updatedDate: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    userAttributes: v.record(v.string(), v.array(v.string())),
  }),
)

export type UserVerifiableCredentialRepresentationSchema = v.InferOutput<
  typeof UserVerifiableCredentialRepresentationSchema
>

export const SocialLinkRepresentationSchema = v.partial(
  v.object({ socialProvider: v.string(), socialUserId: v.string(), socialUsername: v.string() }),
)

export type SocialLinkRepresentationSchema = v.InferOutput<typeof SocialLinkRepresentationSchema>

export const MembershipTypeSchema = v.picklist(['UNMANAGED', 'MANAGED'])

export type MembershipTypeSchema = v.InferOutput<typeof MembershipTypeSchema>

export const MemberRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    username: v.string(),
    firstName: v.string(),
    lastName: v.string(),
    email: v.string(),
    emailVerified: v.boolean(),
    attributes: v.record(v.string(), v.array(v.string())),
    userProfileMetadata: UserProfileMetadataSchema,
    enabled: v.boolean(),
    self: v.string(),
    origin: v.string(),
    createdTimestamp: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totp: v.boolean(),
    federationLink: v.string(),
    serviceAccountClientId: v.string(),
    credentials: v.array(CredentialRepresentationSchema),
    disableableCredentialTypes: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    requiredActions: v.array(v.string()),
    federatedIdentities: v.array(FederatedIdentityRepresentationSchema),
    realmRoles: v.array(v.string()),
    clientRoles: v.record(v.string(), v.array(v.string())),
    clientConsents: v.array(UserConsentRepresentationSchema),
    notBefore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    verifiableCredentials: v.array(UserVerifiableCredentialRepresentationSchema),
    issuedVerifiableCredentials: v.array(IssuedVerifiableCredentialRepresentationSchema),
    applicationRoles: v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.metadata({ deprecated: true }),
    ),
    socialLinks: v.pipe(v.array(SocialLinkRepresentationSchema), v.metadata({ deprecated: true })),
    groups: v.array(v.string()),
    access: v.record(v.string(), v.boolean()),
    membershipType: MembershipTypeSchema,
  }),
)

export type MemberRepresentationSchema = v.InferOutput<typeof MemberRepresentationSchema>

export const OAuthClientRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      clientId: v.string(),
      description: v.string(),
      type: v.string(),
      rootUrl: v.string(),
      adminUrl: v.string(),
      baseUrl: v.string(),
      surrogateAuthRequired: v.boolean(),
      enabled: v.boolean(),
      alwaysDisplayInConsole: v.boolean(),
      clientAuthenticatorType: v.string(),
      secret: v.string(),
      registrationAccessToken: v.string(),
      defaultRoles: v.pipe(v.array(v.string()), v.metadata({ deprecated: true })),
      redirectUris: v.array(v.string()),
      webOrigins: v.array(v.string()),
      notBefore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      bearerOnly: v.boolean(),
      consentRequired: v.boolean(),
      standardFlowEnabled: v.boolean(),
      implicitFlowEnabled: v.boolean(),
      directAccessGrantsEnabled: v.boolean(),
      serviceAccountsEnabled: v.boolean(),
      authorizationServicesEnabled: v.boolean(),
      directGrantsOnly: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      publicClient: v.boolean(),
      frontchannelLogout: v.boolean(),
      protocol: v.string(),
      attributes: v.record(v.string(), v.string()),
      authenticationFlowBindingOverrides: v.record(v.string(), v.string()),
      fullScopeAllowed: v.boolean(),
      nodeReRegistrationTimeout: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      registeredNodes: v.record(
        v.string(),
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      protocolMappers: v.array(ProtocolMapperRepresentationSchema),
      clientTemplate: v.pipe(v.string(), v.metadata({ deprecated: true })),
      useTemplateConfig: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      useTemplateScope: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      useTemplateMappers: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      defaultClientScopes: v.array(v.string()),
      optionalClientScopes: v.array(v.string()),
      authorizationSettings: ResourceServerRepresentationSchema,
      access: v.record(v.string(), v.boolean()),
      origin: v.string(),
      name: v.string(),
      claims: v.pipe(ClaimRepresentationSchema, v.metadata({ deprecated: true })),
    }),
  ),
  v.metadata({ deprecated: true }),
)

export type OAuthClientRepresentationSchema = v.InferOutput<typeof OAuthClientRepresentationSchema>

export const OrganizationDomainRepresentationSchema = v.partial(
  v.object({
    name: v.string(),
    verified: v.boolean(),
    identityProviderAlias: v.string(),
    autoRedirect: v.boolean(),
  }),
)

export type OrganizationDomainRepresentationSchema = v.InferOutput<
  typeof OrganizationDomainRepresentationSchema
>

export const StatusSchema = v.picklist(['PENDING', 'EXPIRED'])

export type StatusSchema = v.InferOutput<typeof StatusSchema>

export const OrganizationInvitationRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    organizationId: v.string(),
    email: v.string(),
    firstName: v.string(),
    lastName: v.string(),
    sentDate: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    expiresAt: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    status: StatusSchema,
    inviteLink: v.pipe(v.string(), v.metadata({ deprecated: true })),
  }),
)

export type OrganizationInvitationRepresentationSchema = v.InferOutput<
  typeof OrganizationInvitationRepresentationSchema
>

export const OrganizationRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    name: v.string(),
    alias: v.string(),
    enabled: v.boolean(),
    description: v.string(),
    redirectUrl: v.string(),
    attributes: v.record(v.string(), v.array(v.string())),
    domains: v.pipe(
      v.array(OrganizationDomainRepresentationSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
    members: v.array(MemberRepresentationSchema),
    identityProviders: v.array(IdentityProviderRepresentationSchema),
    groups: v.array(GroupRepresentationSchema),
  }),
)

export type OrganizationRepresentationSchema = v.InferOutput<
  typeof OrganizationRepresentationSchema
>

export const PolicyEvaluationRequestSchema = v.partial(
  v.object({
    context: v.record(v.string(), v.record(v.string(), v.string())),
    resources: v.array(ResourceRepresentationSchema),
    resourceType: v.string(),
    clientId: v.string(),
    userId: v.string(),
    roleIds: v.array(v.string()),
    entitlements: v.boolean(),
  }),
)

export type PolicyEvaluationRequestSchema = v.InferOutput<typeof PolicyEvaluationRequestSchema>

export const PolicyEvaluationResponseSchema = v.partial(
  v.object({
    results: v.array(EvaluationResultRepresentationSchema),
    entitlements: v.boolean(),
    status: DecisionEffectSchema,
    rpt: AccessTokenSchema,
  }),
)

export type PolicyEvaluationResponseSchema = v.InferOutput<typeof PolicyEvaluationResponseSchema>

export const PolicyProviderRepresentationSchema = v.partial(
  v.object({
    type: v.string(),
    name: v.string(),
    group: v.string(),
    description: v.string(),
    code: v.string(),
  }),
)

export type PolicyProviderRepresentationSchema = v.InferOutput<
  typeof PolicyProviderRepresentationSchema
>

export const ProtocolMapperEvaluationRepresentationSchema = v.partial(
  v.object({
    mapperId: v.string(),
    mapperName: v.string(),
    containerId: v.string(),
    containerName: v.string(),
    containerType: v.string(),
    protocolMapper: v.string(),
  }),
)

export type ProtocolMapperEvaluationRepresentationSchema = v.InferOutput<
  typeof ProtocolMapperEvaluationRepresentationSchema
>

export const PublishedRealmRepresentationSchema = v.partial(
  v.object({
    realm: v.string(),
    public_key: v.string(),
    'token-service': v.string(),
    'account-service': v.string(),
    'tokens-not-before': v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type PublishedRealmRepresentationSchema = v.InferOutput<
  typeof PublishedRealmRepresentationSchema
>

export const RealmEventsConfigRepresentationSchema = v.partial(
  v.object({
    eventsEnabled: v.boolean(),
    eventsExpiration: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    eventsListeners: v.array(v.string()),
    enabledEventTypes: v.array(v.string()),
    adminEventsEnabled: v.boolean(),
    adminEventsDetailsEnabled: v.boolean(),
  }),
)

export type RealmEventsConfigRepresentationSchema = v.InferOutput<
  typeof RealmEventsConfigRepresentationSchema
>

export const RolesRepresentationSchema = v.partial(
  v.object({
    realm: v.array(RoleRepresentationSchema),
    client: v.record(v.string(), v.array(RoleRepresentationSchema)),
    application: v.pipe(
      v.record(v.string(), v.array(RoleRepresentationSchema)),
      v.metadata({ deprecated: true }),
    ),
  }),
)

export type RolesRepresentationSchema = v.InferOutput<typeof RolesRepresentationSchema>

export const UserRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    username: v.string(),
    firstName: v.string(),
    lastName: v.string(),
    email: v.string(),
    emailVerified: v.boolean(),
    attributes: v.record(v.string(), v.array(v.string())),
    userProfileMetadata: UserProfileMetadataSchema,
    enabled: v.boolean(),
    self: v.string(),
    origin: v.string(),
    createdTimestamp: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totp: v.boolean(),
    federationLink: v.string(),
    serviceAccountClientId: v.string(),
    credentials: v.array(CredentialRepresentationSchema),
    disableableCredentialTypes: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    requiredActions: v.array(v.string()),
    federatedIdentities: v.array(FederatedIdentityRepresentationSchema),
    realmRoles: v.array(v.string()),
    clientRoles: v.record(v.string(), v.array(v.string())),
    clientConsents: v.array(UserConsentRepresentationSchema),
    notBefore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    verifiableCredentials: v.array(UserVerifiableCredentialRepresentationSchema),
    issuedVerifiableCredentials: v.array(IssuedVerifiableCredentialRepresentationSchema),
    applicationRoles: v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.metadata({ deprecated: true }),
    ),
    socialLinks: v.pipe(v.array(SocialLinkRepresentationSchema), v.metadata({ deprecated: true })),
    groups: v.array(v.string()),
    access: v.record(v.string(), v.boolean()),
  }),
)

export type UserRepresentationSchema = v.InferOutput<typeof UserRepresentationSchema>

export const ScopeMappingRepresentationSchema = v.partial(
  v.object({
    self: v.string(),
    client: v.string(),
    clientTemplate: v.pipe(v.string(), v.metadata({ deprecated: true })),
    clientScope: v.string(),
    roles: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
)

export type ScopeMappingRepresentationSchema = v.InferOutput<
  typeof ScopeMappingRepresentationSchema
>

export const UserFederationProviderRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    displayName: v.string(),
    providerName: v.string(),
    config: v.record(v.string(), v.string()),
    priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    fullSyncPeriod: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    changedSyncPeriod: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    lastSync: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type UserFederationProviderRepresentationSchema = v.InferOutput<
  typeof UserFederationProviderRepresentationSchema
>

export const UserFederationMapperRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    name: v.string(),
    federationProviderDisplayName: v.string(),
    federationMapperType: v.string(),
    config: v.record(v.string(), v.string()),
  }),
)

export type UserFederationMapperRepresentationSchema = v.InferOutput<
  typeof UserFederationMapperRepresentationSchema
>

export const RequiredActionProviderRepresentationSchema = v.partial(
  v.object({
    alias: v.string(),
    name: v.string(),
    providerId: v.string(),
    enabled: v.boolean(),
    defaultAction: v.boolean(),
    priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    config: v.record(v.string(), v.string()),
  }),
)

export type RequiredActionProviderRepresentationSchema = v.InferOutput<
  typeof RequiredActionProviderRepresentationSchema
>

export const RealmRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    realm: v.string(),
    displayName: v.string(),
    displayNameHtml: v.string(),
    notBefore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    defaultSignatureAlgorithm: v.string(),
    revokeRefreshToken: v.boolean(),
    refreshTokenMaxReuse: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    accessTokenLifespan: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    accessTokenLifespanForImplicitFlow: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    ssoSessionIdleTimeout: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    ssoSessionMaxLifespan: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    ssoSessionIdleTimeoutRememberMe: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    ssoSessionMaxLifespanRememberMe: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    offlineSessionIdleTimeout: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    offlineSessionMaxLifespanEnabled: v.boolean(),
    offlineSessionMaxLifespan: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    clientSessionIdleTimeout: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    clientSessionMaxLifespan: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    clientOfflineSessionIdleTimeout: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    clientOfflineSessionMaxLifespan: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    accessCodeLifespan: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    accessCodeLifespanUserAction: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    accessCodeLifespanLogin: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    actionTokenGeneratedByAdminLifespan: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    actionTokenGeneratedByUserLifespan: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    oauth2DeviceCodeLifespan: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    oauth2DevicePollingInterval: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    enabled: v.boolean(),
    sslRequired: v.string(),
    passwordCredentialGrantAllowed: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
    registrationAllowed: v.boolean(),
    registrationEmailAsUsername: v.boolean(),
    rememberMe: v.boolean(),
    verifyEmail: v.boolean(),
    loginWithEmailAllowed: v.boolean(),
    duplicateEmailsAllowed: v.boolean(),
    resetPasswordAllowed: v.boolean(),
    editUsernameAllowed: v.boolean(),
    userCacheEnabled: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
    realmCacheEnabled: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
    bruteForceProtected: v.boolean(),
    permanentLockout: v.boolean(),
    maxTemporaryLockouts: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    bruteForceStrategy: BruteForceStrategySchema,
    maxFailureWaitSeconds: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    minimumQuickLoginWaitSeconds: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    waitIncrementSeconds: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    quickLoginCheckMilliSeconds: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    maxDeltaTimeSeconds: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    failureFactor: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    maxSecondaryAuthFailures: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    privateKey: v.pipe(v.string(), v.metadata({ deprecated: true })),
    publicKey: v.pipe(v.string(), v.metadata({ deprecated: true })),
    certificate: v.pipe(v.string(), v.metadata({ deprecated: true })),
    codeSecret: v.pipe(v.string(), v.metadata({ deprecated: true })),
    roles: RolesRepresentationSchema,
    groups: v.array(GroupRepresentationSchema),
    defaultRoles: v.pipe(v.array(v.string()), v.metadata({ deprecated: true })),
    defaultRole: RoleRepresentationSchema,
    adminPermissionsClient: ClientRepresentationSchema,
    defaultGroups: v.array(v.string()),
    requiredCredentials: v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.metadata({ deprecated: true }),
    ),
    passwordPolicy: v.string(),
    otpPolicyType: v.string(),
    otpPolicyAlgorithm: v.string(),
    otpPolicyInitialCounter: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    otpPolicyDigits: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    otpPolicyLookAheadWindow: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    otpPolicyPeriod: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    otpPolicyCodeReusable: v.boolean(),
    otpSupportedApplications: v.array(v.string()),
    localizationTexts: v.record(v.string(), v.record(v.string(), v.string())),
    webAuthnPolicyRpEntityName: v.string(),
    webAuthnPolicySignatureAlgorithms: v.array(v.string()),
    webAuthnPolicyRpId: v.string(),
    webAuthnPolicyAttestationConveyancePreference: v.string(),
    webAuthnPolicyAuthenticatorAttachment: v.string(),
    webAuthnPolicyRequireResidentKey: v.string(),
    webAuthnPolicyResidentKey: v.string(),
    webAuthnPolicyUserVerificationRequirement: v.string(),
    webAuthnPolicyCreateTimeout: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    webAuthnPolicyAvoidSameAuthenticatorRegister: v.boolean(),
    webAuthnPolicyAcceptableAaguids: v.array(v.string()),
    webAuthnPolicyExtraOrigins: v.array(v.string()),
    webAuthnPolicyPasswordlessRpEntityName: v.string(),
    webAuthnPolicyPasswordlessSignatureAlgorithms: v.array(v.string()),
    webAuthnPolicyPasswordlessRpId: v.string(),
    webAuthnPolicyPasswordlessAttestationConveyancePreference: v.string(),
    webAuthnPolicyPasswordlessAuthenticatorAttachment: v.string(),
    webAuthnPolicyPasswordlessRequireResidentKey: v.string(),
    webAuthnPolicyPasswordlessResidentKey: v.string(),
    webAuthnPolicyPasswordlessUserVerificationRequirement: v.string(),
    webAuthnPolicyPasswordlessCreateTimeout: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister: v.boolean(),
    webAuthnPolicyPasswordlessAcceptableAaguids: v.array(v.string()),
    webAuthnPolicyPasswordlessExtraOrigins: v.array(v.string()),
    webAuthnPolicyPasswordlessPasskeysEnabled: v.boolean(),
    webAuthnPolicyPasswordlessMediation: v.string(),
    clientProfiles: ClientProfilesRepresentationSchema,
    clientPolicies: ClientPoliciesRepresentationSchema,
    users: v.array(UserRepresentationSchema),
    federatedUsers: v.array(UserRepresentationSchema),
    scopeMappings: v.array(ScopeMappingRepresentationSchema),
    clientScopeMappings: v.record(v.string(), v.array(ScopeMappingRepresentationSchema)),
    clients: v.array(ClientRepresentationSchema),
    clientScopes: v.array(ClientScopeRepresentationSchema),
    defaultDefaultClientScopes: v.array(v.string()),
    defaultOptionalClientScopes: v.array(v.string()),
    browserSecurityHeaders: v.record(v.string(), v.string()),
    smtpServer: v.record(v.string(), v.string()),
    userFederationProviders: v.array(UserFederationProviderRepresentationSchema),
    userFederationMappers: v.array(UserFederationMapperRepresentationSchema),
    loginTheme: v.string(),
    accountTheme: v.string(),
    adminTheme: v.string(),
    emailTheme: v.string(),
    eventsEnabled: v.boolean(),
    eventsExpiration: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    eventsListeners: v.array(v.string()),
    enabledEventTypes: v.array(v.string()),
    adminEventsEnabled: v.boolean(),
    adminEventsDetailsEnabled: v.boolean(),
    identityProviders: v.array(IdentityProviderRepresentationSchema),
    identityProviderMappers: v.array(IdentityProviderMapperRepresentationSchema),
    protocolMappers: v.array(ProtocolMapperRepresentationSchema),
    components: MultivaluedHashMapStringComponentExportRepresentationSchema,
    internationalizationEnabled: v.boolean(),
    supportedLocales: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    defaultLocale: v.string(),
    authenticationFlows: v.array(AuthenticationFlowRepresentationSchema),
    authenticatorConfig: v.array(AuthenticatorConfigRepresentationSchema),
    requiredActions: v.array(RequiredActionProviderRepresentationSchema),
    browserFlow: v.string(),
    registrationFlow: v.string(),
    directGrantFlow: v.string(),
    resetCredentialsFlow: v.string(),
    clientAuthenticationFlow: v.string(),
    dockerAuthenticationFlow: v.string(),
    firstBrokerLoginFlow: v.string(),
    attributes: v.record(v.string(), v.string()),
    keycloakVersion: v.string(),
    userManagedAccessAllowed: v.boolean(),
    organizationsEnabled: v.boolean(),
    organizations: v.array(OrganizationRepresentationSchema),
    verifiableCredentialsEnabled: v.boolean(),
    adminPermissionsEnabled: v.boolean(),
    social: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
    updateProfileOnInitialSocialLogin: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
    socialProviders: v.pipe(v.record(v.string(), v.string()), v.metadata({ deprecated: true })),
    applicationScopeMappings: v.pipe(
      v.record(v.string(), v.array(ScopeMappingRepresentationSchema)),
      v.metadata({ deprecated: true }),
    ),
    applications: v.pipe(
      v.array(ApplicationRepresentationSchema),
      v.metadata({ deprecated: true }),
    ),
    oauthClients: v.pipe(
      v.array(OAuthClientRepresentationSchema),
      v.metadata({ deprecated: true }),
    ),
    clientTemplates: v.pipe(
      v.array(ClientTemplateRepresentationSchema),
      v.metadata({ deprecated: true }),
    ),
    scimApiEnabled: v.boolean(),
  }),
)

export type RealmRepresentationSchema = v.InferOutput<typeof RealmRepresentationSchema>

export const RequiredActionConfigInfoRepresentationSchema = v.partial(
  v.object({ properties: v.array(ConfigPropertyRepresentationSchema) }),
)

export type RequiredActionConfigInfoRepresentationSchema = v.InferOutput<
  typeof RequiredActionConfigInfoRepresentationSchema
>

export const RequiredActionConfigRepresentationSchema = v.partial(
  v.object({ config: v.record(v.string(), v.string()) }),
)

export type RequiredActionConfigRepresentationSchema = v.InferOutput<
  typeof RequiredActionConfigRepresentationSchema
>

export const SamlExampleResponseSchema = v.partial(v.object({ samlResponse: v.string() }))

export type SamlExampleResponseSchema = v.InferOutput<typeof SamlExampleResponseSchema>

export const StepExecutionStatusSchema = v.picklist(['COMPLETED', 'PENDING'])

export type StepExecutionStatusSchema = v.InferOutput<typeof StepExecutionStatusSchema>

export const UPAttributeRequiredSchema = v.partial(
  v.object({
    roles: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    scopes: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
)

export type UPAttributeRequiredSchema = v.InferOutput<typeof UPAttributeRequiredSchema>

export const UPAttributePermissionsSchema = v.partial(
  v.object({
    view: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    edit: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
)

export type UPAttributePermissionsSchema = v.InferOutput<typeof UPAttributePermissionsSchema>

export const UPAttributeSelectorSchema = v.partial(
  v.object({
    scopes: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
)

export type UPAttributeSelectorSchema = v.InferOutput<typeof UPAttributeSelectorSchema>

export const UPAttributeSchema = v.partial(
  v.object({
    name: v.string(),
    displayName: v.string(),
    validations: v.record(v.string(), v.record(v.string(), v.any())),
    annotations: v.record(v.string(), v.any()),
    required: UPAttributeRequiredSchema,
    permissions: UPAttributePermissionsSchema,
    selector: UPAttributeSelectorSchema,
    group: v.string(),
    multivalued: v.boolean(),
    defaultValue: v.string(),
  }),
)

export type UPAttributeSchema = v.InferOutput<typeof UPAttributeSchema>

export const UPGroupSchema = v.partial(
  v.object({
    name: v.string(),
    displayHeader: v.string(),
    displayDescription: v.string(),
    annotations: v.record(v.string(), v.any()),
  }),
)

export type UPGroupSchema = v.InferOutput<typeof UPGroupSchema>

export const UnmanagedAttributePolicySchema = v.picklist(['ENABLED', 'ADMIN_VIEW', 'ADMIN_EDIT'])

export type UnmanagedAttributePolicySchema = v.InferOutput<typeof UnmanagedAttributePolicySchema>

export const UPConfigSchema = v.partial(
  v.object({
    attributes: v.array(UPAttributeSchema),
    groups: v.array(UPGroupSchema),
    unmanagedAttributePolicy: UnmanagedAttributePolicySchema,
  }),
)

export type UPConfigSchema = v.InferOutput<typeof UPConfigSchema>

export const UserSessionRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    username: v.string(),
    userId: v.string(),
    ipAddress: v.string(),
    start: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lastAccess: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    rememberMe: v.boolean(),
    clients: v.record(v.string(), v.string()),
    transientUser: v.boolean(),
  }),
)

export type UserSessionRepresentationSchema = v.InferOutput<typeof UserSessionRepresentationSchema>

export const VerifiableCredentialOfferActionConfigSchema = v.partial(
  v.object({
    credentialConfigurationId: v.string(),
    clientId: v.string(),
    preAuthorized: v.boolean(),
  }),
)

export type VerifiableCredentialOfferActionConfigSchema = v.InferOutput<
  typeof VerifiableCredentialOfferActionConfigSchema
>

export const WorkflowConcurrencyRepresentationSchema = v.partial(
  v.object({ 'cancel-in-progress': v.string(), 'restart-in-progress': v.string() }),
)

export type WorkflowConcurrencyRepresentationSchema = v.InferOutput<
  typeof WorkflowConcurrencyRepresentationSchema
>

export const WorkflowScheduleRepresentationSchema = v.partial(
  v.object({
    after: v.string(),
    'batch-size': v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type WorkflowScheduleRepresentationSchema = v.InferOutput<
  typeof WorkflowScheduleRepresentationSchema
>

export const WorkflowStepRepresentationSchema = v.partial(
  v.object({
    uses: v.string(),
    after: v.string(),
    'scheduled-at': v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    status: StepExecutionStatusSchema,
    id: v.string(),
    config: MultivaluedHashMapStringStringSchema,
  }),
)

export type WorkflowStepRepresentationSchema = v.InferOutput<
  typeof WorkflowStepRepresentationSchema
>

export const WorkflowStateRepresentationSchema = v.partial(
  v.object({ errors: v.array(v.string()) }),
)

export type WorkflowStateRepresentationSchema = v.InferOutput<
  typeof WorkflowStateRepresentationSchema
>

export const WorkflowRepresentationSchema = v.partial(
  v.object({
    id: v.string(),
    name: v.string(),
    enabled: v.boolean(),
    on: v.string(),
    schedule: WorkflowScheduleRepresentationSchema,
    concurrency: WorkflowConcurrencyRepresentationSchema,
    if: v.string(),
    steps: v.array(WorkflowStepRepresentationSchema),
    state: WorkflowStateRepresentationSchema,
    with: MultivaluedHashMapStringStringSchema,
    cancelInProgress: v.string(),
    restartInProgress: v.string(),
  }),
)

export type WorkflowRepresentationSchema = v.InferOutput<typeof WorkflowRepresentationSchema>
