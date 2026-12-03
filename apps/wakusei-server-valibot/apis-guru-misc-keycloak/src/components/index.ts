import * as v from 'valibot'

export const AddressClaimSetSchema = v.partial(
  v.object({
    country: v.string(),
    formatted: v.string(),
    locality: v.string(),
    postal_code: v.string(),
    region: v.string(),
    street_address: v.string(),
  }),
)

export type AddressClaimSetSchema = v.InferOutput<typeof AddressClaimSetSchema>

export const PermissionSchema = v.partial(
  v.object({ claims: v.any(), rsid: v.string(), rsname: v.string(), scopes: v.array(v.string()) }),
)

export type PermissionSchema = v.InferOutput<typeof PermissionSchema>

export const AccessTokenAuthorizationSchema = v.partial(
  v.object({ permissions: v.array(PermissionSchema) }),
)

export type AccessTokenAuthorizationSchema = v.InferOutput<typeof AccessTokenAuthorizationSchema>

export const AccessTokenCertConfSchema = v.partial(v.object({ 'x5t#S256': v.string() }))

export type AccessTokenCertConfSchema = v.InferOutput<typeof AccessTokenCertConfSchema>

export const AccessTokenAccessSchema = v.partial(
  v.object({ roles: v.array(v.string()), verify_caller: v.boolean() }),
)

export type AccessTokenAccessSchema = v.InferOutput<typeof AccessTokenAccessSchema>

export const AccessTokenSchema = v.partial(
  v.object({
    acr: v.string(),
    address: AddressClaimSetSchema,
    'allowed-origins': v.array(v.string()),
    at_hash: v.string(),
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
    authorization: AccessTokenAuthorizationSchema,
    azp: v.string(),
    birthdate: v.string(),
    c_hash: v.string(),
    category: v.picklist(['INTERNAL', 'ACCESS', 'ID', 'ADMIN', 'USERINFO']),
    claims_locales: v.string(),
    cnf: AccessTokenCertConfSchema,
    email: v.string(),
    email_verified: v.boolean(),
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
    family_name: v.string(),
    gender: v.string(),
    given_name: v.string(),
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
    jti: v.string(),
    locale: v.string(),
    middle_name: v.string(),
    name: v.string(),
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
    nickname: v.string(),
    nonce: v.string(),
    otherClaims: v.any(),
    phone_number: v.string(),
    phone_number_verified: v.boolean(),
    picture: v.string(),
    preferred_username: v.string(),
    profile: v.string(),
    realm_access: AccessTokenAccessSchema,
    s_hash: v.string(),
    scope: v.string(),
    session_state: v.string(),
    sub: v.string(),
    'trusted-certs': v.array(v.string()),
    typ: v.string(),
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
    website: v.string(),
    zoneinfo: v.string(),
  }),
)

export type AccessTokenSchema = v.InferOutput<typeof AccessTokenSchema>

export const AuthDetailsRepresentationSchema = v.partial(
  v.object({
    clientId: v.string(),
    ipAddress: v.string(),
    realmId: v.string(),
    userId: v.string(),
  }),
)

export type AuthDetailsRepresentationSchema = v.InferOutput<typeof AuthDetailsRepresentationSchema>

export const AdminEventRepresentationSchema = v.partial(
  v.object({
    authDetails: AuthDetailsRepresentationSchema,
    error: v.string(),
    operationType: v.string(),
    realmId: v.string(),
    representation: v.string(),
    resourcePath: v.string(),
    resourceType: v.string(),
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
  }),
)

export type AdminEventRepresentationSchema = v.InferOutput<typeof AdminEventRepresentationSchema>

export const AuthenticationExecutionExportRepresentationSchema = v.partial(
  v.object({
    authenticator: v.string(),
    authenticatorConfig: v.string(),
    authenticatorFlow: v.boolean(),
    autheticatorFlow: v.boolean(),
    flowAlias: v.string(),
    priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    requirement: v.string(),
    userSetupAllowed: v.boolean(),
  }),
)

export type AuthenticationExecutionExportRepresentationSchema = v.InferOutput<
  typeof AuthenticationExecutionExportRepresentationSchema
>

export const AuthenticationExecutionInfoRepresentationSchema = v.partial(
  v.object({
    alias: v.string(),
    authenticationConfig: v.string(),
    authenticationFlow: v.boolean(),
    configurable: v.boolean(),
    displayName: v.string(),
    flowId: v.string(),
    id: v.string(),
    index: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    level: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    providerId: v.string(),
    requirement: v.string(),
    requirementChoices: v.array(v.string()),
  }),
)

export type AuthenticationExecutionInfoRepresentationSchema = v.InferOutput<
  typeof AuthenticationExecutionInfoRepresentationSchema
>

export const AuthenticationExecutionRepresentationSchema = v.partial(
  v.object({
    authenticator: v.string(),
    authenticatorConfig: v.string(),
    authenticatorFlow: v.boolean(),
    autheticatorFlow: v.boolean(),
    flowId: v.string(),
    id: v.string(),
    parentFlow: v.string(),
    priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    requirement: v.string(),
  }),
)

export type AuthenticationExecutionRepresentationSchema = v.InferOutput<
  typeof AuthenticationExecutionRepresentationSchema
>

export const AuthenticationFlowRepresentationSchema = v.partial(
  v.object({
    alias: v.string(),
    authenticationExecutions: v.array(AuthenticationExecutionExportRepresentationSchema),
    builtIn: v.boolean(),
    description: v.string(),
    id: v.string(),
    providerId: v.string(),
    topLevel: v.boolean(),
  }),
)

export type AuthenticationFlowRepresentationSchema = v.InferOutput<
  typeof AuthenticationFlowRepresentationSchema
>

export const ConfigPropertyRepresentationSchema = v.partial(
  v.object({
    defaultValue: v.object({}),
    helpText: v.string(),
    label: v.string(),
    name: v.string(),
    options: v.array(v.string()),
    secret: v.boolean(),
    type: v.string(),
  }),
)

export type ConfigPropertyRepresentationSchema = v.InferOutput<
  typeof ConfigPropertyRepresentationSchema
>

export const AuthenticatorConfigInfoRepresentationSchema = v.partial(
  v.object({
    helpText: v.string(),
    name: v.string(),
    properties: v.array(ConfigPropertyRepresentationSchema),
    providerId: v.string(),
  }),
)

export type AuthenticatorConfigInfoRepresentationSchema = v.InferOutput<
  typeof AuthenticatorConfigInfoRepresentationSchema
>

export const AuthenticatorConfigRepresentationSchema = v.partial(
  v.object({ alias: v.string(), config: v.any(), id: v.string() }),
)

export type AuthenticatorConfigRepresentationSchema = v.InferOutput<
  typeof AuthenticatorConfigRepresentationSchema
>

export const CertificateRepresentationSchema = v.partial(
  v.object({
    certificate: v.string(),
    kid: v.string(),
    privateKey: v.string(),
    publicKey: v.string(),
  }),
)

export type CertificateRepresentationSchema = v.InferOutput<typeof CertificateRepresentationSchema>

export const ClientInitialAccessCreatePresentationSchema = v.partial(
  v.object({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    expiration: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ClientInitialAccessCreatePresentationSchema = v.InferOutput<
  typeof ClientInitialAccessCreatePresentationSchema
>

export const ClientInitialAccessPresentationSchema = v.partial(
  v.object({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    expiration: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    id: v.string(),
    remainingCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    timestamp: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    token: v.string(),
  }),
)

export type ClientInitialAccessPresentationSchema = v.InferOutput<
  typeof ClientInitialAccessPresentationSchema
>

export const RoleRepresentationCompositesSchema = v.partial(
  v.object({ client: v.any(), realm: v.array(v.string()) }),
)

export type RoleRepresentationCompositesSchema = v.InferOutput<
  typeof RoleRepresentationCompositesSchema
>

export const RoleRepresentationSchema = v.partial(
  v.object({
    attributes: v.any(),
    clientRole: v.boolean(),
    composite: v.boolean(),
    composites: RoleRepresentationCompositesSchema,
    containerId: v.string(),
    description: v.string(),
    id: v.string(),
    name: v.string(),
  }),
)

export type RoleRepresentationSchema = v.InferOutput<typeof RoleRepresentationSchema>

export const ClientMappingsRepresentationSchema = v.partial(
  v.object({ client: v.string(), id: v.string(), mappings: v.array(RoleRepresentationSchema) }),
)

export type ClientMappingsRepresentationSchema = v.InferOutput<
  typeof ClientMappingsRepresentationSchema
>

type PolicyRepresentationType = {
  config?: { [key: string]: unknown } | undefined
  decisionStrategy?: 'AFFIRMATIVE' | 'UNANIMOUS' | 'CONSENSUS' | undefined
  description?: string | undefined
  id?: string | undefined
  logic?: 'POSITIVE' | 'NEGATIVE' | undefined
  name?: string | undefined
  owner?: string | undefined
  policies?: string[] | undefined
  resources?: string[] | undefined
  resourcesData?: v.InferOutput<typeof ResourceRepresentationSchema>[] | undefined
  scopes?: string[] | undefined
  scopesData?: v.InferOutput<typeof ScopeRepresentationSchema>[] | undefined
  type?: string | undefined
}

export const PolicyRepresentationSchema: v.GenericSchema<PolicyRepresentationType> = v.partial(
  v.object({
    config: v.any(),
    decisionStrategy: v.picklist(['AFFIRMATIVE', 'UNANIMOUS', 'CONSENSUS']),
    description: v.string(),
    id: v.string(),
    logic: v.picklist(['POSITIVE', 'NEGATIVE']),
    name: v.string(),
    owner: v.string(),
    policies: v.array(v.string()),
    resources: v.array(v.string()),
    resourcesData: v.array(v.lazy(() => ResourceRepresentationSchema)),
    scopes: v.array(v.string()),
    scopesData: v.array(v.lazy(() => ScopeRepresentationSchema)),
    type: v.string(),
  }),
)

export type PolicyRepresentationSchema = v.InferOutput<typeof PolicyRepresentationSchema>

type ResourceRepresentationType = {
  attributes?: { [key: string]: unknown } | undefined
  displayName?: string | undefined
  icon_uri?: string | undefined
  id?: string | undefined
  name?: string | undefined
  ownerManagedAccess?: boolean | undefined
  scopes?: v.InferOutput<typeof ScopeRepresentationSchema>[] | undefined
  type?: string | undefined
  uris?: string[] | undefined
}

export const ResourceRepresentationSchema: v.GenericSchema<ResourceRepresentationType> = v.partial(
  v.object({
    attributes: v.any(),
    displayName: v.string(),
    icon_uri: v.string(),
    id: v.string(),
    name: v.string(),
    ownerManagedAccess: v.boolean(),
    scopes: v.array(v.lazy(() => ScopeRepresentationSchema)),
    type: v.string(),
    uris: v.array(v.string()),
  }),
)

export type ResourceRepresentationSchema = v.InferOutput<typeof ResourceRepresentationSchema>

type ScopeRepresentationType = {
  displayName?: string | undefined
  iconUri?: string | undefined
  id?: string | undefined
  name?: string | undefined
  policies?: v.InferOutput<typeof PolicyRepresentationSchema>[] | undefined
  resources?: v.InferOutput<typeof ResourceRepresentationSchema>[] | undefined
}

export const ScopeRepresentationSchema: v.GenericSchema<ScopeRepresentationType> = v.partial(
  v.object({
    displayName: v.string(),
    iconUri: v.string(),
    id: v.string(),
    name: v.string(),
    policies: v.array(v.lazy(() => PolicyRepresentationSchema)),
    resources: v.array(v.lazy(() => ResourceRepresentationSchema)),
  }),
)

export type ScopeRepresentationSchema = v.InferOutput<typeof ScopeRepresentationSchema>

export const ResourceServerRepresentationSchema = v.partial(
  v.object({
    allowRemoteResourceManagement: v.boolean(),
    clientId: v.string(),
    decisionStrategy: v.picklist(['AFFIRMATIVE', 'UNANIMOUS', 'CONSENSUS']),
    id: v.string(),
    name: v.string(),
    policies: v.array(PolicyRepresentationSchema),
    policyEnforcementMode: v.picklist(['ENFORCING', 'PERMISSIVE', 'DISABLED']),
    resources: v.array(ResourceRepresentationSchema),
    scopes: v.array(ScopeRepresentationSchema),
  }),
)

export type ResourceServerRepresentationSchema = v.InferOutput<
  typeof ResourceServerRepresentationSchema
>

export const ProtocolMapperRepresentationSchema = v.partial(
  v.object({
    config: v.any(),
    id: v.string(),
    name: v.string(),
    protocol: v.string(),
    protocolMapper: v.string(),
  }),
)

export type ProtocolMapperRepresentationSchema = v.InferOutput<
  typeof ProtocolMapperRepresentationSchema
>

export const ClientRepresentationSchema = v.partial(
  v.object({
    access: v.any(),
    adminUrl: v.string(),
    alwaysDisplayInConsole: v.boolean(),
    attributes: v.any(),
    authenticationFlowBindingOverrides: v.any(),
    authorizationServicesEnabled: v.boolean(),
    authorizationSettings: ResourceServerRepresentationSchema,
    baseUrl: v.string(),
    bearerOnly: v.boolean(),
    clientAuthenticatorType: v.string(),
    clientId: v.string(),
    consentRequired: v.boolean(),
    defaultClientScopes: v.array(v.string()),
    defaultRoles: v.array(v.string()),
    description: v.string(),
    directAccessGrantsEnabled: v.boolean(),
    enabled: v.boolean(),
    frontchannelLogout: v.boolean(),
    fullScopeAllowed: v.boolean(),
    id: v.string(),
    implicitFlowEnabled: v.boolean(),
    name: v.string(),
    nodeReRegistrationTimeout: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    notBefore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    optionalClientScopes: v.array(v.string()),
    origin: v.string(),
    protocol: v.string(),
    protocolMappers: v.array(ProtocolMapperRepresentationSchema),
    publicClient: v.boolean(),
    redirectUris: v.array(v.string()),
    registeredNodes: v.any(),
    registrationAccessToken: v.string(),
    rootUrl: v.string(),
    secret: v.string(),
    serviceAccountsEnabled: v.boolean(),
    standardFlowEnabled: v.boolean(),
    surrogateAuthRequired: v.boolean(),
    webOrigins: v.array(v.string()),
  }),
)

export type ClientRepresentationSchema = v.InferOutput<typeof ClientRepresentationSchema>

export const ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema = v.partial(
  v.object({
    containerId: v.string(),
    containerName: v.string(),
    containerType: v.string(),
    mapperId: v.string(),
    mapperName: v.string(),
    protocolMapper: v.string(),
  }),
)

export type ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema = v.InferOutput<
  typeof ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema
>

export const ClientScopeRepresentationSchema = v.partial(
  v.object({
    attributes: v.any(),
    description: v.string(),
    id: v.string(),
    name: v.string(),
    protocol: v.string(),
    protocolMappers: v.array(ProtocolMapperRepresentationSchema),
  }),
)

export type ClientScopeRepresentationSchema = v.InferOutput<typeof ClientScopeRepresentationSchema>

export const MultivaluedHashMapSchema = v.partial(
  v.object({
    empty: v.boolean(),
    loadFactor: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    threshold: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type MultivaluedHashMapSchema = v.InferOutput<typeof MultivaluedHashMapSchema>

export const ComponentExportRepresentationSchema = v.partial(
  v.object({
    config: MultivaluedHashMapSchema,
    id: v.string(),
    name: v.string(),
    providerId: v.string(),
    subComponents: MultivaluedHashMapSchema,
    subType: v.string(),
  }),
)

export type ComponentExportRepresentationSchema = v.InferOutput<
  typeof ComponentExportRepresentationSchema
>

export const ComponentRepresentationSchema = v.partial(
  v.object({
    config: MultivaluedHashMapSchema,
    id: v.string(),
    name: v.string(),
    parentId: v.string(),
    providerId: v.string(),
    providerType: v.string(),
    subType: v.string(),
  }),
)

export type ComponentRepresentationSchema = v.InferOutput<typeof ComponentRepresentationSchema>

export const ComponentTypeRepresentationSchema = v.partial(
  v.object({
    helpText: v.string(),
    id: v.string(),
    metadata: v.any(),
    properties: v.array(ConfigPropertyRepresentationSchema),
  }),
)

export type ComponentTypeRepresentationSchema = v.InferOutput<
  typeof ComponentTypeRepresentationSchema
>

export const CredentialRepresentationSchema = v.partial(
  v.object({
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
    credentialData: v.string(),
    id: v.string(),
    priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    secretData: v.string(),
    temporary: v.boolean(),
    type: v.string(),
    userLabel: v.string(),
    value: v.string(),
  }),
)

export type CredentialRepresentationSchema = v.InferOutput<typeof CredentialRepresentationSchema>

export const EventRepresentationSchema = v.partial(
  v.object({
    clientId: v.string(),
    details: v.any(),
    error: v.string(),
    ipAddress: v.string(),
    realmId: v.string(),
    sessionId: v.string(),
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
    userId: v.string(),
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
  v.object({ failedRequests: v.array(v.string()), successRequests: v.array(v.string()) }),
)

export type GlobalRequestResultSchema = v.InferOutput<typeof GlobalRequestResultSchema>

type GroupRepresentationType = {
  access?: { [key: string]: unknown } | undefined
  attributes?: { [key: string]: unknown } | undefined
  clientRoles?: { [key: string]: unknown } | undefined
  id?: string | undefined
  name?: string | undefined
  path?: string | undefined
  realmRoles?: string[] | undefined
  subGroups?: GroupRepresentationType[] | undefined
}

export const GroupRepresentationSchema: v.GenericSchema<GroupRepresentationType> = v.partial(
  v.object({
    access: v.any(),
    attributes: v.any(),
    clientRoles: v.any(),
    id: v.string(),
    name: v.string(),
    path: v.string(),
    realmRoles: v.array(v.string()),
    subGroups: v.array(v.lazy(() => GroupRepresentationSchema)),
  }),
)

export type GroupRepresentationSchema = v.InferOutput<typeof GroupRepresentationSchema>

export const IdentityProviderMapperRepresentationSchema = v.partial(
  v.object({
    config: v.any(),
    id: v.string(),
    identityProviderAlias: v.string(),
    identityProviderMapper: v.string(),
    name: v.string(),
  }),
)

export type IdentityProviderMapperRepresentationSchema = v.InferOutput<
  typeof IdentityProviderMapperRepresentationSchema
>

export const IdentityProviderRepresentationSchema = v.partial(
  v.object({
    addReadTokenRoleOnCreate: v.boolean(),
    alias: v.string(),
    config: v.any(),
    displayName: v.string(),
    enabled: v.boolean(),
    firstBrokerLoginFlowAlias: v.string(),
    internalId: v.string(),
    linkOnly: v.boolean(),
    postBrokerLoginFlowAlias: v.string(),
    providerId: v.string(),
    storeToken: v.boolean(),
    trustEmail: v.boolean(),
  }),
)

export type IdentityProviderRepresentationSchema = v.InferOutput<
  typeof IdentityProviderRepresentationSchema
>

export const KeyStoreConfigSchema = v.partial(
  v.object({
    format: v.string(),
    keyAlias: v.string(),
    keyPassword: v.string(),
    realmAlias: v.string(),
    realmCertificate: v.boolean(),
    storePassword: v.string(),
  }),
)

export type KeyStoreConfigSchema = v.InferOutput<typeof KeyStoreConfigSchema>

export const KeysMetadataRepresentationKeyMetadataRepresentationSchema = v.partial(
  v.object({
    algorithm: v.string(),
    certificate: v.string(),
    kid: v.string(),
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
    publicKey: v.string(),
    status: v.string(),
    type: v.string(),
  }),
)

export type KeysMetadataRepresentationKeyMetadataRepresentationSchema = v.InferOutput<
  typeof KeysMetadataRepresentationKeyMetadataRepresentationSchema
>

export const KeysMetadataRepresentationSchema = v.partial(
  v.object({
    active: v.any(),
    keys: v.array(KeysMetadataRepresentationKeyMetadataRepresentationSchema),
  }),
)

export type KeysMetadataRepresentationSchema = v.InferOutput<
  typeof KeysMetadataRepresentationSchema
>

export const ManagementPermissionReferenceSchema = v.partial(
  v.object({ enabled: v.boolean(), resource: v.string(), scopePermissions: v.any() }),
)

export type ManagementPermissionReferenceSchema = v.InferOutput<
  typeof ManagementPermissionReferenceSchema
>

export const MappingsRepresentationSchema = v.partial(
  v.object({ clientMappings: v.any(), realmMappings: v.array(RoleRepresentationSchema) }),
)

export type MappingsRepresentationSchema = v.InferOutput<typeof MappingsRepresentationSchema>

export const MemoryInfoRepresentationSchema = v.partial(
  v.object({
    free: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    freeFormated: v.string(),
    freePercentage: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalFormated: v.string(),
    used: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    usedFormated: v.string(),
  }),
)

export type MemoryInfoRepresentationSchema = v.InferOutput<typeof MemoryInfoRepresentationSchema>

export const RolesRepresentationSchema = v.partial(
  v.object({ client: v.any(), realm: v.array(RoleRepresentationSchema) }),
)

export type RolesRepresentationSchema = v.InferOutput<typeof RolesRepresentationSchema>

export const UserConsentRepresentationSchema = v.partial(
  v.object({
    clientId: v.string(),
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
    grantedClientScopes: v.array(v.string()),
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
  }),
)

export type UserConsentRepresentationSchema = v.InferOutput<typeof UserConsentRepresentationSchema>

export const UserRepresentationSchema = v.partial(
  v.object({
    access: v.any(),
    attributes: v.any(),
    clientConsents: v.array(UserConsentRepresentationSchema),
    clientRoles: v.any(),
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
    credentials: v.array(CredentialRepresentationSchema),
    disableableCredentialTypes: v.array(v.string()),
    email: v.string(),
    emailVerified: v.boolean(),
    enabled: v.boolean(),
    federatedIdentities: v.array(FederatedIdentityRepresentationSchema),
    federationLink: v.string(),
    firstName: v.string(),
    groups: v.array(v.string()),
    id: v.string(),
    lastName: v.string(),
    notBefore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    origin: v.string(),
    realmRoles: v.array(v.string()),
    requiredActions: v.array(v.string()),
    self: v.string(),
    serviceAccountClientId: v.string(),
    username: v.string(),
  }),
)

export type UserRepresentationSchema = v.InferOutput<typeof UserRepresentationSchema>

export const PartialImportRepresentationSchema = v.partial(
  v.object({
    clients: v.array(ClientRepresentationSchema),
    groups: v.array(GroupRepresentationSchema),
    identityProviders: v.array(IdentityProviderRepresentationSchema),
    ifResourceExists: v.string(),
    policy: v.picklist(['SKIP', 'OVERWRITE', 'FAIL']),
    roles: RolesRepresentationSchema,
    users: v.array(UserRepresentationSchema),
  }),
)

export type PartialImportRepresentationSchema = v.InferOutput<
  typeof PartialImportRepresentationSchema
>

export const PasswordPolicyTypeRepresentationSchema = v.partial(
  v.object({
    configType: v.string(),
    defaultValue: v.string(),
    displayName: v.string(),
    id: v.string(),
    multipleSupported: v.boolean(),
  }),
)

export type PasswordPolicyTypeRepresentationSchema = v.InferOutput<
  typeof PasswordPolicyTypeRepresentationSchema
>

export const ProfileInfoRepresentationSchema = v.partial(
  v.object({
    disabledFeatures: v.array(v.string()),
    experimentalFeatures: v.array(v.string()),
    name: v.string(),
    previewFeatures: v.array(v.string()),
  }),
)

export type ProfileInfoRepresentationSchema = v.InferOutput<typeof ProfileInfoRepresentationSchema>

export const ProviderRepresentationSchema = v.partial(
  v.object({
    operationalInfo: v.any(),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ProviderRepresentationSchema = v.InferOutput<typeof ProviderRepresentationSchema>

export const RealmEventsConfigRepresentationSchema = v.partial(
  v.object({
    adminEventsDetailsEnabled: v.boolean(),
    adminEventsEnabled: v.boolean(),
    enabledEventTypes: v.array(v.string()),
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
  }),
)

export type RealmEventsConfigRepresentationSchema = v.InferOutput<
  typeof RealmEventsConfigRepresentationSchema
>

export const RequiredActionProviderRepresentationSchema = v.partial(
  v.object({
    alias: v.string(),
    config: v.any(),
    defaultAction: v.boolean(),
    enabled: v.boolean(),
    name: v.string(),
    priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    providerId: v.string(),
  }),
)

export type RequiredActionProviderRepresentationSchema = v.InferOutput<
  typeof RequiredActionProviderRepresentationSchema
>

export const ScopeMappingRepresentationSchema = v.partial(
  v.object({
    client: v.string(),
    clientScope: v.string(),
    roles: v.array(v.string()),
    self: v.string(),
  }),
)

export type ScopeMappingRepresentationSchema = v.InferOutput<
  typeof ScopeMappingRepresentationSchema
>

export const UserFederationMapperRepresentationSchema = v.partial(
  v.object({
    config: v.any(),
    federationMapperType: v.string(),
    federationProviderDisplayName: v.string(),
    id: v.string(),
    name: v.string(),
  }),
)

export type UserFederationMapperRepresentationSchema = v.InferOutput<
  typeof UserFederationMapperRepresentationSchema
>

export const UserFederationProviderRepresentationSchema = v.partial(
  v.object({
    changedSyncPeriod: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    config: v.any(),
    displayName: v.string(),
    fullSyncPeriod: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    id: v.string(),
    lastSync: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    providerName: v.string(),
  }),
)

export type UserFederationProviderRepresentationSchema = v.InferOutput<
  typeof UserFederationProviderRepresentationSchema
>

export const RealmRepresentationSchema = v.partial(
  v.object({
    accessCodeLifespan: v.pipe(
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
    accessCodeLifespanUserAction: v.pipe(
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
    accountTheme: v.string(),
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
    adminEventsDetailsEnabled: v.boolean(),
    adminEventsEnabled: v.boolean(),
    adminTheme: v.string(),
    attributes: v.any(),
    authenticationFlows: v.array(AuthenticationFlowRepresentationSchema),
    authenticatorConfig: v.array(AuthenticatorConfigRepresentationSchema),
    browserFlow: v.string(),
    browserSecurityHeaders: v.any(),
    bruteForceProtected: v.boolean(),
    clientAuthenticationFlow: v.string(),
    clientScopeMappings: v.any(),
    clientScopes: v.array(ClientScopeRepresentationSchema),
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
    clients: v.array(ClientRepresentationSchema),
    components: MultivaluedHashMapSchema,
    defaultDefaultClientScopes: v.array(v.string()),
    defaultGroups: v.array(v.string()),
    defaultLocale: v.string(),
    defaultOptionalClientScopes: v.array(v.string()),
    defaultRoles: v.array(v.string()),
    defaultSignatureAlgorithm: v.string(),
    directGrantFlow: v.string(),
    displayName: v.string(),
    displayNameHtml: v.string(),
    dockerAuthenticationFlow: v.string(),
    duplicateEmailsAllowed: v.boolean(),
    editUsernameAllowed: v.boolean(),
    emailTheme: v.string(),
    enabled: v.boolean(),
    enabledEventTypes: v.array(v.string()),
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
    failureFactor: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    federatedUsers: v.array(UserRepresentationSchema),
    groups: v.array(GroupRepresentationSchema),
    id: v.string(),
    identityProviderMappers: v.array(IdentityProviderMapperRepresentationSchema),
    identityProviders: v.array(IdentityProviderRepresentationSchema),
    internationalizationEnabled: v.boolean(),
    keycloakVersion: v.string(),
    loginTheme: v.string(),
    loginWithEmailAllowed: v.boolean(),
    maxDeltaTimeSeconds: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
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
    notBefore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    offlineSessionIdleTimeout: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    offlineSessionMaxLifespan: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    offlineSessionMaxLifespanEnabled: v.boolean(),
    otpPolicyAlgorithm: v.string(),
    otpPolicyDigits: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    otpPolicyInitialCounter: v.pipe(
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
    otpPolicyType: v.string(),
    otpSupportedApplications: v.array(v.string()),
    passwordPolicy: v.string(),
    permanentLockout: v.boolean(),
    protocolMappers: v.array(ProtocolMapperRepresentationSchema),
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
    realm: v.string(),
    refreshTokenMaxReuse: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    registrationAllowed: v.boolean(),
    registrationEmailAsUsername: v.boolean(),
    registrationFlow: v.string(),
    rememberMe: v.boolean(),
    requiredActions: v.array(RequiredActionProviderRepresentationSchema),
    resetCredentialsFlow: v.string(),
    resetPasswordAllowed: v.boolean(),
    revokeRefreshToken: v.boolean(),
    roles: RolesRepresentationSchema,
    scopeMappings: v.array(ScopeMappingRepresentationSchema),
    smtpServer: v.any(),
    sslRequired: v.string(),
    ssoSessionIdleTimeout: v.pipe(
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
    ssoSessionMaxLifespan: v.pipe(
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
    supportedLocales: v.array(v.string()),
    userFederationMappers: v.array(UserFederationMapperRepresentationSchema),
    userFederationProviders: v.array(UserFederationProviderRepresentationSchema),
    userManagedAccessAllowed: v.boolean(),
    users: v.array(UserRepresentationSchema),
    verifyEmail: v.boolean(),
    waitIncrementSeconds: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    webAuthnPolicyAcceptableAaguids: v.array(v.string()),
    webAuthnPolicyAttestationConveyancePreference: v.string(),
    webAuthnPolicyAuthenticatorAttachment: v.string(),
    webAuthnPolicyAvoidSameAuthenticatorRegister: v.boolean(),
    webAuthnPolicyCreateTimeout: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    webAuthnPolicyPasswordlessAcceptableAaguids: v.array(v.string()),
    webAuthnPolicyPasswordlessAttestationConveyancePreference: v.string(),
    webAuthnPolicyPasswordlessAuthenticatorAttachment: v.string(),
    webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister: v.boolean(),
    webAuthnPolicyPasswordlessCreateTimeout: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    webAuthnPolicyPasswordlessRequireResidentKey: v.string(),
    webAuthnPolicyPasswordlessRpEntityName: v.string(),
    webAuthnPolicyPasswordlessRpId: v.string(),
    webAuthnPolicyPasswordlessSignatureAlgorithms: v.array(v.string()),
    webAuthnPolicyPasswordlessUserVerificationRequirement: v.string(),
    webAuthnPolicyRequireResidentKey: v.string(),
    webAuthnPolicyRpEntityName: v.string(),
    webAuthnPolicyRpId: v.string(),
    webAuthnPolicySignatureAlgorithms: v.array(v.string()),
    webAuthnPolicyUserVerificationRequirement: v.string(),
  }),
)

export type RealmRepresentationSchema = v.InferOutput<typeof RealmRepresentationSchema>

export const SystemInfoRepresentationSchema = v.partial(
  v.object({
    fileEncoding: v.string(),
    javaHome: v.string(),
    javaRuntime: v.string(),
    javaVendor: v.string(),
    javaVersion: v.string(),
    javaVm: v.string(),
    javaVmVersion: v.string(),
    osArchitecture: v.string(),
    osName: v.string(),
    osVersion: v.string(),
    serverTime: v.string(),
    uptime: v.string(),
    uptimeMillis: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    userDir: v.string(),
    userLocale: v.string(),
    userName: v.string(),
    userTimezone: v.string(),
    version: v.string(),
  }),
)

export type SystemInfoRepresentationSchema = v.InferOutput<typeof SystemInfoRepresentationSchema>

export const ServerInfoRepresentationSchema = v.partial(
  v.object({
    builtinProtocolMappers: v.any(),
    clientImporters: v.array(v.any()),
    clientInstallations: v.any(),
    componentTypes: v.any(),
    enums: v.any(),
    identityProviders: v.array(v.any()),
    memoryInfo: MemoryInfoRepresentationSchema,
    passwordPolicies: v.array(PasswordPolicyTypeRepresentationSchema),
    profileInfo: ProfileInfoRepresentationSchema,
    protocolMapperTypes: v.any(),
    providers: v.any(),
    socialProviders: v.array(v.any()),
    systemInfo: SystemInfoRepresentationSchema,
    themes: v.any(),
  }),
)

export type ServerInfoRepresentationSchema = v.InferOutput<typeof ServerInfoRepresentationSchema>

export const SpiInfoRepresentationSchema = v.partial(
  v.object({ internal: v.boolean(), providers: v.any() }),
)

export type SpiInfoRepresentationSchema = v.InferOutput<typeof SpiInfoRepresentationSchema>

export const SynchronizationResultSchema = v.partial(
  v.object({
    added: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    failed: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ignored: v.boolean(),
    removed: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    status: v.string(),
    updated: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SynchronizationResultSchema = v.InferOutput<typeof SynchronizationResultSchema>

export const TestLdapConnectionRepresentationSchema = v.partial(
  v.object({
    action: v.string(),
    bindCredential: v.string(),
    bindDn: v.string(),
    componentId: v.string(),
    connectionTimeout: v.string(),
    connectionUrl: v.string(),
    startTls: v.string(),
    useTruststoreSpi: v.string(),
  }),
)

export type TestLdapConnectionRepresentationSchema = v.InferOutput<
  typeof TestLdapConnectionRepresentationSchema
>

export const UserSessionRepresentationSchema = v.partial(
  v.object({
    clients: v.any(),
    id: v.string(),
    ipAddress: v.string(),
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
    userId: v.string(),
    username: v.string(),
  }),
)

export type UserSessionRepresentationSchema = v.InferOutput<typeof UserSessionRepresentationSchema>
