import * as z from 'zod'

export const CatalogIdStringSchema = z.string().min(1).max(255)

export type CatalogIdStringSchema = z.infer<typeof CatalogIdStringSchema>

export const LFTagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u)
  .min(1)
  .max(128)

export type LFTagKeySchema = z.infer<typeof LFTagKeySchema>

export const LFTagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\*\/=+\-@%]*)$/u)
  .min(0)
  .max(256)

export type LFTagValueSchema = z.infer<typeof LFTagValueSchema>

export const TagValueListSchema = z.array(LFTagValueSchema).min(1).max(50)

export type TagValueListSchema = z.infer<typeof TagValueListSchema>

export const LFTagPairSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    TagKey: z.intersection(
      LFTagKeySchema,
      z.any().meta({ description: 'The key-name for the LF-tag.' }),
    ),
    TagValues: z.intersection(
      TagValueListSchema,
      z.any().meta({ description: 'A list of possible values an attribute can take.' }),
    ),
  })
  .meta({ description: 'A structure containing an LF-tag key-value pair.' })

export type LFTagPairSchema = z.infer<typeof LFTagPairSchema>

export const NameStringSchema = z.string().min(1).max(255)

export type NameStringSchema = z.infer<typeof NameStringSchema>

export const DescriptionStringSchema = z.string().min(0).max(2048)

export type DescriptionStringSchema = z.infer<typeof DescriptionStringSchema>

export const ErrorDetailSchema = z
  .object({
    ErrorCode: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The code associated with this error.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'A message describing the error.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about an error.' })

export type ErrorDetailSchema = z.infer<typeof ErrorDetailSchema>

export const LFTagErrorSchema = z
  .object({
    LFTag: z
      .intersection(LFTagPairSchema, z.any().meta({ description: 'The key-name of the LF-tag.' }))
      .exactOptional(),
    Error: z
      .intersection(
        ErrorDetailSchema,
        z
          .any()
          .meta({
            description: 'An error that occurred with the attachment or detachment of the LF-tag.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure containing an error related to a <code>TagResource</code> or <code>UnTagResource</code> operation.',
  })

export type LFTagErrorSchema = z.infer<typeof LFTagErrorSchema>

export const LFTagErrorsSchema = z.array(LFTagErrorSchema)

export type LFTagErrorsSchema = z.infer<typeof LFTagErrorsSchema>

export const AddLFTagsToResourceResponseSchema = z.object({
  Failures: z
    .intersection(
      LFTagErrorsSchema,
      z.any().meta({ description: 'A list of failures to tag the resource.' }),
    )
    .exactOptional(),
})

export type AddLFTagsToResourceResponseSchema = z.infer<typeof AddLFTagsToResourceResponseSchema>

export const CatalogResourceSchema = z
  .object({})
  .meta({ description: 'A structure for the catalog object.' })

export type CatalogResourceSchema = z.infer<typeof CatalogResourceSchema>

export const DatabaseResourceSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      NameStringSchema,
      z
        .any()
        .meta({ description: 'The name of the database resource. Unique to the Data Catalog.' }),
    ),
  })
  .meta({ description: 'A structure for the database object.' })

export type DatabaseResourceSchema = z.infer<typeof DatabaseResourceSchema>

export const TableWildcardSchema = z
  .object({})
  .meta({ description: 'A wildcard object representing every table under a database.' })

export type TableWildcardSchema = z.infer<typeof TableWildcardSchema>

export const TableResourceSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
          }),
      )
      .exactOptional(),
    DatabaseName: z.intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the database for the table. Unique to a Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database privileges to a principal. ',
        }),
    ),
    Name: z
      .intersection(NameStringSchema, z.any().meta({ description: 'The name of the table.' }))
      .exactOptional(),
    TableWildcard: z
      .intersection(
        TableWildcardSchema,
        z
          .any()
          .meta({
            description:
              '<p>A wildcard object representing every table under a database.</p> <p>At least one of <code>TableResource$Name</code> or <code>TableResource$TableWildcard</code> is required.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure for the table object. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
  })

export type TableResourceSchema = z.infer<typeof TableResourceSchema>

export const ColumnNamesSchema = z.array(NameStringSchema)

export type ColumnNamesSchema = z.infer<typeof ColumnNamesSchema>

export const ColumnWildcardSchema = z
  .object({
    ExcludedColumnNames: z
      .intersection(
        ColumnNamesSchema,
        z
          .any()
          .meta({
            description: 'Excludes column names. Any column with this name will be excluded.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A wildcard object, consisting of an optional list of excluded column names or indexes.',
  })

export type ColumnWildcardSchema = z.infer<typeof ColumnWildcardSchema>

export const TableWithColumnsResourceSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
          }),
      )
      .exactOptional(),
    DatabaseName: z.intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the database for the table with columns resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database privileges to a principal. ',
        }),
    ),
    Name: z.intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the table resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
        }),
    ),
    ColumnNames: z
      .intersection(
        ColumnNamesSchema,
        z
          .any()
          .meta({
            description:
              'The list of column names for the table. At least one of <code>ColumnNames</code> or <code>ColumnWildcard</code> is required.',
          }),
      )
      .exactOptional(),
    ColumnWildcard: z
      .intersection(
        ColumnWildcardSchema,
        z
          .any()
          .meta({
            description:
              'A wildcard specified by a <code>ColumnWildcard</code> object. At least one of <code>ColumnNames</code> or <code>ColumnWildcard</code> is required.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A structure for a table with columns object. This object is only used when granting a SELECT permission.</p> <p>This object must take a value for at least one of <code>ColumnsNames</code>, <code>ColumnsIndexes</code>, or <code>ColumnsWildcard</code>.</p>',
  })

export type TableWithColumnsResourceSchema = z.infer<typeof TableWithColumnsResourceSchema>

export const ResourceArnStringSchema = z.string()

export type ResourceArnStringSchema = z.infer<typeof ResourceArnStringSchema>

export const DataLocationResourceSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog where the location is registered with Lake Formation. By default, it is the account ID of the caller.',
          }),
      )
      .exactOptional(),
    ResourceArn: z.intersection(
      ResourceArnStringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) that uniquely identifies the data location resource.',
        }),
    ),
  })
  .meta({
    description:
      'A structure for a data location object where permissions are granted or revoked. ',
  })

export type DataLocationResourceSchema = z.infer<typeof DataLocationResourceSchema>

export const DataCellsFilterResourceSchema = z
  .object({
    TableCatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z.any().meta({ description: 'The ID of the catalog to which the table belongs.' }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'A database in the Glue Data Catalog.' }),
      )
      .exactOptional(),
    TableName: z
      .intersection(NameStringSchema, z.any().meta({ description: 'The name of the table.' }))
      .exactOptional(),
    Name: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of the data cells filter. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure for a data cells filter resource. ' })

export type DataCellsFilterResourceSchema = z.infer<typeof DataCellsFilterResourceSchema>

export const LFTagKeyResourceSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    TagKey: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The key-name for the LF-tag.' }),
    ),
    TagValues: z.intersection(
      TagValueListSchema,
      z.any().meta({ description: 'A list of possible values an attribute can take.' }),
    ),
  })
  .meta({ description: 'A structure containing an LF-tag key and values for a resource.' })

export type LFTagKeyResourceSchema = z.infer<typeof LFTagKeyResourceSchema>

export const ResourceTypeSchema = z.enum(['DATABASE', 'TABLE'])

export type ResourceTypeSchema = z.infer<typeof ResourceTypeSchema>

export const LFTagSchema = z
  .object({
    TagKey: z.intersection(
      LFTagKeySchema,
      z.any().meta({ description: 'The key-name for the LF-tag.' }),
    ),
    TagValues: z.intersection(
      TagValueListSchema,
      z.any().meta({ description: 'A list of possible values an attribute can take.' }),
    ),
  })
  .meta({
    description:
      "A structure that allows an admin to grant user permissions on certain conditions. For example, granting a role access to all columns that do not have the LF-tag 'PII' in tables that have the LF-tag 'Prod'.",
  })

export type LFTagSchema = z.infer<typeof LFTagSchema>

export const ExpressionSchema = z.array(LFTagSchema)

export type ExpressionSchema = z.infer<typeof ExpressionSchema>

export const LFTagPolicyResourceSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    ResourceType: z.intersection(
      ResourceTypeSchema,
      z.any().meta({ description: 'The resource type for which the LF-tag policy applies.' }),
    ),
    Expression: z.intersection(
      ExpressionSchema,
      z
        .any()
        .meta({
          description: "A list of LF-tag conditions that apply to the resource's LF-tag policy.",
        }),
    ),
  })
  .meta({
    description:
      "A structure containing a list of LF-tag conditions that apply to a resource's LF-tag policy.",
  })

export type LFTagPolicyResourceSchema = z.infer<typeof LFTagPolicyResourceSchema>

export const EntityNotFoundExceptionSchema = z.any()

export type EntityNotFoundExceptionSchema = z.infer<typeof EntityNotFoundExceptionSchema>

export const InvalidInputExceptionSchema = z.any()

export type InvalidInputExceptionSchema = z.infer<typeof InvalidInputExceptionSchema>

export const InternalServiceExceptionSchema = z.any()

export type InternalServiceExceptionSchema = z.infer<typeof InternalServiceExceptionSchema>

export const OperationTimeoutExceptionSchema = z.any()

export type OperationTimeoutExceptionSchema = z.infer<typeof OperationTimeoutExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedExceptionSchema = z.infer<typeof AccessDeniedExceptionSchema>

export const ConcurrentModificationExceptionSchema = z.any()

export type ConcurrentModificationExceptionSchema = z.infer<
  typeof ConcurrentModificationExceptionSchema
>

export const AccessKeyIdStringSchema = z.string()

export type AccessKeyIdStringSchema = z.infer<typeof AccessKeyIdStringSchema>

export const SecretAccessKeyStringSchema = z.string()

export type SecretAccessKeyStringSchema = z.infer<typeof SecretAccessKeyStringSchema>

export const SessionTokenStringSchema = z.string()

export type SessionTokenStringSchema = z.infer<typeof SessionTokenStringSchema>

export const ExpirationTimestampSchema = z.iso.datetime({ offset: true })

export type ExpirationTimestampSchema = z.infer<typeof ExpirationTimestampSchema>

export const AssumeDecoratedRoleWithSAMLResponseSchema = z.object({
  AccessKeyId: z
    .intersection(
      AccessKeyIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The access key ID for the temporary credentials. (The access key consists of an access key ID and a secret key).',
        }),
    )
    .exactOptional(),
  SecretAccessKey: z
    .intersection(
      SecretAccessKeyStringSchema,
      z
        .any()
        .meta({
          description:
            'The secret key for the temporary credentials. (The access key consists of an access key ID and a secret key).',
        }),
    )
    .exactOptional(),
  SessionToken: z
    .intersection(
      SessionTokenStringSchema,
      z.any().meta({ description: 'The session token for the temporary credentials.' }),
    )
    .exactOptional(),
  Expiration: z
    .intersection(
      ExpirationTimestampSchema,
      z.any().meta({ description: 'The date and time when the temporary credentials expire.' }),
    )
    .exactOptional(),
})

export type AssumeDecoratedRoleWithSAMLResponseSchema = z.infer<
  typeof AssumeDecoratedRoleWithSAMLResponseSchema
>

export const IdentifierSchema = z.string().min(1).max(255)

export type IdentifierSchema = z.infer<typeof IdentifierSchema>

export const DataLakePrincipalStringSchema = z.string().min(1).max(255)

export type DataLakePrincipalStringSchema = z.infer<typeof DataLakePrincipalStringSchema>

export const DataLakePrincipalSchema = z
  .object({
    DataLakePrincipalIdentifier: z
      .intersection(
        DataLakePrincipalStringSchema,
        z.any().meta({ description: 'An identifier for the Lake Formation principal.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The Lake Formation principal. Supported principals are IAM users or IAM roles.',
  })

export type DataLakePrincipalSchema = z.infer<typeof DataLakePrincipalSchema>

export const ResourceSchema = z
  .object({
    Catalog: z
      .intersection(
        CatalogResourceSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          }),
      )
      .exactOptional(),
    Database: z
      .intersection(
        DatabaseResourceSchema,
        z
          .any()
          .meta({
            description:
              'The database for the resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database permissions to a principal. ',
          }),
      )
      .exactOptional(),
    Table: z
      .intersection(
        TableResourceSchema,
        z
          .any()
          .meta({
            description:
              'The table for the resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
          }),
      )
      .exactOptional(),
    TableWithColumns: z
      .intersection(
        TableWithColumnsResourceSchema,
        z
          .any()
          .meta({
            description:
              'The table with columns for the resource. A principal with permissions to this resource can select metadata from the columns of a table in the Data Catalog and the underlying data in Amazon S3.',
          }),
      )
      .exactOptional(),
    DataLocation: z
      .intersection(
        DataLocationResourceSchema,
        z
          .any()
          .meta({
            description:
              'The location of an Amazon S3 path where permissions are granted or revoked. ',
          }),
      )
      .exactOptional(),
    DataCellsFilter: z
      .intersection(
        DataCellsFilterResourceSchema,
        z.any().meta({ description: 'A data cell filter.' }),
      )
      .exactOptional(),
    LFTag: z
      .intersection(
        LFTagKeyResourceSchema,
        z.any().meta({ description: 'The LF-tag key and values attached to a resource.' }),
      )
      .exactOptional(),
    LFTagPolicy: z
      .intersection(
        LFTagPolicyResourceSchema,
        z
          .any()
          .meta({
            description: "A list of LF-tag conditions that define a resource's LF-tag policy.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure for the resource.' })

export type ResourceSchema = z.infer<typeof ResourceSchema>

export const PermissionSchema = z.enum([
  'ALL',
  'SELECT',
  'ALTER',
  'DROP',
  'DELETE',
  'INSERT',
  'DESCRIBE',
  'CREATE_DATABASE',
  'CREATE_TABLE',
  'DATA_LOCATION_ACCESS',
  'CREATE_TAG',
  'ASSOCIATE',
])

export type PermissionSchema = z.infer<typeof PermissionSchema>

export const PermissionListSchema = z.array(PermissionSchema)

export type PermissionListSchema = z.infer<typeof PermissionListSchema>

export const BatchPermissionsRequestEntrySchema = z
  .object({
    Id: z.intersection(
      IdentifierSchema,
      z.any().meta({ description: 'A unique identifier for the batch permissions request entry.' }),
    ),
    Principal: z
      .intersection(
        DataLakePrincipalSchema,
        z.any().meta({ description: 'The principal to be granted a permission.' }),
      )
      .exactOptional(),
    Resource: z
      .intersection(
        ResourceSchema,
        z
          .any()
          .meta({
            description: 'The resource to which the principal is to be granted a permission.',
          }),
      )
      .exactOptional(),
    Permissions: z
      .intersection(
        PermissionListSchema,
        z.any().meta({ description: 'The permissions to be granted.' }),
      )
      .exactOptional(),
    PermissionsWithGrantOption: z
      .intersection(
        PermissionListSchema,
        z.any().meta({ description: 'Indicates if the option to pass permissions is granted.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A permission to a resource granted by batch operation to the principal.' })

export type BatchPermissionsRequestEntrySchema = z.infer<typeof BatchPermissionsRequestEntrySchema>

export const BatchPermissionsFailureEntrySchema = z
  .object({
    RequestEntry: z
      .intersection(
        BatchPermissionsRequestEntrySchema,
        z.any().meta({ description: 'An identifier for an entry of the batch request.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        ErrorDetailSchema,
        z.any().meta({ description: 'An error message that applies to the failure of the entry.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A list of failures when performing a batch grant or batch revoke operation.',
  })

export type BatchPermissionsFailureEntrySchema = z.infer<typeof BatchPermissionsFailureEntrySchema>

export const BatchPermissionsFailureListSchema = z.array(BatchPermissionsFailureEntrySchema)

export type BatchPermissionsFailureListSchema = z.infer<typeof BatchPermissionsFailureListSchema>

export const BatchGrantPermissionsResponseSchema = z.object({
  Failures: z
    .intersection(
      BatchPermissionsFailureListSchema,
      z.any().meta({ description: 'A list of failures to grant permissions to the resources.' }),
    )
    .exactOptional(),
})

export type BatchGrantPermissionsResponseSchema = z.infer<
  typeof BatchGrantPermissionsResponseSchema
>

export const BatchRevokePermissionsResponseSchema = z.object({
  Failures: z
    .intersection(
      BatchPermissionsFailureListSchema,
      z.any().meta({ description: 'A list of failures to revoke permissions to the resources.' }),
    )
    .exactOptional(),
})

export type BatchRevokePermissionsResponseSchema = z.infer<
  typeof BatchRevokePermissionsResponseSchema
>

export const CancelTransactionResponseSchema = z.object({})

export type CancelTransactionResponseSchema = z.infer<typeof CancelTransactionResponseSchema>

export const TransactionCommittedExceptionSchema = z.any()

export type TransactionCommittedExceptionSchema = z.infer<
  typeof TransactionCommittedExceptionSchema
>

export const TransactionCommitInProgressExceptionSchema = z.any()

export type TransactionCommitInProgressExceptionSchema = z.infer<
  typeof TransactionCommitInProgressExceptionSchema
>

export const TransactionStatusSchema = z.enum([
  'ACTIVE',
  'COMMITTED',
  'ABORTED',
  'COMMIT_IN_PROGRESS',
])

export type TransactionStatusSchema = z.infer<typeof TransactionStatusSchema>

export const CommitTransactionResponseSchema = z.object({
  TransactionStatus: z
    .intersection(
      TransactionStatusSchema,
      z.any().meta({ description: 'The status of the transaction.' }),
    )
    .exactOptional(),
})

export type CommitTransactionResponseSchema = z.infer<typeof CommitTransactionResponseSchema>

export const TransactionCanceledExceptionSchema = z.any()

export type TransactionCanceledExceptionSchema = z.infer<typeof TransactionCanceledExceptionSchema>

export const CreateDataCellsFilterResponseSchema = z.object({})

export type CreateDataCellsFilterResponseSchema = z.infer<
  typeof CreateDataCellsFilterResponseSchema
>

export const PredicateStringSchema = z.string().min(0).max(2048)

export type PredicateStringSchema = z.infer<typeof PredicateStringSchema>

export const AllRowsWildcardSchema = z
  .object({})
  .meta({ description: 'A structure that you pass to indicate you want all rows in a filter. ' })

export type AllRowsWildcardSchema = z.infer<typeof AllRowsWildcardSchema>

export const RowFilterSchema = z
  .object({
    FilterExpression: z
      .intersection(PredicateStringSchema, z.any().meta({ description: 'A filter expression.' }))
      .exactOptional(),
    AllRowsWildcard: z
      .intersection(
        AllRowsWildcardSchema,
        z.any().meta({ description: 'A wildcard for all rows.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A PartiQL predicate.' })

export type RowFilterSchema = z.infer<typeof RowFilterSchema>

export const VersionStringSchema = z.string().min(1).max(255)

export type VersionStringSchema = z.infer<typeof VersionStringSchema>

export const AlreadyExistsExceptionSchema = z.any()

export type AlreadyExistsExceptionSchema = z.infer<typeof AlreadyExistsExceptionSchema>

export const ResourceNumberLimitExceededExceptionSchema = z.any()

export type ResourceNumberLimitExceededExceptionSchema = z.infer<
  typeof ResourceNumberLimitExceededExceptionSchema
>

export const CreateLFTagResponseSchema = z.object({})

export type CreateLFTagResponseSchema = z.infer<typeof CreateLFTagResponseSchema>

export const DeleteDataCellsFilterResponseSchema = z.object({})

export type DeleteDataCellsFilterResponseSchema = z.infer<
  typeof DeleteDataCellsFilterResponseSchema
>

export const DeleteLFTagResponseSchema = z.object({})

export type DeleteLFTagResponseSchema = z.infer<typeof DeleteLFTagResponseSchema>

export const DeleteObjectsOnCancelResponseSchema = z.object({})

export type DeleteObjectsOnCancelResponseSchema = z.infer<
  typeof DeleteObjectsOnCancelResponseSchema
>

export const URISchema = z.string().min(1).max(1024)

export type URISchema = z.infer<typeof URISchema>

export const ETagStringSchema = z
  .string()
  .regex(/[\p{L}\p{N}\p{P}]*/u)
  .min(1)
  .max(255)

export type ETagStringSchema = z.infer<typeof ETagStringSchema>

export const VirtualObjectSchema = z
  .object({
    Uri: z.intersection(
      URISchema,
      z.any().meta({ description: 'The path to the Amazon S3 object. Must start with s3://' }),
    ),
    ETag: z
      .intersection(
        ETagStringSchema,
        z.any().meta({ description: 'The ETag of the Amazon S3 object.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that defines an Amazon S3 object to be deleted if a transaction cancels, provided that <code>VirtualPut</code> was called before writing the object.',
  })

export type VirtualObjectSchema = z.infer<typeof VirtualObjectSchema>

export const ResourceNotReadyExceptionSchema = z.any()

export type ResourceNotReadyExceptionSchema = z.infer<typeof ResourceNotReadyExceptionSchema>

export const DeregisterResourceResponseSchema = z.object({})

export type DeregisterResourceResponseSchema = z.infer<typeof DeregisterResourceResponseSchema>

export const IAMRoleArnSchema = z.string().regex(/arn:aws:iam::[0-9]*:role\/.*/)

export type IAMRoleArnSchema = z.infer<typeof IAMRoleArnSchema>

export const LastModifiedTimestampSchema = z.iso.datetime({ offset: true })

export type LastModifiedTimestampSchema = z.infer<typeof LastModifiedTimestampSchema>

export const NullableBooleanSchema = z.boolean()

export type NullableBooleanSchema = z.infer<typeof NullableBooleanSchema>

export const ResourceInfoSchema = z
  .object({
    ResourceArn: z
      .intersection(
        ResourceArnStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        IAMRoleArnSchema,
        z.any().meta({ description: 'The IAM role that registered a resource.' }),
      )
      .exactOptional(),
    LastModified: z
      .intersection(
        LastModifiedTimestampSchema,
        z.any().meta({ description: 'The date and time the resource was last modified.' }),
      )
      .exactOptional(),
    WithFederation: z
      .intersection(
        NullableBooleanSchema,
        z.any().meta({ description: 'Whether or not the resource is a federated resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure containing information about an Lake Formation resource.' })

export type ResourceInfoSchema = z.infer<typeof ResourceInfoSchema>

export const DescribeResourceResponseSchema = z.object({
  ResourceInfo: z
    .intersection(
      ResourceInfoSchema,
      z
        .any()
        .meta({
          description: 'A structure containing information about an Lake Formation resource.',
        }),
    )
    .exactOptional(),
})

export type DescribeResourceResponseSchema = z.infer<typeof DescribeResourceResponseSchema>

export const TransactionIdStringSchema = z
  .string()
  .regex(/[\p{L}\p{N}\p{P}]*/u)
  .min(1)
  .max(255)

export type TransactionIdStringSchema = z.infer<typeof TransactionIdStringSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type TimestampSchema = z.infer<typeof TimestampSchema>

export const TransactionDescriptionSchema = z
  .object({
    TransactionId: z
      .intersection(
        TransactionIdStringSchema,
        z.any().meta({ description: 'The ID of the transaction.' }),
      )
      .exactOptional(),
    TransactionStatus: z
      .intersection(
        TransactionStatusSchema,
        z.any().meta({ description: 'A status of ACTIVE, COMMITTED, or ABORTED.' }),
      )
      .exactOptional(),
    TransactionStartTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time when the transaction started.' }),
      )
      .exactOptional(),
    TransactionEndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time when the transaction committed or aborted, if it is not currently active.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure that contains information about a transaction.' })

export type TransactionDescriptionSchema = z.infer<typeof TransactionDescriptionSchema>

export const DescribeTransactionResponseSchema = z.object({
  TransactionDescription: z
    .intersection(
      TransactionDescriptionSchema,
      z
        .any()
        .meta({
          description:
            'Returns a <code>TransactionDescription</code> object containing information about the transaction.',
        }),
    )
    .exactOptional(),
})

export type DescribeTransactionResponseSchema = z.infer<typeof DescribeTransactionResponseSchema>

export const ExtendTransactionResponseSchema = z.object({})

export type ExtendTransactionResponseSchema = z.infer<typeof ExtendTransactionResponseSchema>

export const DataCellsFilterSchema = z
  .object({
    TableCatalogId: z.intersection(
      CatalogIdStringSchema,
      z.any().meta({ description: 'The ID of the catalog to which the table belongs.' }),
    ),
    DatabaseName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'A database in the Glue Data Catalog.' }),
    ),
    TableName: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'A table in the database.' }),
    ),
    Name: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name given by the user to the data filter cell.' }),
    ),
    RowFilter: z
      .intersection(RowFilterSchema, z.any().meta({ description: 'A PartiQL predicate.' }))
      .exactOptional(),
    ColumnNames: z
      .intersection(ColumnNamesSchema, z.any().meta({ description: 'A list of column names.' }))
      .exactOptional(),
    ColumnWildcard: z
      .intersection(
        ColumnWildcardSchema,
        z
          .any()
          .meta({
            description:
              '<p>A wildcard with exclusions.</p> <p>You must specify either a <code>ColumnNames</code> list or the <code>ColumnWildCard</code>. </p>',
          }),
      )
      .exactOptional(),
    VersionId: z
      .intersection(
        VersionStringSchema,
        z.any().meta({ description: 'The ID of the data cells filter version.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure that describes certain columns on certain rows.' })

export type DataCellsFilterSchema = z.infer<typeof DataCellsFilterSchema>

export const GetDataCellsFilterResponseSchema = z.object({
  DataCellsFilter: z
    .intersection(
      DataCellsFilterSchema,
      z.any().meta({ description: 'A structure that describes certain columns on certain rows.' }),
    )
    .exactOptional(),
})

export type GetDataCellsFilterResponseSchema = z.infer<typeof GetDataCellsFilterResponseSchema>

export const DataLakePrincipalListSchema = z.array(DataLakePrincipalSchema).min(0).max(30)

export type DataLakePrincipalListSchema = z.infer<typeof DataLakePrincipalListSchema>

export const PrincipalPermissionsSchema = z
  .object({
    Principal: z
      .intersection(
        DataLakePrincipalSchema,
        z.any().meta({ description: 'The principal who is granted permissions.' }),
      )
      .exactOptional(),
    Permissions: z
      .intersection(
        PermissionListSchema,
        z.any().meta({ description: 'The permissions that are granted to the principal.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Permissions granted to a principal.' })

export type PrincipalPermissionsSchema = z.infer<typeof PrincipalPermissionsSchema>

export const PrincipalPermissionsListSchema = z.array(PrincipalPermissionsSchema)

export type PrincipalPermissionsListSchema = z.infer<typeof PrincipalPermissionsListSchema>

export const ParametersMapValueSchema = z.string().max(512000)

export type ParametersMapValueSchema = z.infer<typeof ParametersMapValueSchema>

export const ParametersMapSchema = z.record(z.string(), ParametersMapValueSchema)

export type ParametersMapSchema = z.infer<typeof ParametersMapSchema>

export const TrustedResourceOwnersSchema = z.array(CatalogIdStringSchema)

export type TrustedResourceOwnersSchema = z.infer<typeof TrustedResourceOwnersSchema>

export const AuthorizedSessionTagValueListSchema = z.array(NameStringSchema)

export type AuthorizedSessionTagValueListSchema = z.infer<
  typeof AuthorizedSessionTagValueListSchema
>

export const DataLakeSettingsSchema = z
  .object({
    DataLakeAdmins: z
      .intersection(
        DataLakePrincipalListSchema,
        z
          .any()
          .meta({
            description:
              'A list of Lake Formation principals. Supported principals are IAM users or IAM roles.',
          }),
      )
      .exactOptional(),
    CreateDatabaseDefaultPermissions: z
      .intersection(
        PrincipalPermissionsListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether access control on newly created database is managed by Lake Formation permissions or exclusively by IAM permissions.</p> <p>A null value indicates access control by Lake Formation permissions. A value that assigns ALL to IAM_ALLOWED_PRINCIPALS indicates access control by IAM permissions. This is referred to as the setting "Use only IAM access control," and is for backward compatibility with the Glue permission model implemented by IAM permissions.</p> <p>The only permitted values are an empty array or an array that contains a single JSON object that grants ALL to IAM_ALLOWED_PRINCIPALS.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/change-settings.html">Changing the Default Security Settings for Your Data Lake</a>.</p>',
          }),
      )
      .exactOptional(),
    CreateTableDefaultPermissions: z
      .intersection(
        PrincipalPermissionsListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether access control on newly created table is managed by Lake Formation permissions or exclusively by IAM permissions.</p> <p>A null value indicates access control by Lake Formation permissions. A value that assigns ALL to IAM_ALLOWED_PRINCIPALS indicates access control by IAM permissions. This is referred to as the setting "Use only IAM access control," and is for backward compatibility with the Glue permission model implemented by IAM permissions.</p> <p>The only permitted values are an empty array or an array that contains a single JSON object that grants ALL to IAM_ALLOWED_PRINCIPALS.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/change-settings.html">Changing the Default Security Settings for Your Data Lake</a>.</p>',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersMapSchema,
        z
          .any()
          .meta({
            description:
              'A key-value map that provides an additional configuration on your data lake. CrossAccountVersion is the key you can configure in the Parameters field. Accepted values for the CrossAccountVersion key are 1, 2, and 3.',
          }),
      )
      .exactOptional(),
    TrustedResourceOwners: z
      .intersection(
        TrustedResourceOwnersSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of the resource-owning account IDs that the caller's account can use to share their user access details (user ARNs). The user ARNs can be logged in the resource owner's CloudTrail log.</p> <p>You may want to specify this property when you are in a high-trust boundary, such as the same team or company. </p>",
          }),
      )
      .exactOptional(),
    AllowExternalDataFiltering: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether to allow Amazon EMR clusters to access data managed by Lake Formation. </p> <p>If true, you allow Amazon EMR clusters to access data in Amazon S3 locations that are registered with Lake Formation.</p> <p>If false or null, no Amazon EMR clusters will be able to access data in Amazon S3 locations that are registered with Lake Formation.</p> <p>For more information, see <a href="https://docs-aws.amazon.com/lake-formation/latest/dg/getting-started-setup.html#emr-switch">(Optional) Allow Data Filtering on Amazon EMR</a>.</p>',
          }),
      )
      .exactOptional(),
    ExternalDataFilteringAllowList: z
      .intersection(
        DataLakePrincipalListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the account IDs of Amazon Web Services accounts with Amazon EMR clusters that are to perform data filtering.&gt;',
          }),
      )
      .exactOptional(),
    AuthorizedSessionTagValueList: z
      .intersection(
        AuthorizedSessionTagValueListSchema,
        z
          .any()
          .meta({
            description:
              'Lake Formation relies on a privileged process secured by Amazon EMR or the third party integrator to tag the user\'s role while assuming it. Lake Formation will publish the acceptable key-value pair, for example key = "LakeFormationTrustedCaller" and value = "TRUE" and the third party integrator must properly tag the temporary security credentials that will be used to call Lake Formation\'s administrative APIs.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure representing a list of Lake Formation principals designated as data lake administrators and lists of principal permission entries for default create database and default create table permissions.',
  })

export type DataLakeSettingsSchema = z.infer<typeof DataLakeSettingsSchema>

export const GetDataLakeSettingsResponseSchema = z.object({
  DataLakeSettings: z
    .intersection(
      DataLakeSettingsSchema,
      z
        .any()
        .meta({
          description:
            'A structure representing a list of Lake Formation principals designated as data lake administrators.',
        }),
    )
    .exactOptional(),
})

export type GetDataLakeSettingsResponseSchema = z.infer<typeof GetDataLakeSettingsResponseSchema>

export const RAMResourceShareArnSchema = z.string()

export type RAMResourceShareArnSchema = z.infer<typeof RAMResourceShareArnSchema>

export const ResourceShareListSchema = z.array(RAMResourceShareArnSchema)

export type ResourceShareListSchema = z.infer<typeof ResourceShareListSchema>

export const DetailsMapSchema = z
  .object({
    ResourceShare: z
      .intersection(
        ResourceShareListSchema,
        z
          .any()
          .meta({ description: 'A resource share ARN for a catalog resource shared through RAM.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A structure containing the additional details to be returned in the <code>AdditionalDetails</code> attribute of <code>PrincipalResourcePermissions</code>.</p> <p>If a catalog resource is shared through Resource Access Manager (RAM), then there will exist a corresponding RAM resource share ARN.</p>',
  })

export type DetailsMapSchema = z.infer<typeof DetailsMapSchema>

export const PrincipalResourcePermissionsSchema = z
  .object({
    Principal: z
      .intersection(
        DataLakePrincipalSchema,
        z
          .any()
          .meta({ description: 'The Data Lake principal to be granted or revoked permissions.' }),
      )
      .exactOptional(),
    Resource: z
      .intersection(
        ResourceSchema,
        z
          .any()
          .meta({ description: 'The resource where permissions are to be granted or revoked.' }),
      )
      .exactOptional(),
    Permissions: z
      .intersection(
        PermissionListSchema,
        z.any().meta({ description: 'The permissions to be granted or revoked on the resource.' }),
      )
      .exactOptional(),
    PermissionsWithGrantOption: z
      .intersection(
        PermissionListSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether to grant the ability to grant permissions (as a subset of permissions granted).',
          }),
      )
      .exactOptional(),
    AdditionalDetails: z
      .intersection(
        DetailsMapSchema,
        z
          .any()
          .meta({
            description:
              'This attribute can be used to return any additional details of <code>PrincipalResourcePermissions</code>. Currently returns only as a RAM resource share ARN.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The permissions granted or revoked on a resource.' })

export type PrincipalResourcePermissionsSchema = z.infer<typeof PrincipalResourcePermissionsSchema>

export const PrincipalResourcePermissionsListSchema = z.array(PrincipalResourcePermissionsSchema)

export type PrincipalResourcePermissionsListSchema = z.infer<
  typeof PrincipalResourcePermissionsListSchema
>

export const TokenSchema = z.string()

export type TokenSchema = z.infer<typeof TokenSchema>

export const GetEffectivePermissionsForPathResponseSchema = z.object({
  Permissions: z
    .intersection(
      PrincipalResourcePermissionsListSchema,
      z
        .any()
        .meta({
          description:
            'A list of the permissions for the specified table or database resource located at the path in Amazon S3.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: 'A continuation token, if this is not the first call to retrieve this list.',
        }),
    )
    .exactOptional(),
})

export type GetEffectivePermissionsForPathResponseSchema = z.infer<
  typeof GetEffectivePermissionsForPathResponseSchema
>

export const GetLFTagResponseSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
    )
    .exactOptional(),
  TagKey: z
    .intersection(LFTagKeySchema, z.any().meta({ description: 'The key-name for the LF-tag.' }))
    .exactOptional(),
  TagValues: z
    .intersection(
      TagValueListSchema,
      z.any().meta({ description: 'A list of possible values an attribute can take.' }),
    )
    .exactOptional(),
})

export type GetLFTagResponseSchema = z.infer<typeof GetLFTagResponseSchema>

export const ErrorMessageStringSchema = z.string()

export type ErrorMessageStringSchema = z.infer<typeof ErrorMessageStringSchema>

export const QueryStateStringSchema = z.enum([
  'PENDING',
  'WORKUNITS_AVAILABLE',
  'ERROR',
  'FINISHED',
  'EXPIRED',
])

export type QueryStateStringSchema = z.infer<typeof QueryStateStringSchema>

export const GetQueryStateResponseSchema = z
  .object({
    Error: z
      .intersection(
        ErrorMessageStringSchema,
        z.any().meta({ description: 'An error message when the operation fails.' }),
      )
      .exactOptional(),
    State: z.intersection(
      QueryStateStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The state of a query previously submitted. The possible states are:</p> <ul> <li> <p>PENDING: the query is pending.</p> </li> <li> <p>WORKUNITS_AVAILABLE: some work units are ready for retrieval and execution.</p> </li> <li> <p>FINISHED: the query planning finished successfully, and all work units are ready for retrieval and execution.</p> </li> <li> <p>ERROR: an error occurred with the query, such as an invalid query ID or a backend error.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'A structure for the output.' })

export type GetQueryStateResponseSchema = z.infer<typeof GetQueryStateResponseSchema>

export const NumberOfMillisecondsSchema = z.int()

export type NumberOfMillisecondsSchema = z.infer<typeof NumberOfMillisecondsSchema>

export const NumberOfBytesSchema = z.int()

export type NumberOfBytesSchema = z.infer<typeof NumberOfBytesSchema>

export const NumberOfItemsSchema = z.int()

export type NumberOfItemsSchema = z.infer<typeof NumberOfItemsSchema>

export const ExecutionStatisticsSchema = z
  .object({
    AverageExecutionTimeMillis: z
      .intersection(
        NumberOfMillisecondsSchema,
        z.any().meta({ description: 'The average time the request took to be executed.' }),
      )
      .exactOptional(),
    DataScannedBytes: z
      .intersection(
        NumberOfBytesSchema,
        z.any().meta({ description: 'The amount of data that was scanned in bytes.' }),
      )
      .exactOptional(),
    WorkUnitsExecutedCount: z
      .intersection(
        NumberOfItemsSchema,
        z.any().meta({ description: 'The number of work units executed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Statistics related to the processing of a query statement.' })

export type ExecutionStatisticsSchema = z.infer<typeof ExecutionStatisticsSchema>

export const PlanningStatisticsSchema = z
  .object({
    EstimatedDataToScanBytes: z
      .intersection(
        NumberOfBytesSchema,
        z.any().meta({ description: 'An estimate of the data that was scanned in bytes.' }),
      )
      .exactOptional(),
    PlanningTimeMillis: z
      .intersection(
        NumberOfMillisecondsSchema,
        z.any().meta({ description: 'The time that it took to process the request.' }),
      )
      .exactOptional(),
    QueueTimeMillis: z
      .intersection(
        NumberOfMillisecondsSchema,
        z.any().meta({ description: 'The time the request was in queue to be processed.' }),
      )
      .exactOptional(),
    WorkUnitsGeneratedCount: z
      .intersection(
        NumberOfItemsSchema,
        z.any().meta({ description: 'The number of work units generated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Statistics related to the processing of a query statement.' })

export type PlanningStatisticsSchema = z.infer<typeof PlanningStatisticsSchema>

export const DateTimeSchema = z.iso.datetime({ offset: true })

export type DateTimeSchema = z.infer<typeof DateTimeSchema>

export const GetQueryStatisticsResponseSchema = z.object({
  ExecutionStatistics: z
    .intersection(
      ExecutionStatisticsSchema,
      z
        .any()
        .meta({
          description:
            'An <code>ExecutionStatistics</code> structure containing execution statistics.',
        }),
    )
    .exactOptional(),
  PlanningStatistics: z
    .intersection(
      PlanningStatisticsSchema,
      z
        .any()
        .meta({
          description:
            'A <code>PlanningStatistics</code> structure containing query planning statistics.',
        }),
    )
    .exactOptional(),
  QuerySubmissionTime: z
    .intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The time that the query was submitted.' }),
    )
    .exactOptional(),
})

export type GetQueryStatisticsResponseSchema = z.infer<typeof GetQueryStatisticsResponseSchema>

export const StatisticsNotReadyYetExceptionSchema = z.any()

export type StatisticsNotReadyYetExceptionSchema = z.infer<
  typeof StatisticsNotReadyYetExceptionSchema
>

export const ExpiredExceptionSchema = z.any()

export type ExpiredExceptionSchema = z.infer<typeof ExpiredExceptionSchema>

export const ThrottledExceptionSchema = z.any()

export type ThrottledExceptionSchema = z.infer<typeof ThrottledExceptionSchema>

export const LFTagsListSchema = z.array(LFTagPairSchema).min(1).max(50)

export type LFTagsListSchema = z.infer<typeof LFTagsListSchema>

export const ColumnLFTagSchema = z
  .object({
    Name: z
      .intersection(
        NameStringSchema,
        z.any().meta({ description: 'The name of a column resource.' }),
      )
      .exactOptional(),
    LFTags: z
      .intersection(
        LFTagsListSchema,
        z.any().meta({ description: 'The LF-tags attached to a column resource.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure containing the name of a column resource and the LF-tags attached to it.',
  })

export type ColumnLFTagSchema = z.infer<typeof ColumnLFTagSchema>

export const ColumnLFTagsListSchema = z.array(ColumnLFTagSchema)

export type ColumnLFTagsListSchema = z.infer<typeof ColumnLFTagsListSchema>

export const GetResourceLFTagsResponseSchema = z.object({
  LFTagOnDatabase: z
    .intersection(
      LFTagsListSchema,
      z.any().meta({ description: 'A list of LF-tags applied to a database resource.' }),
    )
    .exactOptional(),
  LFTagsOnTable: z
    .intersection(
      LFTagsListSchema,
      z.any().meta({ description: 'A list of LF-tags applied to a table resource.' }),
    )
    .exactOptional(),
  LFTagsOnColumns: z
    .intersection(
      ColumnLFTagsListSchema,
      z.any().meta({ description: 'A list of LF-tags applied to a column resource.' }),
    )
    .exactOptional(),
})

export type GetResourceLFTagsResponseSchema = z.infer<typeof GetResourceLFTagsResponseSchema>

export const GlueEncryptionExceptionSchema = z.any()

export type GlueEncryptionExceptionSchema = z.infer<typeof GlueEncryptionExceptionSchema>

export const PartitionValueStringSchema = z.string().max(1024)

export type PartitionValueStringSchema = z.infer<typeof PartitionValueStringSchema>

export const PartitionValuesListSchema = z.array(PartitionValueStringSchema).min(1).max(100)

export type PartitionValuesListSchema = z.infer<typeof PartitionValuesListSchema>

export const ObjectSizeSchema = z.int()

export type ObjectSizeSchema = z.infer<typeof ObjectSizeSchema>

export const TableObjectSchema = z
  .object({
    Uri: z
      .intersection(
        URISchema,
        z.any().meta({ description: 'The Amazon S3 location of the object.' }),
      )
      .exactOptional(),
    ETag: z
      .intersection(
        ETagStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 ETag of the object. Returned by <code>GetTableObjects</code> for validation and used to identify changes to the underlying data.',
          }),
      )
      .exactOptional(),
    Size: z
      .intersection(
        ObjectSizeSchema,
        z.any().meta({ description: 'The size of the Amazon S3 object in bytes.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the details of a governed table.' })

export type TableObjectSchema = z.infer<typeof TableObjectSchema>

export const TableObjectListSchema = z.array(TableObjectSchema)

export type TableObjectListSchema = z.infer<typeof TableObjectListSchema>

export const PartitionObjectsSchema = z
  .object({
    PartitionValues: z
      .intersection(
        PartitionValuesListSchema,
        z.any().meta({ description: 'A list of partition values.' }),
      )
      .exactOptional(),
    Objects: z
      .intersection(TableObjectListSchema, z.any().meta({ description: 'A list of table objects' }))
      .exactOptional(),
  })
  .meta({ description: 'A structure containing a list of partition values and table objects.' })

export type PartitionObjectsSchema = z.infer<typeof PartitionObjectsSchema>

export const PartitionedTableObjectsListSchema = z.array(PartitionObjectsSchema)

export type PartitionedTableObjectsListSchema = z.infer<typeof PartitionedTableObjectsListSchema>

export const TokenStringSchema = z.string().max(4096)

export type TokenStringSchema = z.infer<typeof TokenStringSchema>

export const GetTableObjectsResponseSchema = z.object({
  Objects: z
    .intersection(
      PartitionedTableObjectsListSchema,
      z.any().meta({ description: 'A list of objects organized by partition keys.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenStringSchema,
      z
        .any()
        .meta({
          description: 'A continuation token indicating whether additional data is available.',
        }),
    )
    .exactOptional(),
})

export type GetTableObjectsResponseSchema = z.infer<typeof GetTableObjectsResponseSchema>

export const GetTemporaryGluePartitionCredentialsResponseSchema = z.object({
  AccessKeyId: z
    .intersection(
      AccessKeyIdStringSchema,
      z.any().meta({ description: 'The access key ID for the temporary credentials.' }),
    )
    .exactOptional(),
  SecretAccessKey: z
    .intersection(
      SecretAccessKeyStringSchema,
      z.any().meta({ description: 'The secret key for the temporary credentials.' }),
    )
    .exactOptional(),
  SessionToken: z
    .intersection(
      SessionTokenStringSchema,
      z.any().meta({ description: 'The session token for the temporary credentials.' }),
    )
    .exactOptional(),
  Expiration: z
    .intersection(
      ExpirationTimestampSchema,
      z.any().meta({ description: 'The date and time when the temporary credentials expire.' }),
    )
    .exactOptional(),
})

export type GetTemporaryGluePartitionCredentialsResponseSchema = z.infer<
  typeof GetTemporaryGluePartitionCredentialsResponseSchema
>

export const ValueStringSchema = z.string()

export type ValueStringSchema = z.infer<typeof ValueStringSchema>

export const ValueStringListSchema = z.array(ValueStringSchema).min(1)

export type ValueStringListSchema = z.infer<typeof ValueStringListSchema>

export const AuditContextStringSchema = z.string().min(0).max(2048)

export type AuditContextStringSchema = z.infer<typeof AuditContextStringSchema>

export const PermissionTypeSchema = z.enum(['COLUMN_PERMISSION', 'CELL_FILTER_PERMISSION'])

export type PermissionTypeSchema = z.infer<typeof PermissionTypeSchema>

export const PermissionTypeMismatchExceptionSchema = z.any()

export type PermissionTypeMismatchExceptionSchema = z.infer<
  typeof PermissionTypeMismatchExceptionSchema
>

export const GetTemporaryGlueTableCredentialsResponseSchema = z.object({
  AccessKeyId: z
    .intersection(
      AccessKeyIdStringSchema,
      z.any().meta({ description: 'The access key ID for the temporary credentials.' }),
    )
    .exactOptional(),
  SecretAccessKey: z
    .intersection(
      SecretAccessKeyStringSchema,
      z.any().meta({ description: 'The secret key for the temporary credentials.' }),
    )
    .exactOptional(),
  SessionToken: z
    .intersection(
      SessionTokenStringSchema,
      z.any().meta({ description: 'The session token for the temporary credentials.' }),
    )
    .exactOptional(),
  Expiration: z
    .intersection(
      ExpirationTimestampSchema,
      z.any().meta({ description: 'The date and time when the temporary credentials expire.' }),
    )
    .exactOptional(),
})

export type GetTemporaryGlueTableCredentialsResponseSchema = z.infer<
  typeof GetTemporaryGlueTableCredentialsResponseSchema
>

export const ResultStreamSchema = z.string()

export type ResultStreamSchema = z.infer<typeof ResultStreamSchema>

export const GetWorkUnitResultsResponseSchema = z
  .object({
    ResultStream: z
      .intersection(
        ResultStreamSchema,
        z
          .any()
          .meta({
            description:
              'Rows returned from the <code>GetWorkUnitResults</code> operation as a stream of Apache Arrow v1.0 messages.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure for the output.' })

export type GetWorkUnitResultsResponseSchema = z.infer<typeof GetWorkUnitResultsResponseSchema>

export const QueryIdStringSchema = z.string()

export type QueryIdStringSchema = z.infer<typeof QueryIdStringSchema>

export const WorkUnitIdLongSchema = z.int()

export type WorkUnitIdLongSchema = z.infer<typeof WorkUnitIdLongSchema>

export const WorkUnitTokenStringSchema = z.string()

export type WorkUnitTokenStringSchema = z.infer<typeof WorkUnitTokenStringSchema>

export const WorkUnitRangeSchema = z
  .object({
    WorkUnitIdMax: z.intersection(
      WorkUnitIdLongSchema,
      z
        .any()
        .meta({
          description:
            'Defines the maximum work unit ID in the range. The maximum value is inclusive.',
        }),
    ),
    WorkUnitIdMin: z.intersection(
      WorkUnitIdLongSchema,
      z.any().meta({ description: 'Defines the minimum work unit ID in the range.' }),
    ),
    WorkUnitToken: z.intersection(
      WorkUnitTokenStringSchema,
      z.any().meta({ description: 'A work token used to query the execution service.' }),
    ),
  })
  .meta({
    description: 'Defines the valid range of work unit IDs for querying the execution service.',
  })

export type WorkUnitRangeSchema = z.infer<typeof WorkUnitRangeSchema>

export const WorkUnitRangeListSchema = z.array(WorkUnitRangeSchema)

export type WorkUnitRangeListSchema = z.infer<typeof WorkUnitRangeListSchema>

export const GetWorkUnitsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        TokenSchema,
        z
          .any()
          .meta({
            description:
              'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
          }),
      )
      .exactOptional(),
    QueryId: z.intersection(
      QueryIdStringSchema,
      z.any().meta({ description: 'The ID of the plan query operation.' }),
    ),
    WorkUnitRanges: z.intersection(
      WorkUnitRangeListSchema,
      z
        .any()
        .meta({
          description:
            'A <code>WorkUnitRangeList</code> object that specifies the valid range of work unit IDs for querying the execution service.',
        }),
    ),
  })
  .meta({ description: 'A structure for the output.' })

export type GetWorkUnitsResponseSchema = z.infer<typeof GetWorkUnitsResponseSchema>

export const WorkUnitsNotReadyYetExceptionSchema = z.any()

export type WorkUnitsNotReadyYetExceptionSchema = z.infer<
  typeof WorkUnitsNotReadyYetExceptionSchema
>

export const GrantPermissionsResponseSchema = z.object({})

export type GrantPermissionsResponseSchema = z.infer<typeof GrantPermissionsResponseSchema>

export const DataCellsFilterListSchema = z.array(DataCellsFilterSchema)

export type DataCellsFilterListSchema = z.infer<typeof DataCellsFilterListSchema>

export const ListDataCellsFilterResponseSchema = z.object({
  DataCellsFilters: z
    .intersection(
      DataCellsFilterListSchema,
      z.any().meta({ description: 'A list of <code>DataCellFilter</code> structures.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token, if not all requested data cell filters have been returned.',
        }),
    )
    .exactOptional(),
})

export type ListDataCellsFilterResponseSchema = z.infer<typeof ListDataCellsFilterResponseSchema>

export const ListLFTagsResponseSchema = z.object({
  LFTags: z
    .intersection(
      LFTagsListSchema,
      z.any().meta({ description: 'A list of LF-tags that the requested has permission to view.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: 'A continuation token, present if the current list segment is not the last.',
        }),
    )
    .exactOptional(),
})

export type ListLFTagsResponseSchema = z.infer<typeof ListLFTagsResponseSchema>

export const ListPermissionsResponseSchema = z.object({
  PrincipalResourcePermissions: z
    .intersection(
      PrincipalResourcePermissionsListSchema,
      z
        .any()
        .meta({
          description:
            'A list of principals and their permissions on the resource for the specified principal and resource types.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: 'A continuation token, if this is not the first call to retrieve this list.',
        }),
    )
    .exactOptional(),
})

export type ListPermissionsResponseSchema = z.infer<typeof ListPermissionsResponseSchema>

export const ResourceInfoListSchema = z.array(ResourceInfoSchema)

export type ResourceInfoListSchema = z.infer<typeof ResourceInfoListSchema>

export const ListResourcesResponseSchema = z.object({
  ResourceInfoList: z
    .intersection(
      ResourceInfoListSchema,
      z.any().meta({ description: 'A summary of the data lake resources.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token, if this is not the first call to retrieve these resources.',
        }),
    )
    .exactOptional(),
})

export type ListResourcesResponseSchema = z.infer<typeof ListResourcesResponseSchema>

export const FieldNameStringSchema = z.enum(['RESOURCE_ARN', 'ROLE_ARN', 'LAST_MODIFIED'])

export type FieldNameStringSchema = z.infer<typeof FieldNameStringSchema>

export const ComparisonOperatorSchema = z.enum([
  'EQ',
  'NE',
  'LE',
  'LT',
  'GE',
  'GT',
  'CONTAINS',
  'NOT_CONTAINS',
  'BEGINS_WITH',
  'IN',
  'BETWEEN',
])

export type ComparisonOperatorSchema = z.infer<typeof ComparisonOperatorSchema>

export const StringValueSchema = z.string()

export type StringValueSchema = z.infer<typeof StringValueSchema>

export const StringValueListSchema = z.array(StringValueSchema)

export type StringValueListSchema = z.infer<typeof StringValueListSchema>

export const FilterConditionSchema = z
  .object({
    Field: z
      .intersection(
        FieldNameStringSchema,
        z.any().meta({ description: 'The field to filter in the filter condition.' }),
      )
      .exactOptional(),
    ComparisonOperator: z
      .intersection(
        ComparisonOperatorSchema,
        z.any().meta({ description: 'The comparison operator used in the filter condition.' }),
      )
      .exactOptional(),
    StringValueList: z
      .intersection(
        StringValueListSchema,
        z
          .any()
          .meta({ description: 'A string with values used in evaluating the filter condition.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This structure describes the filtering of columns in a table based on a filter condition.',
  })

export type FilterConditionSchema = z.infer<typeof FilterConditionSchema>

export const OptimizerTypeSchema = z.enum(['COMPACTION', 'GARBAGE_COLLECTION', 'ALL'])

export type OptimizerTypeSchema = z.infer<typeof OptimizerTypeSchema>

export const StorageOptimizerConfigValueSchema = z.string()

export type StorageOptimizerConfigValueSchema = z.infer<typeof StorageOptimizerConfigValueSchema>

export const StorageOptimizerConfigSchema = z.record(z.string(), StorageOptimizerConfigValueSchema)

export type StorageOptimizerConfigSchema = z.infer<typeof StorageOptimizerConfigSchema>

export const MessageStringSchema = z.string()

export type MessageStringSchema = z.infer<typeof MessageStringSchema>

export const StorageOptimizerSchema = z
  .object({
    StorageOptimizerType: z
      .intersection(
        OptimizerTypeSchema,
        z
          .any()
          .meta({
            description:
              'The specific type of storage optimizer. The supported value is <code>compaction</code>.',
          }),
      )
      .exactOptional(),
    Config: z
      .intersection(
        StorageOptimizerConfigSchema,
        z
          .any()
          .meta({
            description:
              'A map of the storage optimizer configuration. Currently contains only one key-value pair: <code>is_enabled</code> indicates true or false for acceleration.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        MessageStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A message that contains information about any error (if present).</p> <p>When an acceleration result has an enabled status, the error message is empty.</p> <p>When an acceleration result has a disabled status, the message describes an error or simply indicates "disabled by the user".</p>',
          }),
      )
      .exactOptional(),
    Warnings: z
      .intersection(
        MessageStringSchema,
        z
          .any()
          .meta({
            description: 'A message that contains information about any warnings (if present).',
          }),
      )
      .exactOptional(),
    LastRunDetails: z
      .intersection(
        MessageStringSchema,
        z
          .any()
          .meta({
            description:
              'When an acceleration result has an enabled status, contains the details of the last job run.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A structure describing the configuration and details of a storage optimizer.',
  })

export type StorageOptimizerSchema = z.infer<typeof StorageOptimizerSchema>

export const StorageOptimizerListSchema = z.array(StorageOptimizerSchema)

export type StorageOptimizerListSchema = z.infer<typeof StorageOptimizerListSchema>

export const ListTableStorageOptimizersResponseSchema = z.object({
  StorageOptimizerList: z
    .intersection(
      StorageOptimizerListSchema,
      z.any().meta({ description: 'A list of the storage optimizers associated with a table.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token for paginating the returned list of tokens, returned if the current segment of the list is not the last.',
        }),
    )
    .exactOptional(),
})

export type ListTableStorageOptimizersResponseSchema = z.infer<
  typeof ListTableStorageOptimizersResponseSchema
>

export const TransactionDescriptionListSchema = z.array(TransactionDescriptionSchema)

export type TransactionDescriptionListSchema = z.infer<typeof TransactionDescriptionListSchema>

export const ListTransactionsResponseSchema = z.object({
  Transactions: z
    .intersection(
      TransactionDescriptionListSchema,
      z
        .any()
        .meta({
          description:
            'A list of transactions. The record for each transaction is a <code>TransactionDescription</code> object.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenStringSchema,
      z
        .any()
        .meta({
          description: 'A continuation token indicating whether additional data is available.',
        }),
    )
    .exactOptional(),
})

export type ListTransactionsResponseSchema = z.infer<typeof ListTransactionsResponseSchema>

export const PutDataLakeSettingsResponseSchema = z.object({})

export type PutDataLakeSettingsResponseSchema = z.infer<typeof PutDataLakeSettingsResponseSchema>

export const RegisterResourceResponseSchema = z.object({})

export type RegisterResourceResponseSchema = z.infer<typeof RegisterResourceResponseSchema>

export const RemoveLFTagsFromResourceResponseSchema = z.object({
  Failures: z
    .intersection(
      LFTagErrorsSchema,
      z.any().meta({ description: 'A list of failures to untag a resource.' }),
    )
    .exactOptional(),
})

export type RemoveLFTagsFromResourceResponseSchema = z.infer<
  typeof RemoveLFTagsFromResourceResponseSchema
>

export const RevokePermissionsResponseSchema = z.object({})

export type RevokePermissionsResponseSchema = z.infer<typeof RevokePermissionsResponseSchema>

export const TaggedDatabaseSchema = z
  .object({
    Database: z
      .intersection(
        DatabaseResourceSchema,
        z.any().meta({ description: 'A database that has LF-tags attached to it.' }),
      )
      .exactOptional(),
    LFTags: z
      .intersection(
        LFTagsListSchema,
        z.any().meta({ description: 'A list of LF-tags attached to the database.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure describing a database resource with LF-tags.' })

export type TaggedDatabaseSchema = z.infer<typeof TaggedDatabaseSchema>

export const DatabaseLFTagsListSchema = z.array(TaggedDatabaseSchema)

export type DatabaseLFTagsListSchema = z.infer<typeof DatabaseLFTagsListSchema>

export const SearchDatabasesByLFTagsResponseSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: 'A continuation token, present if the current list segment is not the last.',
        }),
    )
    .exactOptional(),
  DatabaseList: z
    .intersection(
      DatabaseLFTagsListSchema,
      z.any().meta({ description: 'A list of databases that meet the LF-tag conditions.' }),
    )
    .exactOptional(),
})

export type SearchDatabasesByLFTagsResponseSchema = z.infer<
  typeof SearchDatabasesByLFTagsResponseSchema
>

export const TaggedTableSchema = z
  .object({
    Table: z
      .intersection(
        TableResourceSchema,
        z.any().meta({ description: 'A table that has LF-tags attached to it.' }),
      )
      .exactOptional(),
    LFTagOnDatabase: z
      .intersection(
        LFTagsListSchema,
        z
          .any()
          .meta({
            description: 'A list of LF-tags attached to the database where the table resides.',
          }),
      )
      .exactOptional(),
    LFTagsOnTable: z
      .intersection(
        LFTagsListSchema,
        z.any().meta({ description: 'A list of LF-tags attached to the table.' }),
      )
      .exactOptional(),
    LFTagsOnColumns: z
      .intersection(
        ColumnLFTagsListSchema,
        z.any().meta({ description: 'A list of LF-tags attached to columns in the table.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure describing a table resource with LF-tags.' })

export type TaggedTableSchema = z.infer<typeof TaggedTableSchema>

export const TableLFTagsListSchema = z.array(TaggedTableSchema)

export type TableLFTagsListSchema = z.infer<typeof TableLFTagsListSchema>

export const SearchTablesByLFTagsResponseSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: 'A continuation token, present if the current list segment is not the last.',
        }),
    )
    .exactOptional(),
  TableList: z
    .intersection(
      TableLFTagsListSchema,
      z.any().meta({ description: 'A list of tables that meet the LF-tag conditions.' }),
    )
    .exactOptional(),
})

export type SearchTablesByLFTagsResponseSchema = z.infer<typeof SearchTablesByLFTagsResponseSchema>

export const StartQueryPlanningResponseSchema = z
  .object({
    QueryId: z.intersection(
      QueryIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the plan query operation can be used to fetch the actual work unit descriptors that are produced as the result of the operation. The ID is also used to get the query state and as an input to the <code>Execute</code> operation.',
        }),
    ),
  })
  .meta({ description: 'A structure for the output.' })

export type StartQueryPlanningResponseSchema = z.infer<typeof StartQueryPlanningResponseSchema>

export const QueryPlanningContextDatabaseNameStringSchema = z.string().min(1)

export type QueryPlanningContextDatabaseNameStringSchema = z.infer<
  typeof QueryPlanningContextDatabaseNameStringSchema
>

export const StringSchema = z.string()

export type StringSchema = z.infer<typeof StringSchema>

export const QueryParameterMapSchema = z.record(z.string(), StringSchema)

export type QueryParameterMapSchema = z.infer<typeof QueryParameterMapSchema>

export const StartTransactionResponseSchema = z.object({
  TransactionId: z
    .intersection(
      TransactionIdStringSchema,
      z.any().meta({ description: 'An opaque identifier for the transaction.' }),
    )
    .exactOptional(),
})

export type StartTransactionResponseSchema = z.infer<typeof StartTransactionResponseSchema>

export const UpdateDataCellsFilterResponseSchema = z.object({})

export type UpdateDataCellsFilterResponseSchema = z.infer<
  typeof UpdateDataCellsFilterResponseSchema
>

export const UpdateLFTagResponseSchema = z.object({})

export type UpdateLFTagResponseSchema = z.infer<typeof UpdateLFTagResponseSchema>

export const UpdateResourceResponseSchema = z.object({})

export type UpdateResourceResponseSchema = z.infer<typeof UpdateResourceResponseSchema>

export const UpdateTableObjectsResponseSchema = z.object({})

export type UpdateTableObjectsResponseSchema = z.infer<typeof UpdateTableObjectsResponseSchema>

export const AddObjectInputSchema = z
  .object({
    Uri: z.intersection(
      URISchema,
      z.any().meta({ description: 'The Amazon S3 location of the object.' }),
    ),
    ETag: z.intersection(
      ETagStringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon S3 ETag of the object. Returned by <code>GetTableObjects</code> for validation and used to identify changes to the underlying data.',
        }),
    ),
    Size: z.intersection(
      ObjectSizeSchema,
      z.any().meta({ description: 'The size of the Amazon S3 object in bytes.' }),
    ),
    PartitionValues: z
      .intersection(
        PartitionValuesListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of partition values for the object. A value must be specified for each partition key associated with the table.</p> <p>The supported data types are integer, long, date(yyyy-MM-dd), timestamp(yyyy-MM-dd HH:mm:ssXXX or yyyy-MM-dd HH:mm:ss"), string and decimal.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A new object to add to the governed table.' })

export type AddObjectInputSchema = z.infer<typeof AddObjectInputSchema>

export const DeleteObjectInputSchema = z
  .object({
    Uri: z.intersection(
      URISchema,
      z.any().meta({ description: 'The Amazon S3 location of the object to delete.' }),
    ),
    ETag: z
      .intersection(
        ETagStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 ETag of the object. Returned by <code>GetTableObjects</code> for validation and used to identify changes to the underlying data.',
          }),
      )
      .exactOptional(),
    PartitionValues: z
      .intersection(
        PartitionValuesListSchema,
        z
          .any()
          .meta({
            description:
              'A list of partition values for the object. A value must be specified for each partition key associated with the governed table.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object to delete from the governed table.' })

export type DeleteObjectInputSchema = z.infer<typeof DeleteObjectInputSchema>

export const WriteOperationSchema = z
  .object({
    AddObject: z
      .intersection(
        AddObjectInputSchema,
        z.any().meta({ description: 'A new object to add to the governed table.' }),
      )
      .exactOptional(),
    DeleteObject: z
      .intersection(
        DeleteObjectInputSchema,
        z.any().meta({ description: 'An object to delete from the governed table.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Defines an object to add to or delete from a governed table.' })

export type WriteOperationSchema = z.infer<typeof WriteOperationSchema>

export const ResultSchema = z.string()

export type ResultSchema = z.infer<typeof ResultSchema>

export const UpdateTableStorageOptimizerResponseSchema = z.object({
  Result: z
    .intersection(
      ResultSchema,
      z
        .any()
        .meta({ description: 'A response indicating the success of failure of the operation.' }),
    )
    .exactOptional(),
})

export type UpdateTableStorageOptimizerResponseSchema = z.infer<
  typeof UpdateTableStorageOptimizerResponseSchema
>

export const AddLFTagsToResourceRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
    )
    .exactOptional(),
  Resource: z.intersection(
    ResourceSchema,
    z
      .any()
      .meta({
        description: 'The database, table, or column resource to which to attach an LF-tag.',
      }),
  ),
  LFTags: z.intersection(
    LFTagsListSchema,
    z.any().meta({ description: 'The LF-tags to attach to the resource.' }),
  ),
})

export type AddLFTagsToResourceRequestSchema = z.infer<typeof AddLFTagsToResourceRequestSchema>

export const SAMLAssertionStringSchema = z.string().min(4).max(100000)

export type SAMLAssertionStringSchema = z.infer<typeof SAMLAssertionStringSchema>

export const IAMSAMLProviderArnSchema = z.string().regex(/arn:aws:iam::[0-9]*:saml-provider\/.*/)

export type IAMSAMLProviderArnSchema = z.infer<typeof IAMSAMLProviderArnSchema>

export const CredentialTimeoutDurationSecondIntegerSchema = z.int().min(900).max(43200)

export type CredentialTimeoutDurationSecondIntegerSchema = z.infer<
  typeof CredentialTimeoutDurationSecondIntegerSchema
>

export const AssumeDecoratedRoleWithSAMLRequestSchema = z.object({
  SAMLAssertion: z.intersection(
    SAMLAssertionStringSchema,
    z
      .any()
      .meta({
        description:
          'A SAML assertion consisting of an assertion statement for the user who needs temporary credentials. This must match the SAML assertion that was issued to IAM. This must be Base64 encoded.',
      }),
  ),
  RoleArn: z.intersection(
    IAMRoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The role that represents an IAM principal whose scope down policy allows it to call credential vending APIs such as <code>GetTemporaryTableCredentials</code>. The caller must also have iam:PassRole permission on this role. ',
      }),
  ),
  PrincipalArn: z.intersection(
    IAMSAMLProviderArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the SAML provider in IAM that describes the IdP.',
      }),
  ),
  DurationSeconds: z
    .intersection(
      CredentialTimeoutDurationSecondIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The time period, between 900 and 43,200 seconds, for the timeout of the temporary credentials.',
        }),
    )
    .exactOptional(),
})

export type AssumeDecoratedRoleWithSAMLRequestSchema = z.infer<
  typeof AssumeDecoratedRoleWithSAMLRequestSchema
>

export const AuditContextSchema = z
  .object({
    AdditionalAuditContext: z
      .intersection(
        AuditContextStringSchema,
        z
          .any()
          .meta({
            description:
              "The filter engine can populate the 'AdditionalAuditContext' information with the request ID for you to track. This information will be displayed in CloudTrail log in your account.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure used to include auditing information on the privileged API. ' })

export type AuditContextSchema = z.infer<typeof AuditContextSchema>

export const BatchPermissionsRequestEntryListSchema = z.array(BatchPermissionsRequestEntrySchema)

export type BatchPermissionsRequestEntryListSchema = z.infer<
  typeof BatchPermissionsRequestEntryListSchema
>

export const BatchGrantPermissionsRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
    )
    .exactOptional(),
  Entries: z.intersection(
    BatchPermissionsRequestEntryListSchema,
    z
      .any()
      .meta({
        description:
          'A list of up to 20 entries for resource permissions to be granted by batch operation to the principal.',
      }),
  ),
})

export type BatchGrantPermissionsRequestSchema = z.infer<typeof BatchGrantPermissionsRequestSchema>

export const BatchRevokePermissionsRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
    )
    .exactOptional(),
  Entries: z.intersection(
    BatchPermissionsRequestEntryListSchema,
    z
      .any()
      .meta({
        description:
          'A list of up to 20 entries for resource permissions to be revoked by batch operation to the principal.',
      }),
  ),
})

export type BatchRevokePermissionsRequestSchema = z.infer<
  typeof BatchRevokePermissionsRequestSchema
>

export const BooleanNullableSchema = z.boolean()

export type BooleanNullableSchema = z.infer<typeof BooleanNullableSchema>

export const CancelTransactionRequestSchema = z.object({
  TransactionId: z.intersection(
    TransactionIdStringSchema,
    z.any().meta({ description: 'The transaction to cancel.' }),
  ),
})

export type CancelTransactionRequestSchema = z.infer<typeof CancelTransactionRequestSchema>

export const CommitTransactionRequestSchema = z.object({
  TransactionId: z.intersection(
    TransactionIdStringSchema,
    z.any().meta({ description: 'The transaction to commit.' }),
  ),
})

export type CommitTransactionRequestSchema = z.infer<typeof CommitTransactionRequestSchema>

export const CreateDataCellsFilterRequestSchema = z.object({
  TableData: z.intersection(
    DataCellsFilterSchema,
    z
      .any()
      .meta({
        description:
          'A <code>DataCellsFilter</code> structure containing information about the data cells filter.',
      }),
  ),
})

export type CreateDataCellsFilterRequestSchema = z.infer<typeof CreateDataCellsFilterRequestSchema>

export const CreateLFTagRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
    )
    .exactOptional(),
  TagKey: z.intersection(
    LFTagKeySchema,
    z.any().meta({ description: 'The key-name for the LF-tag.' }),
  ),
  TagValues: z.intersection(
    TagValueListSchema,
    z.any().meta({ description: 'A list of possible values an attribute can take.' }),
  ),
})

export type CreateLFTagRequestSchema = z.infer<typeof CreateLFTagRequestSchema>

export const DataLakeResourceTypeSchema = z.enum([
  'CATALOG',
  'DATABASE',
  'TABLE',
  'DATA_LOCATION',
  'LF_TAG',
  'LF_TAG_POLICY',
  'LF_TAG_POLICY_DATABASE',
  'LF_TAG_POLICY_TABLE',
])

export type DataLakeResourceTypeSchema = z.infer<typeof DataLakeResourceTypeSchema>

export const DeleteDataCellsFilterRequestSchema = z.object({
  TableCatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z.any().meta({ description: 'The ID of the catalog to which the table belongs.' }),
    )
    .exactOptional(),
  DatabaseName: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'A database in the Glue Data Catalog.' }),
    )
    .exactOptional(),
  TableName: z
    .intersection(NameStringSchema, z.any().meta({ description: 'A table in the database.' }))
    .exactOptional(),
  Name: z
    .intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name given by the user to the data filter cell.' }),
    )
    .exactOptional(),
})

export type DeleteDataCellsFilterRequestSchema = z.infer<typeof DeleteDataCellsFilterRequestSchema>

export const DeleteLFTagRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
    )
    .exactOptional(),
  TagKey: z.intersection(
    LFTagKeySchema,
    z.any().meta({ description: 'The key-name for the LF-tag to delete.' }),
  ),
})

export type DeleteLFTagRequestSchema = z.infer<typeof DeleteLFTagRequestSchema>

export const VirtualObjectListSchema = z.array(VirtualObjectSchema).min(1).max(100)

export type VirtualObjectListSchema = z.infer<typeof VirtualObjectListSchema>

export const DeleteObjectsOnCancelRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The Glue data catalog that contains the governed table. Defaults to the current account ID.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The database that contains the governed table.' }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the governed table.' }),
  ),
  TransactionId: z.intersection(
    TransactionIdStringSchema,
    z.any().meta({ description: 'ID of the transaction that the writes occur in.' }),
  ),
  Objects: z.intersection(
    VirtualObjectListSchema,
    z
      .any()
      .meta({
        description:
          'A list of VirtualObject structures, which indicates the Amazon S3 objects to be deleted if the transaction cancels.',
      }),
  ),
})

export type DeleteObjectsOnCancelRequestSchema = z.infer<typeof DeleteObjectsOnCancelRequestSchema>

export const DeregisterResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnStringSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the resource that you want to deregister.',
      }),
  ),
})

export type DeregisterResourceRequestSchema = z.infer<typeof DeregisterResourceRequestSchema>

export const DescribeResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnStringSchema,
    z.any().meta({ description: 'The resource ARN.' }),
  ),
})

export type DescribeResourceRequestSchema = z.infer<typeof DescribeResourceRequestSchema>

export const DescribeTransactionRequestSchema = z.object({
  TransactionId: z.intersection(
    TransactionIdStringSchema,
    z.any().meta({ description: 'The transaction for which to return status.' }),
  ),
})

export type DescribeTransactionRequestSchema = z.infer<typeof DescribeTransactionRequestSchema>

export const ExtendTransactionRequestSchema = z.object({
  TransactionId: z
    .intersection(
      TransactionIdStringSchema,
      z.any().meta({ description: 'The transaction to extend.' }),
    )
    .exactOptional(),
})

export type ExtendTransactionRequestSchema = z.infer<typeof ExtendTransactionRequestSchema>

export const FilterConditionListSchema = z.array(FilterConditionSchema).min(1).max(20)

export type FilterConditionListSchema = z.infer<typeof FilterConditionListSchema>

export const GetDataCellsFilterRequestSchema = z.object({
  TableCatalogId: z.intersection(
    CatalogIdStringSchema,
    z.any().meta({ description: 'The ID of the catalog to which the table belongs.' }),
  ),
  DatabaseName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'A database in the Glue Data Catalog.' }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'A table in the database.' }),
  ),
  Name: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name given by the user to the data filter cell.' }),
  ),
})

export type GetDataCellsFilterRequestSchema = z.infer<typeof GetDataCellsFilterRequestSchema>

export const GetDataLakeSettingsRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
    )
    .exactOptional(),
})

export type GetDataLakeSettingsRequestSchema = z.infer<typeof GetDataLakeSettingsRequestSchema>

export const PageSizeSchema = z.int().min(1).max(1000)

export type PageSizeSchema = z.infer<typeof PageSizeSchema>

export const GetEffectivePermissionsForPathRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
    )
    .exactOptional(),
  ResourceArn: z.intersection(
    ResourceArnStringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource for which you want to get permissions.',
      }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: 'A continuation token, if this is not the first call to retrieve this list.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
})

export type GetEffectivePermissionsForPathRequestSchema = z.infer<
  typeof GetEffectivePermissionsForPathRequestSchema
>

export const GetLFTagRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
    )
    .exactOptional(),
  TagKey: z.intersection(
    LFTagKeySchema,
    z.any().meta({ description: 'The key-name for the LF-tag.' }),
  ),
})

export type GetLFTagRequestSchema = z.infer<typeof GetLFTagRequestSchema>

export const GetQueryStateRequestQueryIdStringSchema = z.string().length(36)

export type GetQueryStateRequestQueryIdStringSchema = z.infer<
  typeof GetQueryStateRequestQueryIdStringSchema
>

export const GetQueryStateRequestSchema = z.object({
  QueryId: z.intersection(
    GetQueryStateRequestQueryIdStringSchema,
    z.any().meta({ description: 'The ID of the plan query operation.' }),
  ),
})

export type GetQueryStateRequestSchema = z.infer<typeof GetQueryStateRequestSchema>

export const GetQueryStatisticsRequestQueryIdStringSchema = z.string().length(36)

export type GetQueryStatisticsRequestQueryIdStringSchema = z.infer<
  typeof GetQueryStatisticsRequestQueryIdStringSchema
>

export const GetQueryStatisticsRequestSchema = z.object({
  QueryId: z.intersection(
    GetQueryStatisticsRequestQueryIdStringSchema,
    z.any().meta({ description: 'The ID of the plan query operation.' }),
  ),
})

export type GetQueryStatisticsRequestSchema = z.infer<typeof GetQueryStatisticsRequestSchema>

export const GetResourceLFTagsRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
    )
    .exactOptional(),
  Resource: z.intersection(
    ResourceSchema,
    z
      .any()
      .meta({
        description:
          'The database, table, or column resource for which you want to return LF-tags.',
      }),
  ),
  ShowAssignedLFTags: z
    .intersection(
      BooleanNullableSchema,
      z.any().meta({ description: 'Indicates whether to show the assigned LF-tags.' }),
    )
    .exactOptional(),
})

export type GetResourceLFTagsRequestSchema = z.infer<typeof GetResourceLFTagsRequestSchema>

export const GetTableObjectsRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The catalog containing the governed table. Defaults to the caller’s account.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The database containing the governed table.' }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The governed table for which to retrieve objects.' }),
  ),
  TransactionId: z
    .intersection(
      TransactionIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The transaction ID at which to read the governed table contents. If this transaction has aborted, an error is returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
        }),
    )
    .exactOptional(),
  QueryAsOfTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The time as of when to read the governed table contents. If not set, the most recent transaction commit time is used. Cannot be specified along with <code>TransactionId</code>.',
        }),
    )
    .exactOptional(),
  PartitionPredicate: z
    .intersection(
      PredicateStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A predicate to filter the objects returned based on the partition keys defined in the governed table.</p> <ul> <li> <p>The comparison operators supported are: =, &gt;, &lt;, &gt;=, &lt;=</p> </li> <li> <p>The logical operators supported are: AND</p> </li> <li> <p>The data types supported are integer, long, date(yyyy-MM-dd), timestamp(yyyy-MM-dd HH:mm:ssXXX or yyyy-MM-dd HH:mm:ss"), string and decimal.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'Specifies how many values to return in a page.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenStringSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token if this is not the first call to retrieve these objects.',
        }),
    )
    .exactOptional(),
})

export type GetTableObjectsRequestSchema = z.infer<typeof GetTableObjectsRequestSchema>

export const PartitionValueListSchema = z
  .object({
    Values: z.intersection(
      ValueStringListSchema,
      z.any().meta({ description: 'The list of partition values.' }),
    ),
  })
  .meta({ description: 'Contains a list of values defining partitions.' })

export type PartitionValueListSchema = z.infer<typeof PartitionValueListSchema>

export const PermissionTypeListSchema = z.array(PermissionTypeSchema).min(1).max(255)

export type PermissionTypeListSchema = z.infer<typeof PermissionTypeListSchema>

export const GetTemporaryGluePartitionCredentialsRequestSchema = z.object({
  TableArn: z.intersection(
    ResourceArnStringSchema,
    z.any().meta({ description: "The ARN of the partitions' table." }),
  ),
  Partition: z.intersection(
    PartitionValueListSchema,
    z.any().meta({ description: 'A list of partition values identifying a single partition.' }),
  ),
  Permissions: z
    .intersection(
      PermissionListSchema,
      z
        .any()
        .meta({
          description:
            'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
        }),
    )
    .exactOptional(),
  DurationSeconds: z
    .intersection(
      CredentialTimeoutDurationSecondIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
        }),
    )
    .exactOptional(),
  AuditContext: z
    .intersection(
      AuditContextSchema,
      z
        .any()
        .meta({
          description:
            'A structure representing context to access a resource (column names, query ID, etc).',
        }),
    )
    .exactOptional(),
  SupportedPermissionTypes: z.intersection(
    PermissionTypeListSchema,
    z
      .any()
      .meta({
        description:
          'A list of supported permission types for the partition. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
      }),
  ),
})

export type GetTemporaryGluePartitionCredentialsRequestSchema = z.infer<
  typeof GetTemporaryGluePartitionCredentialsRequestSchema
>

export const GetTemporaryGlueTableCredentialsRequestSchema = z.object({
  TableArn: z.intersection(
    ResourceArnStringSchema,
    z
      .any()
      .meta({
        description:
          'The ARN identifying a table in the Data Catalog for the temporary credentials request.',
      }),
  ),
  Permissions: z
    .intersection(
      PermissionListSchema,
      z
        .any()
        .meta({
          description:
            'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
        }),
    )
    .exactOptional(),
  DurationSeconds: z
    .intersection(
      CredentialTimeoutDurationSecondIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
        }),
    )
    .exactOptional(),
  AuditContext: z
    .intersection(
      AuditContextSchema,
      z
        .any()
        .meta({
          description:
            'A structure representing context to access a resource (column names, query ID, etc).',
        }),
    )
    .exactOptional(),
  SupportedPermissionTypes: z.intersection(
    PermissionTypeListSchema,
    z
      .any()
      .meta({
        description:
          'A list of supported permission types for the table. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
      }),
  ),
})

export type GetTemporaryGlueTableCredentialsRequestSchema = z.infer<
  typeof GetTemporaryGlueTableCredentialsRequestSchema
>

export const GetWorkUnitResultsRequestQueryIdStringSchema = z.string().length(36)

export type GetWorkUnitResultsRequestQueryIdStringSchema = z.infer<
  typeof GetWorkUnitResultsRequestQueryIdStringSchema
>

export const GetWorkUnitResultsRequestWorkUnitIdLongSchema = z.int().min(0)

export type GetWorkUnitResultsRequestWorkUnitIdLongSchema = z.infer<
  typeof GetWorkUnitResultsRequestWorkUnitIdLongSchema
>

export const SyntheticGetWorkUnitResultsRequestWorkUnitTokenStringSchema = z.string().min(1)

export type SyntheticGetWorkUnitResultsRequestWorkUnitTokenStringSchema = z.infer<
  typeof SyntheticGetWorkUnitResultsRequestWorkUnitTokenStringSchema
>

export const GetWorkUnitResultsRequestSchema = z.object({
  QueryId: z.intersection(
    GetWorkUnitResultsRequestQueryIdStringSchema,
    z.any().meta({ description: 'The ID of the plan query operation for which to get results.' }),
  ),
  WorkUnitId: z.intersection(
    GetWorkUnitResultsRequestWorkUnitIdLongSchema,
    z
      .any()
      .meta({
        description:
          'The work unit ID for which to get results. Value generated by enumerating <code>WorkUnitIdMin</code> to <code>WorkUnitIdMax</code> (inclusive) from the <code>WorkUnitRange</code> in the output of <code>GetWorkUnits</code>.',
      }),
  ),
  WorkUnitToken: z.intersection(
    SyntheticGetWorkUnitResultsRequestWorkUnitTokenStringSchema,
    z
      .any()
      .meta({
        description:
          'A work token used to query the execution service. Token output from <code>GetWorkUnits</code>.',
      }),
  ),
})

export type GetWorkUnitResultsRequestSchema = z.infer<typeof GetWorkUnitResultsRequestSchema>

export const IntegerSchema = z.int()

export type IntegerSchema = z.infer<typeof IntegerSchema>

export const GetWorkUnitsRequestQueryIdStringSchema = z.string().length(36)

export type GetWorkUnitsRequestQueryIdStringSchema = z.infer<
  typeof GetWorkUnitsRequestQueryIdStringSchema
>

export const GetWorkUnitsRequestSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation call.' }),
    )
    .exactOptional(),
  PageSize: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            "The size of each page to get in the Amazon Web Services service call. This does not affect the number of items returned in the command's output. Setting a smaller page size results in more calls to the Amazon Web Services service, retrieving fewer items in each call. This can help prevent the Amazon Web Services service calls from timing out.",
        }),
    )
    .exactOptional(),
  QueryId: z.intersection(
    GetWorkUnitsRequestQueryIdStringSchema,
    z.any().meta({ description: 'The ID of the plan query operation.' }),
  ),
})

export type GetWorkUnitsRequestSchema = z.infer<typeof GetWorkUnitsRequestSchema>

export const GrantPermissionsRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
    )
    .exactOptional(),
  Principal: z.intersection(
    DataLakePrincipalSchema,
    z
      .any()
      .meta({
        description:
          '<p>The principal to be granted the permissions on the resource. Supported principals are IAM users or IAM roles, and they are defined by their principal type and their ARN.</p> <p>Note that if you define a resource with a particular ARN, then later delete, and recreate a resource with that same ARN, the resource maintains the permissions already granted. </p>',
      }),
  ),
  Resource: z.intersection(
    ResourceSchema,
    z
      .any()
      .meta({
        description:
          'The resource to which permissions are to be granted. Resources in Lake Formation are the Data Catalog, databases, and tables.',
      }),
  ),
  Permissions: z.intersection(
    PermissionListSchema,
    z
      .any()
      .meta({
        description:
          'The permissions granted to the principal on the resource. Lake Formation defines privileges to grant and revoke access to metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3. Lake Formation requires that each principal be authorized to perform a specific task on Lake Formation resources. ',
      }),
  ),
  PermissionsWithGrantOption: z
    .intersection(
      PermissionListSchema,
      z
        .any()
        .meta({
          description:
            'Indicates a list of the granted permissions that the principal may pass to other users. These permissions may only be a subset of the permissions granted in the <code>Privileges</code>.',
        }),
    )
    .exactOptional(),
})

export type GrantPermissionsRequestSchema = z.infer<typeof GrantPermissionsRequestSchema>

export const KeyStringSchema = z.string().min(1).max(255)

export type KeyStringSchema = z.infer<typeof KeyStringSchema>

export const ListDataCellsFilterRequestSchema = z.object({
  Table: z
    .intersection(
      TableResourceSchema,
      z.any().meta({ description: 'A table in the Glue Data Catalog.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation call.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum size of the response.' }),
    )
    .exactOptional(),
})

export type ListDataCellsFilterRequestSchema = z.infer<typeof ListDataCellsFilterRequestSchema>

export const ResourceShareTypeSchema = z.enum(['FOREIGN', 'ALL'])

export type ResourceShareTypeSchema = z.infer<typeof ResourceShareTypeSchema>

export const ListLFTagsRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
    )
    .exactOptional(),
  ResourceShareType: z
    .intersection(
      ResourceShareTypeSchema,
      z
        .any()
        .meta({
          description:
            'If resource share type is <code>ALL</code>, returns both in-account LF-tags and shared LF-tags that the requester has permission to view. If resource share type is <code>FOREIGN</code>, returns all share LF-tags that the requester can view. If no resource share type is passed, lists LF-tags in the given catalog ID that the requester has permission to view.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: 'A continuation token, if this is not the first call to retrieve this list.',
        }),
    )
    .exactOptional(),
})

export type ListLFTagsRequestSchema = z.infer<typeof ListLFTagsRequestSchema>

export const TrueFalseStringSchema = z.string().min(1).max(5)

export type TrueFalseStringSchema = z.infer<typeof TrueFalseStringSchema>

export const ListPermissionsRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
    )
    .exactOptional(),
  Principal: z
    .intersection(
      DataLakePrincipalSchema,
      z.any().meta({ description: 'Specifies a principal to filter the permissions returned.' }),
    )
    .exactOptional(),
  ResourceType: z
    .intersection(
      DataLakeResourceTypeSchema,
      z
        .any()
        .meta({ description: 'Specifies a resource type to filter the permissions returned.' }),
    )
    .exactOptional(),
  Resource: z
    .intersection(
      ResourceSchema,
      z
        .any()
        .meta({
          description:
            '<p>A resource where you will get a list of the principal permissions.</p> <p>This operation does not support getting privileges on a table with columns. Instead, call this operation on the table, and the operation returns the table and the table w columns.</p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: 'A continuation token, if this is not the first call to retrieve this list.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
  IncludeRelated: z
    .intersection(
      TrueFalseStringSchema,
      z
        .any()
        .meta({
          description: 'Indicates that related permissions should be included in the results.',
        }),
    )
    .exactOptional(),
})

export type ListPermissionsRequestSchema = z.infer<typeof ListPermissionsRequestSchema>

export const ListResourcesRequestSchema = z.object({
  FilterConditionList: z
    .intersection(
      FilterConditionListSchema,
      z
        .any()
        .meta({
          description:
            'Any applicable row-level and/or column-level filtering conditions for the resources.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The maximum number of resource results.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token, if this is not the first call to retrieve these resources.',
        }),
    )
    .exactOptional(),
})

export type ListResourcesRequestSchema = z.infer<typeof ListResourcesRequestSchema>

export const ListTableStorageOptimizersRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z.any().meta({ description: 'The Catalog ID of the table.' }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'Name of the database where the table is present.' }),
  ),
  TableName: z.intersection(NameStringSchema, z.any().meta({ description: 'Name of the table.' })),
  StorageOptimizerType: z
    .intersection(
      OptimizerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The specific type of storage optimizers to list. The supported value is <code>compaction</code>.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The number of storage optimizers to return on each call.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z.any().meta({ description: 'A continuation token, if this is a continuation call.' }),
    )
    .exactOptional(),
})

export type ListTableStorageOptimizersRequestSchema = z.infer<
  typeof ListTableStorageOptimizersRequestSchema
>

export const TransactionStatusFilterSchema = z.enum([
  'ALL',
  'COMPLETED',
  'ACTIVE',
  'COMMITTED',
  'ABORTED',
])

export type TransactionStatusFilterSchema = z.infer<typeof TransactionStatusFilterSchema>

export const ListTransactionsRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The catalog for which to list transactions. Defaults to the account ID of the caller.',
        }),
    )
    .exactOptional(),
  StatusFilter: z
    .intersection(
      TransactionStatusFilterSchema,
      z
        .any()
        .meta({
          description:
            ' A filter indicating the status of transactions to return. Options are ALL | COMPLETED | COMMITTED | ABORTED | ACTIVE. The default is <code>ALL</code>.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({ description: 'The maximum number of transactions to return in a single call.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenStringSchema,
      z
        .any()
        .meta({
          description:
            'A continuation token if this is not the first call to retrieve transactions.',
        }),
    )
    .exactOptional(),
})

export type ListTransactionsRequestSchema = z.infer<typeof ListTransactionsRequestSchema>

export const PutDataLakeSettingsRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
    )
    .exactOptional(),
  DataLakeSettings: z.intersection(
    DataLakeSettingsSchema,
    z
      .any()
      .meta({
        description:
          'A structure representing a list of Lake Formation principals designated as data lake administrators.',
      }),
  ),
})

export type PutDataLakeSettingsRequestSchema = z.infer<typeof PutDataLakeSettingsRequestSchema>

export const QueryPlanningContextSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Data Catalog where the partition in question resides. If none is provided, the Amazon Web Services account ID is used by default.',
          }),
      )
      .exactOptional(),
    DatabaseName: z.intersection(
      QueryPlanningContextDatabaseNameStringSchema,
      z.any().meta({ description: 'The database containing the table.' }),
    ),
    QueryAsOfTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
          }),
      )
      .exactOptional(),
    QueryParameters: z
      .intersection(
        QueryParameterMapSchema,
        z.any().meta({ description: 'A map consisting of key-value pairs.' }),
      )
      .exactOptional(),
    TransactionId: z
      .intersection(
        TransactionIdStringSchema,
        z
          .any()
          .meta({
            description:
              'The transaction ID at which to read the table contents. If this transaction is not committed, the read will be treated as part of that transaction and will see its writes. If this transaction has aborted, an error will be returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure containing information about the query plan.' })

export type QueryPlanningContextSchema = z.infer<typeof QueryPlanningContextSchema>

export const RegisterResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnStringSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the resource that you want to register.',
      }),
  ),
  UseServiceLinkedRole: z
    .intersection(
      NullableBooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Designates an Identity and Access Management (IAM) service-linked role by registering this role with the Data Catalog. A service-linked role is a unique type of IAM role that is linked directly to Lake Formation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/service-linked-roles.html">Using Service-Linked Roles for Lake Formation</a>.</p>',
        }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      IAMRoleArnSchema,
      z.any().meta({ description: 'The identifier for the role that registers the resource.' }),
    )
    .exactOptional(),
  WithFederation: z
    .intersection(
      NullableBooleanSchema,
      z.any().meta({ description: 'Whether or not the resource is a federated resource.' }),
    )
    .exactOptional(),
})

export type RegisterResourceRequestSchema = z.infer<typeof RegisterResourceRequestSchema>

export const RemoveLFTagsFromResourceRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
    )
    .exactOptional(),
  Resource: z.intersection(
    ResourceSchema,
    z
      .any()
      .meta({
        description: 'The database, table, or column resource where you want to remove an LF-tag.',
      }),
  ),
  LFTags: z.intersection(
    LFTagsListSchema,
    z.any().meta({ description: 'The LF-tags to be removed from the resource.' }),
  ),
})

export type RemoveLFTagsFromResourceRequestSchema = z.infer<
  typeof RemoveLFTagsFromResourceRequestSchema
>

export const RevokePermissionsRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
    )
    .exactOptional(),
  Principal: z.intersection(
    DataLakePrincipalSchema,
    z.any().meta({ description: 'The principal to be revoked permissions on the resource.' }),
  ),
  Resource: z.intersection(
    ResourceSchema,
    z.any().meta({ description: 'The resource to which permissions are to be revoked.' }),
  ),
  Permissions: z.intersection(
    PermissionListSchema,
    z
      .any()
      .meta({
        description:
          'The permissions revoked to the principal on the resource. For information about permissions, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/security-data-access.html">Security and Access Control to Metadata and Data</a>.',
      }),
  ),
  PermissionsWithGrantOption: z
    .intersection(
      PermissionListSchema,
      z
        .any()
        .meta({
          description:
            'Indicates a list of permissions for which to revoke the grant option allowing the principal to pass permissions to other principals.',
        }),
    )
    .exactOptional(),
})

export type RevokePermissionsRequestSchema = z.infer<typeof RevokePermissionsRequestSchema>

export const SearchPageSizeSchema = z.int().min(1).max(100)

export type SearchPageSizeSchema = z.infer<typeof SearchPageSizeSchema>

export const SearchDatabasesByLFTagsRequestSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: 'A continuation token, if this is not the first call to retrieve this list.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      SearchPageSizeSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
    )
    .exactOptional(),
  Expression: z.intersection(
    ExpressionSchema,
    z
      .any()
      .meta({
        description:
          'A list of conditions (<code>LFTag</code> structures) to search for in database resources.',
      }),
  ),
})

export type SearchDatabasesByLFTagsRequestSchema = z.infer<
  typeof SearchDatabasesByLFTagsRequestSchema
>

export const SearchTablesByLFTagsRequestSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: 'A continuation token, if this is not the first call to retrieve this list.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      SearchPageSizeSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
    )
    .exactOptional(),
  Expression: z.intersection(
    ExpressionSchema,
    z
      .any()
      .meta({
        description:
          'A list of conditions (<code>LFTag</code> structures) to search for in table resources.',
      }),
  ),
})

export type SearchTablesByLFTagsRequestSchema = z.infer<typeof SearchTablesByLFTagsRequestSchema>

export const SyntheticStartQueryPlanningRequestQueryStringSchema = z.string().min(1)

export type SyntheticStartQueryPlanningRequestQueryStringSchema = z.infer<
  typeof SyntheticStartQueryPlanningRequestQueryStringSchema
>

export const StartQueryPlanningRequestSchema = z.object({
  QueryPlanningContext: z.intersection(
    QueryPlanningContextSchema,
    z.any().meta({ description: 'A structure containing information about the query plan.' }),
  ),
  QueryString: z.intersection(
    SyntheticStartQueryPlanningRequestQueryStringSchema,
    z
      .any()
      .meta({ description: 'A PartiQL query statement used as an input to the planner service.' }),
  ),
})

export type StartQueryPlanningRequestSchema = z.infer<typeof StartQueryPlanningRequestSchema>

export const TransactionTypeSchema = z.enum(['READ_AND_WRITE', 'READ_ONLY'])

export type TransactionTypeSchema = z.infer<typeof TransactionTypeSchema>

export const StartTransactionRequestSchema = z.object({
  TransactionType: z
    .intersection(
      TransactionTypeSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether this transaction should be read only or read and write. Writes made using a read-only transaction ID will be rejected. Read-only transactions do not need to be committed. ',
        }),
    )
    .exactOptional(),
})

export type StartTransactionRequestSchema = z.infer<typeof StartTransactionRequestSchema>

export const StorageOptimizerConfigKeySchema = z.string()

export type StorageOptimizerConfigKeySchema = z.infer<typeof StorageOptimizerConfigKeySchema>

export const StorageOptimizerConfigMapSchema = z.record(z.string(), StorageOptimizerConfigSchema)

export type StorageOptimizerConfigMapSchema = z.infer<typeof StorageOptimizerConfigMapSchema>

export const UpdateDataCellsFilterRequestSchema = z.object({
  TableData: z.intersection(
    DataCellsFilterSchema,
    z
      .any()
      .meta({
        description:
          'A <code>DataCellsFilter</code> structure containing information about the data cells filter.',
      }),
  ),
})

export type UpdateDataCellsFilterRequestSchema = z.infer<typeof UpdateDataCellsFilterRequestSchema>

export const UpdateLFTagRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        }),
    )
    .exactOptional(),
  TagKey: z.intersection(
    LFTagKeySchema,
    z.any().meta({ description: 'The key-name for the LF-tag for which to add or delete values.' }),
  ),
  TagValuesToDelete: z
    .intersection(
      TagValueListSchema,
      z.any().meta({ description: 'A list of LF-tag values to delete from the LF-tag.' }),
    )
    .exactOptional(),
  TagValuesToAdd: z
    .intersection(
      TagValueListSchema,
      z.any().meta({ description: 'A list of LF-tag values to add from the LF-tag.' }),
    )
    .exactOptional(),
})

export type UpdateLFTagRequestSchema = z.infer<typeof UpdateLFTagRequestSchema>

export const UpdateResourceRequestSchema = z.object({
  RoleArn: z.intersection(
    IAMRoleArnSchema,
    z
      .any()
      .meta({
        description: 'The new role to use for the given resource registered in Lake Formation.',
      }),
  ),
  ResourceArn: z.intersection(
    ResourceArnStringSchema,
    z.any().meta({ description: 'The resource ARN.' }),
  ),
  WithFederation: z
    .intersection(
      NullableBooleanSchema,
      z.any().meta({ description: 'Whether or not the resource is a federated resource.' }),
    )
    .exactOptional(),
})

export type UpdateResourceRequestSchema = z.infer<typeof UpdateResourceRequestSchema>

export const WriteOperationListSchema = z.array(WriteOperationSchema).min(1).max(100)

export type WriteOperationListSchema = z.infer<typeof WriteOperationListSchema>

export const UpdateTableObjectsRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The catalog containing the governed table to update. Defaults to the caller’s account ID.',
        }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The database containing the governed table to update.' }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The governed table to update.' }),
  ),
  TransactionId: z
    .intersection(
      TransactionIdStringSchema,
      z.any().meta({ description: 'The transaction at which to do the write.' }),
    )
    .exactOptional(),
  WriteOperations: z.intersection(
    WriteOperationListSchema,
    z
      .any()
      .meta({
        description:
          'A list of <code>WriteOperation</code> objects that define an object to add to or delete from the manifest for a governed table.',
      }),
  ),
})

export type UpdateTableObjectsRequestSchema = z.infer<typeof UpdateTableObjectsRequestSchema>

export const UpdateTableStorageOptimizerRequestSchema = z.object({
  CatalogId: z
    .intersection(
      CatalogIdStringSchema,
      z.any().meta({ description: 'The Catalog ID of the table.' }),
    )
    .exactOptional(),
  DatabaseName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'Name of the database where the table is present.' }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'Name of the table for which to enable the storage optimizer.' }),
  ),
  StorageOptimizerConfig: z.intersection(
    StorageOptimizerConfigMapSchema,
    z.any().meta({ description: 'Name of the table for which to enable the storage optimizer.' }),
  ),
})

export type UpdateTableStorageOptimizerRequestSchema = z.infer<
  typeof UpdateTableStorageOptimizerRequestSchema
>
