import * as v from 'valibot'

export const StorageConfigInfoSchema = v.pipe(
  v.object({
    storageType: v.pipe(
      v.picklist(['S3', 'GCS', 'AZURE', 'FILE']),
      v.description(
        'The cloud provider type this storage is built on. FILE is supported for testing purposes only',
      ),
    ),
    allowedLocations: v.optional(
      v.pipe(
        v.array(v.string()),
        v.metadata({
          examples: [
            'For AWS [s3://bucketname/prefix/], for AZURE [abfss://container@storageaccount.blob.core.windows.net/prefix/], for GCP [gs://bucketname/prefix/]',
          ],
        }),
      ),
    ),
    storageName: v.optional(
      v.pipe(
        v.string(),
        v.description('An optional name referencing a server-side storage configuration'),
      ),
    ),
  }),
  v.description('A storage configuration used by catalogs'),
)

export type StorageConfigInfoSchema = v.InferOutput<typeof StorageConfigInfoSchema>

export const CatalogSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.optional(v.picklist(['INTERNAL', 'EXTERNAL']), 'INTERNAL'),
      v.description('the type of catalog - internal or external'),
    ),
    name: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      v.description('The name of the catalog'),
    ),
    properties: v.pipe(
      v.looseObject({ 'default-base-location': v.string() }),
      v.check((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['default-base-location'].includes(key) || v.safeParse(v.string(), value).success,
        ),
      ),
    ),
    createTimestamp: v.optional(
      v.pipe(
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
        v.description('The creation time represented as unix epoch timestamp in milliseconds'),
      ),
    ),
    lastUpdateTimestamp: v.optional(
      v.pipe(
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
        v.description('The last update time represented as unix epoch timestamp in milliseconds'),
      ),
    ),
    entityVersion: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The version of the catalog object used to determine if the catalog metadata has changed',
        ),
      ),
    ),
    storageConfigInfo: StorageConfigInfoSchema,
  }),
  v.description(
    'A catalog object. A catalog may be internal or external. External catalogs are managed entirely by an external catalog interface. Third party catalogs may be other Iceberg REST implementations or other services with their own proprietary APIs',
  ),
)

export type CatalogSchema = v.InferOutput<typeof CatalogSchema>

export const CatalogsSchema = v.pipe(
  v.object({ catalogs: v.array(CatalogSchema) }),
  v.description('A list of Catalog objects'),
)

export type CatalogsSchema = v.InferOutput<typeof CatalogsSchema>

export const CreateCatalogRequestSchema = v.pipe(
  v.object({ catalog: CatalogSchema }),
  v.description('Request to create a new catalog'),
)

export type CreateCatalogRequestSchema = v.InferOutput<typeof CreateCatalogRequestSchema>

export const PolarisCatalogSchema = v.pipe(
  CatalogSchema,
  v.description(
    'The base catalog type - this contains all the fields necessary to construct an INTERNAL catalog',
  ),
)

export type PolarisCatalogSchema = v.InferOutput<typeof PolarisCatalogSchema>

export const AuthenticationParametersSchema = v.pipe(
  v.object({
    authenticationType: v.pipe(
      v.picklist(['OAUTH', 'BEARER', 'SIGV4', 'IMPLICIT', 'GCP']),
      v.description('The type of authentication to use when connecting to the remote rest service'),
    ),
  }),
  v.description('Authentication-specific information for a connection'),
)

export type AuthenticationParametersSchema = v.InferOutput<typeof AuthenticationParametersSchema>

export const ServiceIdentityInfoSchema = v.pipe(
  v.object({
    identityType: v.pipe(
      v.literal('AWS_IAM'),
      v.description('The type of identity used to access external resources'),
    ),
  }),
  v.description('Identity metadata for the Polaris service used to access external resources.'),
  v.metadata({ readOnly: true }),
)

export type ServiceIdentityInfoSchema = v.InferOutput<typeof ServiceIdentityInfoSchema>

export const ConnectionConfigInfoSchema = v.pipe(
  v.object({
    connectionType: v.pipe(
      v.picklist(['ICEBERG_REST', 'HADOOP', 'HIVE', 'BIGQUERY']),
      v.description('The type of remote catalog service represented by this connection'),
    ),
    uri: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URI to the remote catalog service. Required for ICEBERG_REST and HIVE. Optional for\nBIGQUERY, where it defaults to the public BigQuery endpoint. `uri` is ignored for HADOOP.\n',
        ),
      ),
    ),
    authenticationParameters: v.optional(AuthenticationParametersSchema),
    serviceIdentity: v.optional(ServiceIdentityInfoSchema),
    properties: v.optional(
      v.pipe(v.record(v.string(), v.string()), v.description('Additional connection properties')),
    ),
  }),
  v.description(
    'A connection configuration representing a remote catalog service. IMPORTANT - Specifying a ConnectionConfigInfo in an ExternalCatalog is currently an experimental API and is subject to change. The authenticationParameters field is required when creating an external catalog; a request without it is rejected with HTTP 400.',
  ),
)

export type ConnectionConfigInfoSchema = v.InferOutput<typeof ConnectionConfigInfoSchema>

export const ExternalCatalogSchema = v.pipe(
  v.intersect([
    CatalogSchema,
    v.partial(v.object({ connectionConfigInfo: ConnectionConfigInfoSchema })),
  ]),
  v.description('An externally managed catalog'),
)

export type ExternalCatalogSchema = v.InferOutput<typeof ExternalCatalogSchema>

export const IcebergRestConnectionConfigInfoSchema = v.pipe(
  ConnectionConfigInfoSchema,
  v.description('Configuration necessary for connecting to an Iceberg REST Catalog'),
)

export type IcebergRestConnectionConfigInfoSchema = v.InferOutput<
  typeof IcebergRestConnectionConfigInfoSchema
>

export const HadoopConnectionConfigInfoSchema = v.pipe(
  ConnectionConfigInfoSchema,
  v.description(
    'Configuration necessary for connecting to a Hadoop Catalog. The catalog is initialized from\n`warehouse`; `uri` is ignored.\n',
  ),
)

export type HadoopConnectionConfigInfoSchema = v.InferOutput<
  typeof HadoopConnectionConfigInfoSchema
>

export const HiveConnectionConfigInfoSchema = v.pipe(
  ConnectionConfigInfoSchema,
  v.description('Configuration necessary for connecting to a Hive Catalog'),
)

export type HiveConnectionConfigInfoSchema = v.InferOutput<typeof HiveConnectionConfigInfoSchema>

export const BigQueryMetastoreConnectionConfigInfoSchema = v.pipe(
  ConnectionConfigInfoSchema,
  v.description(
    'Configuration necessary for connecting to a BigQuery Metastore Catalog.\nRequired properties in the properties map:\n- gcp.bigquery.project-id: The GCP project ID\n- warehouse: The warehouse location for the BigQuery Metastore Catalog\n',
  ),
)

export type BigQueryMetastoreConnectionConfigInfoSchema = v.InferOutput<
  typeof BigQueryMetastoreConnectionConfigInfoSchema
>

export const GcpAuthenticationParametersSchema = v.pipe(
  AuthenticationParametersSchema,
  v.description('Uses GCP authentication from the Iceberg codebase'),
)

export type GcpAuthenticationParametersSchema = v.InferOutput<
  typeof GcpAuthenticationParametersSchema
>

export const OAuthClientCredentialsParametersSchema = v.pipe(
  AuthenticationParametersSchema,
  v.description('OAuth authentication based on client_id/client_secret'),
)

export type OAuthClientCredentialsParametersSchema = v.InferOutput<
  typeof OAuthClientCredentialsParametersSchema
>

export const BearerAuthenticationParametersSchema = v.pipe(
  AuthenticationParametersSchema,
  v.description('Bearer authentication directly embedded in request auth headers'),
)

export type BearerAuthenticationParametersSchema = v.InferOutput<
  typeof BearerAuthenticationParametersSchema
>

export const SigV4AuthenticationParametersSchema = v.pipe(
  AuthenticationParametersSchema,
  v.description('AWS Signature Version 4 authentication'),
)

export type SigV4AuthenticationParametersSchema = v.InferOutput<
  typeof SigV4AuthenticationParametersSchema
>

export const ImplicitAuthenticationParametersSchema = v.pipe(
  AuthenticationParametersSchema,
  v.description(
    'Polaris does not explicitly accept any authentication parameters for the connection. Authentication parameters found in the environment and/or configuration files will be used for this connection.',
  ),
)

export type ImplicitAuthenticationParametersSchema = v.InferOutput<
  typeof ImplicitAuthenticationParametersSchema
>

export const AwsStorageConfigInfoSchema = v.pipe(
  v.intersect([
    StorageConfigInfoSchema,
    v.object({
      roleArn: v.optional(
        v.pipe(
          v.string(),
          v.description('the aws role arn that grants privileges on the S3 buckets'),
          v.metadata({ examples: ['arn:aws:iam::123456789001:principal/abc1-b-self1234'] }),
        ),
      ),
      externalId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'an optional external id used to establish a trust relationship with AWS in the trust policy',
          ),
        ),
      ),
      userArn: v.optional(
        v.pipe(
          v.string(),
          v.description('the aws user arn used to assume the aws role'),
          v.metadata({ examples: ['arn:aws:iam::123456789001:user/abc1-b-self1234'] }),
        ),
      ),
      currentKmsKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Deprecated. Use encryptionKeys instead. The AWS KMS key ARN used to encrypt and decrypt S3 data.',
          ),
          v.metadata({
            examples: [
              'arn:aws:kms:us-east-1:123456789001:key/12345678-1234-1234-1234-123456789012',
            ],
            deprecated: true,
          }),
        ),
      ),
      allowedKmsKeys: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Deprecated. Use encryptionKeys instead. The list of KMS keys that this catalog and its clients may use to encrypt and decrypt S3 data.',
          ),
          v.metadata({
            examples: [
              ['arn:aws:kms:us-east-1:123456789001:key/12345678-1234-1234-1234-123456789012'],
            ],
            deprecated: true,
          }),
        ),
      ),
      encryptionKeys: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A list of KMS keys that can be used to encrypt S3 data. These keys are also granted decryption permissions.',
          ),
          v.metadata({
            examples: [
              ['arn:aws:kms:us-east-1:123456789001:key/12345678-1234-1234-1234-123456789012'],
            ],
          }),
        ),
      ),
      decryptionKeys: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A list of KMS keys that can be used to decrypt S3 data. Keeping this list separate from encryptionKeys is recommended, though overlapping keys are allowed.',
          ),
          v.metadata({
            examples: [
              ['arn:aws:kms:us-east-1:123456789001:key/12345678-1234-1234-1234-123456789012'],
            ],
          }),
        ),
      ),
      region: v.optional(
        v.pipe(
          v.string(),
          v.description('the aws region where data is stored'),
          v.metadata({ examples: ['us-east-2'] }),
        ),
      ),
      endpoint: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'endpoint for S3 requests (optional). Clients always see this value (if it is set). Polaris Servers may be configured to use a different endpoint URI via the `endpointInternal` property.',
          ),
          v.metadata({ examples: ['https://s3.example.com:1234'] }),
        ),
      ),
      stsEndpoint: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "endpoint for STS requests made by the Polaris Server (optional). If not set, defaults to 'endpointInternal' (which in turn defaults to `endpoint`).",
          ),
          v.metadata({ examples: ['https://sts.example.com:1234'] }),
        ),
      ),
      stsUnavailable: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'if set to `true`, instructs Polaris Servers to avoid using the STS endpoints when obtaining credentials for accessing data and metadata files within the related catalog. Setting this property to `true` effectively disables vending storage credentials to clients. This setting is intended for configuring catalogs with S3-compatible storage implementations that do not support STS.',
          ),
        ),
      ),
      endpointInternal: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'endpoint for S3 requests made by the Polaris Server (optional). If set, Polaris Service will use this value instead of `endpoint`. If not set, defaults to `endpoint`. Iceberg REST API clients never see this value.',
          ),
          v.metadata({ examples: ['https://s3.internal.example.com:1234'] }),
        ),
      ),
      pathStyleAccess: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          "Whether S3 requests to files in this catalog should use 'path-style addressing for buckets'.",
        ),
        v.metadata({ examples: [true] }),
      ),
      kmsUnavailable: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'if set to `true`, instructs Polaris Servers to avoid adding KMS key policies.',
          ),
        ),
      ),
      credentialVendingMechanism: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "How Polaris vends subscoped storage credentials for this catalog. Leave the field empty\nto use the server's default mechanism, which is STS in Apache Polaris.\n\nApache Polaris supports these values:\n- `STS`: STS AssumeRole against the configured role.\n- `R2_LOCAL_SIGNING`: temporary Cloudflare R2 credentials that the server signs\n  locally, scoped to the table's location.\n\nLater releases may add values. The server returns HTTP 400 for a value it does not\nsupport.\n",
          ),
          v.metadata({ examples: ['STS'] }),
        ),
      ),
    }),
  ]),
  v.description('aws storage configuration info'),
)

export type AwsStorageConfigInfoSchema = v.InferOutput<typeof AwsStorageConfigInfoSchema>

export const AzureStorageConfigInfoSchema = v.pipe(
  v.intersect([
    StorageConfigInfoSchema,
    v.object({
      tenantId: v.pipe(
        v.string(),
        v.description('the tenant id that the storage accounts belong to'),
      ),
      multiTenantAppName: v.optional(
        v.pipe(v.string(), v.description('the name of the azure client application')),
      ),
      consentUrl: v.optional(
        v.pipe(v.string(), v.description('URL to the Azure permissions request page')),
      ),
      hierarchical: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "If set to `true`, instructs Polaris Servers to scope SAS tokens down to the most specific path in the storage container (in most cases the table's base location). This flag should be set only if hierarchical namespace is enabled in the Azure storage account. Using this feature with  non-hierarchical storage will lead to storage authorization errors in runtime in most cases.",
          ),
        ),
      ),
    }),
  ]),
  v.description('azure storage configuration info'),
)

export type AzureStorageConfigInfoSchema = v.InferOutput<typeof AzureStorageConfigInfoSchema>

export const GcpStorageConfigInfoSchema = v.pipe(
  v.intersect([
    StorageConfigInfoSchema,
    v.partial(
      v.object({
        gcsServiceAccount: v.pipe(
          v.string(),
          v.description('a Google cloud storage service account'),
        ),
      }),
    ),
  ]),
  v.description('gcp storage configuration info'),
)

export type GcpStorageConfigInfoSchema = v.InferOutput<typeof GcpStorageConfigInfoSchema>

export const FileStorageConfigInfoSchema = v.pipe(
  StorageConfigInfoSchema,
  v.description('file storage configuration info'),
)

export type FileStorageConfigInfoSchema = v.InferOutput<typeof FileStorageConfigInfoSchema>

export const AwsIamServiceIdentityInfoSchema = ServiceIdentityInfoSchema

export type AwsIamServiceIdentityInfoSchema = v.InferOutput<typeof AwsIamServiceIdentityInfoSchema>

export const UpdateCatalogRequestSchema = v.pipe(
  v.partial(
    v.object({
      currentEntityVersion: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
        ),
      ),
      properties: v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description(
          'If omitted or null, the catalog properties remain unchanged. Otherwise this map replaces the current catalog properties, so an empty map clears them.',
        ),
      ),
      storageConfigInfo: StorageConfigInfoSchema,
    }),
  ),
  v.description(
    'Updates to apply to a Catalog. Any fields which are required in the Catalog will remain unaltered if omitted from the contents of this Update request.',
  ),
)

export type UpdateCatalogRequestSchema = v.InferOutput<typeof UpdateCatalogRequestSchema>

export const PrincipalSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
      v.minCodePoints(1),
      v.maxCodePoints(256),
    ),
    clientId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The output-only OAuth clientId associated with this principal if applicable',
        ),
      ),
    ),
    properties: v.optional(v.record(v.string(), v.string())),
    createTimestamp: v.optional(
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
    lastUpdateTimestamp: v.optional(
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
    entityVersion: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The version of the principal object used to determine if the principal metadata has changed',
        ),
      ),
    ),
  }),
  v.description('A Polaris principal.'),
)

export type PrincipalSchema = v.InferOutput<typeof PrincipalSchema>

export const PrincipalsSchema = v.pipe(
  v.object({ principals: v.array(PrincipalSchema) }),
  v.description('A list of Principals'),
)

export type PrincipalsSchema = v.InferOutput<typeof PrincipalsSchema>

export const PrincipalWithCredentialsSchema = v.pipe(
  v.object({
    principal: PrincipalSchema,
    credentials: v.partial(v.object({ clientId: v.string(), clientSecret: v.string() })),
  }),
  v.description(
    'A user with its client id and secret. This type is returned when a new principal is created or when its credentials are rotated',
  ),
)

export type PrincipalWithCredentialsSchema = v.InferOutput<typeof PrincipalWithCredentialsSchema>

export const CreatePrincipalRequestSchema = v.object({
  principal: PrincipalSchema,
  credentialRotationRequired: v.optional(
    v.pipe(
      v.boolean(),
      v.description('If true, the initial credentials can only be used to call rotateCredentials'),
    ),
  ),
})

export type CreatePrincipalRequestSchema = v.InferOutput<typeof CreatePrincipalRequestSchema>

export const UpdatePrincipalRequestSchema = v.pipe(
  v.object({
    currentEntityVersion: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
      ),
    ),
    properties: v.pipe(
      v.nullable(v.record(v.string(), v.string())),
      v.description(
        'If null, the principal properties remain unchanged. Otherwise this map replaces the current principal properties, so an empty map clears them.',
      ),
    ),
  }),
  v.description('Updates to apply to a Principal'),
)

export type UpdatePrincipalRequestSchema = v.InferOutput<typeof UpdatePrincipalRequestSchema>

export const ResetPrincipalRequestSchema = v.partial(
  v.object({
    clientId: v.pipe(
      v.string(),
      v.description(
        'Optional client ID to set for the principal. Must be a valid client ID previously generated by this service.\n',
      ),
    ),
    clientSecret: v.pipe(
      v.string(),
      v.description(
        'Optional client secret to set for the principal. Polaris service implementations may impose extra requirements on what is accepted as a secret (special chars, length, etc.)\n',
      ),
    ),
  }),
)

export type ResetPrincipalRequestSchema = v.InferOutput<typeof ResetPrincipalRequestSchema>

export const PrincipalRoleSchema = v.object({
  name: v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
      v.minCodePoints(1),
      v.maxCodePoints(256),
    ),
    v.description('The name of the role'),
  ),
  federated: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether the principal role is a federated role (that is, managed by an external identity provider)',
    ),
  ),
  properties: v.optional(v.record(v.string(), v.string())),
  createTimestamp: v.optional(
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
  lastUpdateTimestamp: v.optional(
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
  entityVersion: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The version of the principal role object used to determine if the principal role metadata has changed',
      ),
    ),
  ),
})

export type PrincipalRoleSchema = v.InferOutput<typeof PrincipalRoleSchema>

export const PrincipalRolesSchema = v.object({ roles: v.array(PrincipalRoleSchema) })

export type PrincipalRolesSchema = v.InferOutput<typeof PrincipalRolesSchema>

export const GrantPrincipalRoleRequestSchema = v.object({ principalRole: PrincipalRoleSchema })

export type GrantPrincipalRoleRequestSchema = v.InferOutput<typeof GrantPrincipalRoleRequestSchema>

export const CreatePrincipalRoleRequestSchema = v.object({ principalRole: PrincipalRoleSchema })

export type CreatePrincipalRoleRequestSchema = v.InferOutput<
  typeof CreatePrincipalRoleRequestSchema
>

export const UpdatePrincipalRoleRequestSchema = v.pipe(
  v.object({
    currentEntityVersion: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
      ),
    ),
    properties: v.pipe(
      v.nullable(v.record(v.string(), v.string())),
      v.description(
        'If null, the principal role properties remain unchanged. Otherwise this map replaces the current principal role properties, so an empty map clears them.',
      ),
    ),
  }),
  v.description('Updates to apply to a Principal Role'),
)

export type UpdatePrincipalRoleRequestSchema = v.InferOutput<
  typeof UpdatePrincipalRoleRequestSchema
>

export const CatalogRoleSchema = v.object({
  name: v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
      v.minCodePoints(1),
      v.maxCodePoints(256),
    ),
    v.description('The name of the role'),
  ),
  properties: v.optional(v.record(v.string(), v.string())),
  createTimestamp: v.optional(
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
  lastUpdateTimestamp: v.optional(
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
  entityVersion: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The version of the catalog role object used to determine if the catalog role metadata has changed',
      ),
    ),
  ),
})

export type CatalogRoleSchema = v.InferOutput<typeof CatalogRoleSchema>

export const CatalogRolesSchema = v.object({
  roles: v.pipe(v.array(CatalogRoleSchema), v.description('The list of catalog roles')),
})

export type CatalogRolesSchema = v.InferOutput<typeof CatalogRolesSchema>

export const GrantCatalogRoleRequestSchema = v.object({ catalogRole: CatalogRoleSchema })

export type GrantCatalogRoleRequestSchema = v.InferOutput<typeof GrantCatalogRoleRequestSchema>

export const CreateCatalogRoleRequestSchema = v.object({ catalogRole: CatalogRoleSchema })

export type CreateCatalogRoleRequestSchema = v.InferOutput<typeof CreateCatalogRoleRequestSchema>

export const UpdateCatalogRoleRequestSchema = v.pipe(
  v.object({
    currentEntityVersion: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
      ),
    ),
    properties: v.pipe(
      v.nullable(v.record(v.string(), v.string())),
      v.description(
        'If null, the catalog role properties remain unchanged. Otherwise this map replaces the current catalog role properties, so an empty map clears them.',
      ),
    ),
  }),
  v.description('Updates to apply to a Catalog Role'),
)

export type UpdateCatalogRoleRequestSchema = v.InferOutput<typeof UpdateCatalogRoleRequestSchema>

export const ViewPrivilegeSchema = v.picklist([
  'CATALOG_MANAGE_ACCESS',
  'VIEW_DROP',
  'VIEW_LIST',
  'VIEW_READ_PROPERTIES',
  'VIEW_WRITE_PROPERTIES',
  'VIEW_FULL_METADATA',
  'VIEW_READ_LINEAGE',
  'VIEW_INGEST_LINEAGE',
])

export type ViewPrivilegeSchema = v.InferOutput<typeof ViewPrivilegeSchema>

export const TablePrivilegeSchema = v.picklist([
  'CATALOG_MANAGE_ACCESS',
  'TABLE_DROP',
  'TABLE_LIST',
  'TABLE_READ_PROPERTIES',
  'TABLE_WRITE_PROPERTIES',
  'TABLE_READ_DATA',
  'TABLE_WRITE_DATA',
  'TABLE_READ_METRICS',
  'TABLE_FULL_METADATA',
  'TABLE_ATTACH_POLICY',
  'TABLE_DETACH_POLICY',
  'TABLE_ASSIGN_UUID',
  'TABLE_UPGRADE_FORMAT_VERSION',
  'TABLE_ADD_SCHEMA',
  'TABLE_SET_CURRENT_SCHEMA',
  'TABLE_ADD_PARTITION_SPEC',
  'TABLE_ADD_SORT_ORDER',
  'TABLE_SET_DEFAULT_SORT_ORDER',
  'TABLE_ADD_SNAPSHOT',
  'TABLE_SET_SNAPSHOT_REF',
  'TABLE_REMOVE_SNAPSHOTS',
  'TABLE_REMOVE_SNAPSHOT_REF',
  'TABLE_SET_LOCATION',
  'TABLE_SET_PROPERTIES',
  'TABLE_REMOVE_PROPERTIES',
  'TABLE_SET_STATISTICS',
  'TABLE_REMOVE_STATISTICS',
  'TABLE_REMOVE_PARTITION_SPECS',
  'TABLE_MANAGE_STRUCTURE',
  'TABLE_READ_LINEAGE',
  'TABLE_INGEST_LINEAGE',
])

export type TablePrivilegeSchema = v.InferOutput<typeof TablePrivilegeSchema>

export const SemanticModelPrivilegeSchema = v.picklist([
  'CATALOG_MANAGE_ACCESS',
  'SEMANTIC_MODEL_READ',
  'SEMANTIC_MODEL_WRITE',
  'SEMANTIC_MODEL_DROP',
  'SEMANTIC_MODEL_FULL_METADATA',
  'SEMANTIC_MODEL_MANAGE_GRANTS_ON_SECURABLE',
])

export type SemanticModelPrivilegeSchema = v.InferOutput<typeof SemanticModelPrivilegeSchema>

export const PolicyPrivilegeSchema = v.picklist([
  'CATALOG_MANAGE_ACCESS',
  'POLICY_READ',
  'POLICY_DROP',
  'POLICY_WRITE',
  'POLICY_LIST',
  'POLICY_FULL_METADATA',
  'POLICY_ATTACH',
  'POLICY_DETACH',
])

export type PolicyPrivilegeSchema = v.InferOutput<typeof PolicyPrivilegeSchema>

export const NamespacePrivilegeSchema = v.picklist([
  'SEMANTIC_MODEL_LIST',
  'SEMANTIC_MODEL_CREATE',
  'SEMANTIC_MODEL_READ',
  'SEMANTIC_MODEL_WRITE',
  'SEMANTIC_MODEL_DROP',
  'SEMANTIC_MODEL_FULL_METADATA',
  'SEMANTIC_MODEL_MANAGE_GRANTS_ON_SECURABLE',
  'CATALOG_MANAGE_ACCESS',
  'CATALOG_MANAGE_CONTENT',
  'CATALOG_MANAGE_METADATA',
  'NAMESPACE_CREATE',
  'TABLE_CREATE',
  'VIEW_CREATE',
  'NAMESPACE_DROP',
  'TABLE_DROP',
  'VIEW_DROP',
  'NAMESPACE_LIST',
  'TABLE_LIST',
  'VIEW_LIST',
  'NAMESPACE_READ_PROPERTIES',
  'TABLE_READ_PROPERTIES',
  'VIEW_READ_PROPERTIES',
  'NAMESPACE_WRITE_PROPERTIES',
  'TABLE_WRITE_PROPERTIES',
  'VIEW_WRITE_PROPERTIES',
  'TABLE_READ_DATA',
  'TABLE_WRITE_DATA',
  'TABLE_READ_METRICS',
  'NAMESPACE_FULL_METADATA',
  'TABLE_FULL_METADATA',
  'VIEW_FULL_METADATA',
  'POLICY_CREATE',
  'POLICY_WRITE',
  'POLICY_READ',
  'POLICY_DROP',
  'POLICY_LIST',
  'POLICY_FULL_METADATA',
  'NAMESPACE_ATTACH_POLICY',
  'NAMESPACE_DETACH_POLICY',
  'TABLE_ASSIGN_UUID',
  'TABLE_UPGRADE_FORMAT_VERSION',
  'TABLE_ADD_SCHEMA',
  'TABLE_SET_CURRENT_SCHEMA',
  'TABLE_ADD_PARTITION_SPEC',
  'TABLE_ADD_SORT_ORDER',
  'TABLE_SET_DEFAULT_SORT_ORDER',
  'TABLE_ADD_SNAPSHOT',
  'TABLE_SET_SNAPSHOT_REF',
  'TABLE_REMOVE_SNAPSHOTS',
  'TABLE_REMOVE_SNAPSHOT_REF',
  'TABLE_SET_LOCATION',
  'TABLE_SET_PROPERTIES',
  'TABLE_REMOVE_PROPERTIES',
  'TABLE_SET_STATISTICS',
  'TABLE_REMOVE_STATISTICS',
  'TABLE_REMOVE_PARTITION_SPECS',
  'TABLE_MANAGE_STRUCTURE',
  'TABLE_READ_LINEAGE',
  'TABLE_INGEST_LINEAGE',
  'VIEW_READ_LINEAGE',
  'VIEW_INGEST_LINEAGE',
])

export type NamespacePrivilegeSchema = v.InferOutput<typeof NamespacePrivilegeSchema>

export const CatalogPrivilegeSchema = v.picklist([
  'SEMANTIC_MODEL_LIST',
  'SEMANTIC_MODEL_CREATE',
  'SEMANTIC_MODEL_READ',
  'SEMANTIC_MODEL_WRITE',
  'SEMANTIC_MODEL_DROP',
  'SEMANTIC_MODEL_FULL_METADATA',
  'SEMANTIC_MODEL_MANAGE_GRANTS_ON_SECURABLE',
  'CATALOG_MANAGE_ACCESS',
  'CATALOG_MANAGE_CONTENT',
  'CATALOG_MANAGE_METADATA',
  'CATALOG_READ_PROPERTIES',
  'CATALOG_READ_CONFIG',
  'CATALOG_WRITE_PROPERTIES',
  'NAMESPACE_CREATE',
  'TABLE_CREATE',
  'VIEW_CREATE',
  'NAMESPACE_DROP',
  'TABLE_DROP',
  'VIEW_DROP',
  'NAMESPACE_LIST',
  'TABLE_LIST',
  'VIEW_LIST',
  'NAMESPACE_READ_PROPERTIES',
  'TABLE_READ_PROPERTIES',
  'VIEW_READ_PROPERTIES',
  'NAMESPACE_WRITE_PROPERTIES',
  'TABLE_WRITE_PROPERTIES',
  'VIEW_WRITE_PROPERTIES',
  'TABLE_READ_DATA',
  'TABLE_WRITE_DATA',
  'TABLE_READ_METRICS',
  'NAMESPACE_FULL_METADATA',
  'TABLE_FULL_METADATA',
  'VIEW_FULL_METADATA',
  'POLICY_CREATE',
  'POLICY_WRITE',
  'POLICY_READ',
  'POLICY_DROP',
  'POLICY_LIST',
  'POLICY_FULL_METADATA',
  'CATALOG_ATTACH_POLICY',
  'CATALOG_DETACH_POLICY',
  'TABLE_ASSIGN_UUID',
  'TABLE_UPGRADE_FORMAT_VERSION',
  'TABLE_ADD_SCHEMA',
  'TABLE_SET_CURRENT_SCHEMA',
  'TABLE_ADD_PARTITION_SPEC',
  'TABLE_ADD_SORT_ORDER',
  'TABLE_SET_DEFAULT_SORT_ORDER',
  'TABLE_ADD_SNAPSHOT',
  'TABLE_SET_SNAPSHOT_REF',
  'TABLE_REMOVE_SNAPSHOTS',
  'TABLE_REMOVE_SNAPSHOT_REF',
  'TABLE_SET_LOCATION',
  'TABLE_SET_PROPERTIES',
  'TABLE_REMOVE_PROPERTIES',
  'TABLE_SET_STATISTICS',
  'TABLE_REMOVE_STATISTICS',
  'TABLE_REMOVE_PARTITION_SPECS',
  'TABLE_MANAGE_STRUCTURE',
  'TABLE_READ_LINEAGE',
  'TABLE_INGEST_LINEAGE',
  'VIEW_READ_LINEAGE',
  'VIEW_INGEST_LINEAGE',
])

export type CatalogPrivilegeSchema = v.InferOutput<typeof CatalogPrivilegeSchema>

export const GrantResourceSchema = v.object({
  type: v.picklist(['catalog', 'namespace', 'table', 'view', 'policy', 'semantic-model']),
})

export type GrantResourceSchema = v.InferOutput<typeof GrantResourceSchema>

export const AddGrantRequestSchema = v.object({ grant: GrantResourceSchema })

export type AddGrantRequestSchema = v.InferOutput<typeof AddGrantRequestSchema>

export const RevokeGrantRequestSchema = v.object({ grant: GrantResourceSchema })

export type RevokeGrantRequestSchema = v.InferOutput<typeof RevokeGrantRequestSchema>

export const ViewGrantSchema = v.intersect([
  GrantResourceSchema,
  v.object({
    namespace: v.array(v.string()),
    viewName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
    privilege: ViewPrivilegeSchema,
  }),
])

export type ViewGrantSchema = v.InferOutput<typeof ViewGrantSchema>

export const TableGrantSchema = v.intersect([
  GrantResourceSchema,
  v.object({
    namespace: v.array(v.string()),
    tableName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
    privilege: TablePrivilegeSchema,
  }),
])

export type TableGrantSchema = v.InferOutput<typeof TableGrantSchema>

export const SemanticModelGrantSchema = v.intersect([
  GrantResourceSchema,
  v.object({
    namespace: v.array(v.string()),
    semanticModelName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
    privilege: SemanticModelPrivilegeSchema,
  }),
])

export type SemanticModelGrantSchema = v.InferOutput<typeof SemanticModelGrantSchema>

export const PolicyGrantSchema = v.intersect([
  GrantResourceSchema,
  v.object({
    namespace: v.array(v.string()),
    policyName: v.string(),
    privilege: PolicyPrivilegeSchema,
  }),
])

export type PolicyGrantSchema = v.InferOutput<typeof PolicyGrantSchema>

export const NamespaceGrantSchema = v.intersect([
  GrantResourceSchema,
  v.object({ namespace: v.array(v.string()), privilege: NamespacePrivilegeSchema }),
])

export type NamespaceGrantSchema = v.InferOutput<typeof NamespaceGrantSchema>

export const CatalogGrantSchema = v.intersect([
  GrantResourceSchema,
  v.object({ privilege: CatalogPrivilegeSchema }),
])

export type CatalogGrantSchema = v.InferOutput<typeof CatalogGrantSchema>

export const GrantResourcesSchema = v.object({ grants: v.array(GrantResourceSchema) })

export type GrantResourcesSchema = v.InferOutput<typeof GrantResourcesSchema>
