import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AddLFTagsToResourceResponseSchema,
  AssumeDecoratedRoleWithSAMLResponseSchema,
  AuditContextStringSchema,
  AuthorizedSessionTagValueListSchema,
  BatchGrantPermissionsResponseSchema,
  BatchPermissionsRequestEntrySchema,
  BatchRevokePermissionsResponseSchema,
  CancelTransactionResponseSchema,
  CatalogIdStringSchema,
  CatalogResourceSchema,
  ColumnNamesSchema,
  ColumnWildcardSchema,
  CommitTransactionResponseSchema,
  CreateDataCellsFilterResponseSchema,
  CreateLFTagResponseSchema,
  DataCellsFilterResourceSchema,
  DataLakePrincipalListSchema,
  DataLakePrincipalStringSchema,
  DataLocationResourceSchema,
  DatabaseResourceSchema,
  DeleteDataCellsFilterResponseSchema,
  DeleteLFTagResponseSchema,
  DeleteObjectsOnCancelResponseSchema,
  DeregisterResourceResponseSchema,
  DescribeResourceResponseSchema,
  DescribeTransactionResponseSchema,
  ExtendTransactionResponseSchema,
  FilterConditionSchema,
  GetDataCellsFilterResponseSchema,
  GetDataLakeSettingsResponseSchema,
  GetEffectivePermissionsForPathResponseSchema,
  GetLFTagResponseSchema,
  GetQueryStateResponseSchema,
  GetQueryStatisticsResponseSchema,
  GetResourceLFTagsResponseSchema,
  GetTableObjectsResponseSchema,
  GetTemporaryGluePartitionCredentialsResponseSchema,
  GetTemporaryGlueTableCredentialsResponseSchema,
  GetWorkUnitResultsResponseSchema,
  GetWorkUnitsResponseSchema,
  GrantPermissionsResponseSchema,
  LFTagKeyResourceSchema,
  LFTagPairSchema,
  LFTagPolicyResourceSchema,
  LFTagSchema,
  LFTagValueSchema,
  ListDataCellsFilterResponseSchema,
  ListLFTagsResponseSchema,
  ListPermissionsResponseSchema,
  ListResourcesResponseSchema,
  ListTableStorageOptimizersResponseSchema,
  ListTransactionsResponseSchema,
  NameStringSchema,
  NullableBooleanSchema,
  ParametersMapSchema,
  PermissionSchema,
  PermissionTypeSchema,
  PrincipalPermissionsListSchema,
  PutDataLakeSettingsResponseSchema,
  QueryParameterMapSchema,
  QueryPlanningContextDatabaseNameStringSchema,
  RegisterResourceResponseSchema,
  RemoveLFTagsFromResourceResponseSchema,
  RevokePermissionsResponseSchema,
  RowFilterSchema,
  SearchDatabasesByLFTagsResponseSchema,
  SearchTablesByLFTagsResponseSchema,
  StartQueryPlanningResponseSchema,
  StartTransactionResponseSchema,
  StorageOptimizerConfigSchema,
  TableResourceSchema,
  TableWildcardSchema,
  TableWithColumnsResourceSchema,
  TimestampSchema,
  TransactionIdStringSchema,
  TrustedResourceOwnersSchema,
  UpdateDataCellsFilterResponseSchema,
  UpdateLFTagResponseSchema,
  UpdateResourceResponseSchema,
  UpdateTableObjectsResponseSchema,
  UpdateTableStorageOptimizerResponseSchema,
  ValueStringListSchema,
  VersionStringSchema,
  VirtualObjectSchema,
  WriteOperationSchema,
} from './components'

export const contract = {
  postAddLFTagsToResource: oc
    .route({
      method: 'POST',
      path: '/AddLFTagsToResource',
      description: 'Attaches one or more LF-tags to an existing resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
        ),
        Resource: v.pipe(
          v.partial(
            v.object({
              Catalog: v.intersect([
                CatalogResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
                  ),
                ),
              ]),
              Database: v.intersect([
                DatabaseResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The database for the resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database permissions to a principal. ',
                  ),
                ),
              ]),
              Table: v.intersect([
                TableResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The table for the resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
                  ),
                ),
              ]),
              TableWithColumns: v.intersect([
                TableWithColumnsResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The table with columns for the resource. A principal with permissions to this resource can select metadata from the columns of a table in the Data Catalog and the underlying data in Amazon S3.',
                  ),
                ),
              ]),
              DataLocation: v.intersect([
                DataLocationResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The location of an Amazon S3 path where permissions are granted or revoked. ',
                  ),
                ),
              ]),
              DataCellsFilter: v.intersect([
                DataCellsFilterResourceSchema,
                v.pipe(v.any(), v.description('A data cell filter.')),
              ]),
              LFTag: v.intersect([
                LFTagKeyResourceSchema,
                v.pipe(v.any(), v.description('The LF-tag key and values attached to a resource.')),
              ]),
              LFTagPolicy: v.intersect([
                LFTagPolicyResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "A list of LF-tag conditions that define a resource's LF-tag policy.",
                  ),
                ),
              ]),
            }),
          ),
          v.description('A structure for the resource.'),
        ),
        LFTags: v.pipe(
          v.pipe(v.array(LFTagPairSchema), v.minLength(1), v.maxLength(50)),
          v.description('The LF-tags to attach to the resource.'),
        ),
      }),
    )
    .output(AddLFTagsToResourceResponseSchema),
  postAssumeDecoratedRoleWithSAML: oc
    .route({
      method: 'POST',
      path: '/AssumeDecoratedRoleWithSAML',
      description:
        '<p>Allows a caller to assume an IAM role decorated as the SAML user specified in the SAML assertion included in the request. This decoration allows Lake Formation to enforce access policies against the SAML users and groups. This API operation requires SAML federation setup in the caller’s account as it can only be called with valid SAML assertions. Lake Formation does not scope down the permission of the assumed role. All permissions attached to the role via the SAML federation setup will be included in the role session. </p> <p> This decorated role is expected to access data in Amazon S3 by getting temporary access from Lake Formation which is authorized via the virtual API <code>GetDataAccess</code>. Therefore, all SAML roles that can be assumed via <code>AssumeDecoratedRoleWithSAML</code> must at a minimum include <code>lakeformation:GetDataAccess</code> in their role policies. A typical IAM policy attached to such a role would look as follows: </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        SAMLAssertion: v.pipe(
          v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(100000)),
          v.description(
            'A SAML assertion consisting of an assertion statement for the user who needs temporary credentials. This must match the SAML assertion that was issued to IAM. This must be Base64 encoded.',
          ),
        ),
        RoleArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:aws:iam::[0-9]*:role\/.*/)),
          v.description(
            'The role that represents an IAM principal whose scope down policy allows it to call credential vending APIs such as <code>GetTemporaryTableCredentials</code>. The caller must also have iam:PassRole permission on this role. ',
          ),
        ),
        PrincipalArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:aws:iam::[0-9]*:saml-provider\/.*/)),
          v.description(
            'The Amazon Resource Name (ARN) of the SAML provider in IAM that describes the IdP.',
          ),
        ),
        DurationSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(900), v.maxValue(43200)),
            v.description(
              'The time period, between 900 and 43,200 seconds, for the timeout of the temporary credentials.',
            ),
          ),
        ),
      }),
    )
    .output(AssumeDecoratedRoleWithSAMLResponseSchema),
  postBatchGrantPermissions: oc
    .route({
      method: 'POST',
      path: '/BatchGrantPermissions',
      description: 'Batch operation to grant permissions to the principal.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
        ),
        Entries: v.pipe(
          v.array(BatchPermissionsRequestEntrySchema),
          v.description(
            'A list of up to 20 entries for resource permissions to be granted by batch operation to the principal.',
          ),
        ),
      }),
    )
    .output(BatchGrantPermissionsResponseSchema),
  postBatchRevokePermissions: oc
    .route({
      method: 'POST',
      path: '/BatchRevokePermissions',
      description: 'Batch operation to revoke permissions from the principal.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
        ),
        Entries: v.pipe(
          v.array(BatchPermissionsRequestEntrySchema),
          v.description(
            'A list of up to 20 entries for resource permissions to be revoked by batch operation to the principal.',
          ),
        ),
      }),
    )
    .output(BatchRevokePermissionsResponseSchema),
  postCancelTransaction: oc
    .route({
      method: 'POST',
      path: '/CancelTransaction',
      description:
        'Attempts to cancel the specified transaction. Returns an exception if the transaction was previously committed.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TransactionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[\p{L}\p{N}\p{P}]*/u),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The transaction to cancel.'),
        ),
      }),
    )
    .output(CancelTransactionResponseSchema),
  postCommitTransaction: oc
    .route({
      method: 'POST',
      path: '/CommitTransaction',
      description:
        'Attempts to commit the specified transaction. Returns an exception if the transaction was previously aborted. This API action is idempotent if called multiple times for the same transaction.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TransactionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[\p{L}\p{N}\p{P}]*/u),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The transaction to commit.'),
        ),
      }),
    )
    .output(CommitTransactionResponseSchema),
  postCreateDataCellsFilter: oc
    .route({
      method: 'POST',
      path: '/CreateDataCellsFilter',
      description:
        'Creates a data cell filter to allow one to grant access to certain columns on certain rows.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TableData: v.pipe(
          v.partial(
            v.object({
              TableCatalogId: v.intersect([
                CatalogIdStringSchema,
                v.pipe(v.any(), v.description('The ID of the catalog to which the table belongs.')),
              ]),
              DatabaseName: v.intersect([
                NameStringSchema,
                v.pipe(v.any(), v.description('A database in the Glue Data Catalog.')),
              ]),
              TableName: v.intersect([
                NameStringSchema,
                v.pipe(v.any(), v.description('A table in the database.')),
              ]),
              Name: v.intersect([
                NameStringSchema,
                v.pipe(
                  v.any(),
                  v.description('The name given by the user to the data filter cell.'),
                ),
              ]),
              RowFilter: v.intersect([
                RowFilterSchema,
                v.pipe(v.any(), v.description('A PartiQL predicate.')),
              ]),
              ColumnNames: v.intersect([
                ColumnNamesSchema,
                v.pipe(v.any(), v.description('A list of column names.')),
              ]),
              ColumnWildcard: v.intersect([
                ColumnWildcardSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A wildcard with exclusions.</p> <p>You must specify either a <code>ColumnNames</code> list or the <code>ColumnWildCard</code>. </p>',
                  ),
                ),
              ]),
              VersionId: v.intersect([
                VersionStringSchema,
                v.pipe(v.any(), v.description('The ID of the data cells filter version.')),
              ]),
            }),
          ),
          v.description('A structure that describes certain columns on certain rows.'),
        ),
      }),
    )
    .output(CreateDataCellsFilterResponseSchema),
  postCreateLFTag: oc
    .route({
      method: 'POST',
      path: '/CreateLFTag',
      description: 'Creates an LF-tag with the specified name and values.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
        ),
        TagKey: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('The key-name for the LF-tag.'),
        ),
        TagValues: v.pipe(
          v.pipe(v.array(LFTagValueSchema), v.minLength(1), v.maxLength(50)),
          v.description('A list of possible values an attribute can take.'),
        ),
      }),
    )
    .output(CreateLFTagResponseSchema),
  postDeleteDataCellsFilter: oc
    .route({
      method: 'POST',
      path: '/DeleteDataCellsFilter',
      description: 'Deletes a data cell filter.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          TableCatalogId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The ID of the catalog to which the table belongs.'),
          ),
          DatabaseName: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('A database in the Glue Data Catalog.'),
          ),
          TableName: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('A table in the database.'),
          ),
          Name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The name given by the user to the data filter cell.'),
          ),
        }),
      ),
    )
    .output(DeleteDataCellsFilterResponseSchema),
  postDeleteLFTag: oc
    .route({
      method: 'POST',
      path: '/DeleteLFTag',
      description:
        'Deletes the specified LF-tag given a key name. If the input parameter tag key was not found, then the operation will throw an exception. When you delete an LF-tag, the <code>LFTagPolicy</code> attached to the LF-tag becomes invalid. If the deleted LF-tag was still assigned to any resource, the tag policy attach to the deleted LF-tag will no longer be applied to the resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
        ),
        TagKey: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('The key-name for the LF-tag to delete.'),
        ),
      }),
    )
    .output(DeleteLFTagResponseSchema),
  postDeleteObjectsOnCancel: oc
    .route({
      method: 'POST',
      path: '/DeleteObjectsOnCancel',
      description:
        '<p>For a specific governed table, provides a list of Amazon S3 objects that will be written during the current transaction and that can be automatically deleted if the transaction is canceled. Without this call, no Amazon S3 objects are automatically deleted when a transaction cancels. </p> <p> The Glue ETL library function <code>write_dynamic_frame.from_catalog()</code> includes an option to automatically call <code>DeleteObjectsOnCancel</code> before writes. For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/transactions-data-operations.html#rolling-back-writes">Rolling Back Amazon S3 Writes</a>. </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The Glue data catalog that contains the governed table. Defaults to the current account ID.',
            ),
          ),
        ),
        DatabaseName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The database that contains the governed table.'),
        ),
        TableName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name of the governed table.'),
        ),
        TransactionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[\p{L}\p{N}\p{P}]*/u),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('ID of the transaction that the writes occur in.'),
        ),
        Objects: v.pipe(
          v.pipe(v.array(VirtualObjectSchema), v.minLength(1), v.maxLength(100)),
          v.description(
            'A list of VirtualObject structures, which indicates the Amazon S3 objects to be deleted if the transaction cancels.',
          ),
        ),
      }),
    )
    .output(DeleteObjectsOnCancelResponseSchema),
  postDeregisterResource: oc
    .route({
      method: 'POST',
      path: '/DeregisterResource',
      description:
        '<p>Deregisters the resource as managed by the Data Catalog.</p> <p>When you deregister a path, Lake Formation removes the path from the inline policy attached to your service-linked role.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.pipe(
          v.string(),
          v.description(
            'The Amazon Resource Name (ARN) of the resource that you want to deregister.',
          ),
        ),
      }),
    )
    .output(DeregisterResourceResponseSchema),
  postDescribeResource: oc
    .route({
      method: 'POST',
      path: '/DescribeResource',
      description:
        'Retrieves the current data access role for the given resource registered in Lake Formation.',
      successDescription: 'Success',
    })
    .input(v.object({ ResourceArn: v.pipe(v.string(), v.description('The resource ARN.')) }))
    .output(DescribeResourceResponseSchema),
  postDescribeTransaction: oc
    .route({
      method: 'POST',
      path: '/DescribeTransaction',
      description: 'Returns the details of a single transaction.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TransactionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[\p{L}\p{N}\p{P}]*/u),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The transaction for which to return status.'),
        ),
      }),
    )
    .output(DescribeTransactionResponseSchema),
  postExtendTransaction: oc
    .route({
      method: 'POST',
      path: '/ExtendTransaction',
      description:
        '<p>Indicates to the service that the specified transaction is still active and should not be treated as idle and aborted.</p> <p>Write transactions that remain idle for a long period are automatically aborted unless explicitly extended.</p>',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          TransactionId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[\p{L}\p{N}\p{P}]*/u),
              v.minCodePoints(1),
              v.maxCodePoints(255),
            ),
            v.description('The transaction to extend.'),
          ),
        }),
      ),
    )
    .output(ExtendTransactionResponseSchema),
  postGetDataCellsFilter: oc
    .route({
      method: 'POST',
      path: '/GetDataCellsFilter',
      description: 'Returns a data cells filter.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TableCatalogId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The ID of the catalog to which the table belongs.'),
        ),
        DatabaseName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('A database in the Glue Data Catalog.'),
        ),
        TableName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('A table in the database.'),
        ),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name given by the user to the data filter cell.'),
        ),
      }),
    )
    .output(GetDataCellsFilterResponseSchema),
  postGetDataLakeSettings: oc
    .route({
      method: 'POST',
      path: '/GetDataLakeSettings',
      description:
        'Retrieves the list of the data lake administrators of a Lake Formation-managed data lake. ',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          CatalogId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
        }),
      ),
    )
    .output(GetDataLakeSettingsResponseSchema),
  postGetEffectivePermissionsForPath: oc
    .route({
      method: 'POST',
      path: '/GetEffectivePermissionsForPath',
      description:
        'Returns the Lake Formation permissions for a specified table or database resource located at a path in Amazon S3. <code>GetEffectivePermissionsForPath</code> will not return databases and tables if the catalog is encrypted.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
        ),
        ResourceArn: v.pipe(
          v.string(),
          v.description(
            'The Amazon Resource Name (ARN) of the resource for which you want to get permissions.',
          ),
        ),
      }),
    )
    .output(GetEffectivePermissionsForPathResponseSchema),
  postGetLFTag: oc
    .route({
      method: 'POST',
      path: '/GetLFTag',
      description: 'Returns an LF-tag definition.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
        ),
        TagKey: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('The key-name for the LF-tag.'),
        ),
      }),
    )
    .output(GetLFTagResponseSchema),
  postGetQueryState: oc
    .route({
      method: 'POST',
      path: '/GetQueryState',
      description:
        'Returns the state of a query previously submitted. Clients are expected to poll <code>GetQueryState</code> to monitor the current state of the planning before retrieving the work units. A query state is only visible to the principal that made the initial call to <code>StartQueryPlanning</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        QueryId: v.pipe(
          v.pipe(v.string(), v.codePoints(36)),
          v.description('The ID of the plan query operation.'),
        ),
      }),
    )
    .output(GetQueryStateResponseSchema),
  postGetQueryStatistics: oc
    .route({
      method: 'POST',
      path: '/GetQueryStatistics',
      description: 'Retrieves statistics on the planning and execution of a query.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        QueryId: v.pipe(
          v.pipe(v.string(), v.codePoints(36)),
          v.description('The ID of the plan query operation.'),
        ),
      }),
    )
    .output(GetQueryStatisticsResponseSchema),
  postGetResourceLFTags: oc
    .route({
      method: 'POST',
      path: '/GetResourceLFTags',
      description: 'Returns the LF-tags applied to a resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
        ),
        Resource: v.pipe(
          v.partial(
            v.object({
              Catalog: v.intersect([
                CatalogResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
                  ),
                ),
              ]),
              Database: v.intersect([
                DatabaseResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The database for the resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database permissions to a principal. ',
                  ),
                ),
              ]),
              Table: v.intersect([
                TableResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The table for the resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
                  ),
                ),
              ]),
              TableWithColumns: v.intersect([
                TableWithColumnsResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The table with columns for the resource. A principal with permissions to this resource can select metadata from the columns of a table in the Data Catalog and the underlying data in Amazon S3.',
                  ),
                ),
              ]),
              DataLocation: v.intersect([
                DataLocationResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The location of an Amazon S3 path where permissions are granted or revoked. ',
                  ),
                ),
              ]),
              DataCellsFilter: v.intersect([
                DataCellsFilterResourceSchema,
                v.pipe(v.any(), v.description('A data cell filter.')),
              ]),
              LFTag: v.intersect([
                LFTagKeyResourceSchema,
                v.pipe(v.any(), v.description('The LF-tag key and values attached to a resource.')),
              ]),
              LFTagPolicy: v.intersect([
                LFTagPolicyResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "A list of LF-tag conditions that define a resource's LF-tag policy.",
                  ),
                ),
              ]),
            }),
          ),
          v.description('A structure for the resource.'),
        ),
        ShowAssignedLFTags: v.optional(
          v.pipe(v.boolean(), v.description('Indicates whether to show the assigned LF-tags.')),
        ),
      }),
    )
    .output(GetResourceLFTagsResponseSchema),
  postGetTableObjects: oc
    .route({
      method: 'POST',
      path: '/GetTableObjects',
      description:
        'Returns the set of Amazon S3 objects that make up the specified governed table. A transaction ID or timestamp can be specified for time-travel queries.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The catalog containing the governed table. Defaults to the caller’s account.',
            ),
          ),
        ),
        DatabaseName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The database containing the governed table.'),
        ),
        TableName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The governed table for which to retrieve objects.'),
        ),
        TransactionId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[\p{L}\p{N}\p{P}]*/u),
              v.minCodePoints(1),
              v.maxCodePoints(255),
            ),
            v.description(
              'The transaction ID at which to read the governed table contents. If this transaction has aborted, an error is returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
            ),
          ),
        ),
        QueryAsOfTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The time as of when to read the governed table contents. If not set, the most recent transaction commit time is used. Cannot be specified along with <code>TransactionId</code>.',
            ),
          ),
        ),
        PartitionPredicate: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
            v.description(
              '<p>A predicate to filter the objects returned based on the partition keys defined in the governed table.</p> <ul> <li> <p>The comparison operators supported are: =, &gt;, &lt;, &gt;=, &lt;=</p> </li> <li> <p>The logical operators supported are: AND</p> </li> <li> <p>The data types supported are integer, long, date(yyyy-MM-dd), timestamp(yyyy-MM-dd HH:mm:ssXXX or yyyy-MM-dd HH:mm:ss"), string and decimal.</p> </li> </ul>',
            ),
          ),
        ),
      }),
    )
    .output(GetTableObjectsResponseSchema),
  postGetTemporaryGluePartitionCredentials: oc
    .route({
      method: 'POST',
      path: '/GetTemporaryGluePartitionCredentials',
      description:
        'This API is identical to <code>GetTemporaryTableCredentials</code> except that this is used when the target Data Catalog resource is of type Partition. Lake Formation restricts the permission of the vended credentials with the same scope down policy which restricts access to a single Amazon S3 prefix.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TableArn: v.pipe(v.string(), v.description("The ARN of the partitions' table.")),
        Partition: v.pipe(
          v.partial(
            v.object({
              Values: v.intersect([
                ValueStringListSchema,
                v.pipe(v.any(), v.description('The list of partition values.')),
              ]),
            }),
          ),
          v.description('Contains a list of values defining partitions.'),
        ),
        Permissions: v.optional(
          v.pipe(
            v.array(PermissionSchema),
            v.description(
              'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
            ),
          ),
        ),
        DurationSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(900), v.maxValue(43200)),
            v.description(
              'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
            ),
          ),
        ),
        AuditContext: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AdditionalAuditContext: v.intersect([
                  AuditContextStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The filter engine can populate the 'AdditionalAuditContext' information with the request ID for you to track. This information will be displayed in CloudTrail log in your account.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'A structure used to include auditing information on the privileged API. ',
            ),
          ),
        ),
        SupportedPermissionTypes: v.pipe(
          v.pipe(v.array(PermissionTypeSchema), v.minLength(1), v.maxLength(255)),
          v.description(
            'A list of supported permission types for the partition. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
          ),
        ),
      }),
    )
    .output(GetTemporaryGluePartitionCredentialsResponseSchema),
  postGetTemporaryGlueTableCredentials: oc
    .route({
      method: 'POST',
      path: '/GetTemporaryGlueTableCredentials',
      description:
        'Allows a caller in a secure environment to assume a role with permission to access Amazon S3. In order to vend such credentials, Lake Formation assumes the role associated with a registered location, for example an Amazon S3 bucket, with a scope down policy which restricts the access to a single prefix.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TableArn: v.pipe(
          v.string(),
          v.description(
            'The ARN identifying a table in the Data Catalog for the temporary credentials request.',
          ),
        ),
        Permissions: v.optional(
          v.pipe(
            v.array(PermissionSchema),
            v.description(
              'Filters the request based on the user having been granted a list of specified permissions on the requested resource(s).',
            ),
          ),
        ),
        DurationSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(900), v.maxValue(43200)),
            v.description(
              'The time period, between 900 and 21,600 seconds, for the timeout of the temporary credentials.',
            ),
          ),
        ),
        AuditContext: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AdditionalAuditContext: v.intersect([
                  AuditContextStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The filter engine can populate the 'AdditionalAuditContext' information with the request ID for you to track. This information will be displayed in CloudTrail log in your account.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'A structure used to include auditing information on the privileged API. ',
            ),
          ),
        ),
        SupportedPermissionTypes: v.pipe(
          v.pipe(v.array(PermissionTypeSchema), v.minLength(1), v.maxLength(255)),
          v.description(
            'A list of supported permission types for the table. Valid values are <code>COLUMN_PERMISSION</code> and <code>CELL_FILTER_PERMISSION</code>.',
          ),
        ),
      }),
    )
    .output(GetTemporaryGlueTableCredentialsResponseSchema),
  postGetWorkUnitResults: oc
    .route({
      method: 'POST',
      path: '/GetWorkUnitResults',
      description:
        'Returns the work units resulting from the query. Work units can be executed in any order and in parallel. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        QueryId: v.pipe(
          v.pipe(v.string(), v.codePoints(36)),
          v.description('The ID of the plan query operation for which to get results.'),
        ),
        WorkUnitId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'The work unit ID for which to get results. Value generated by enumerating <code>WorkUnitIdMin</code> to <code>WorkUnitIdMax</code> (inclusive) from the <code>WorkUnitRange</code> in the output of <code>GetWorkUnits</code>.',
          ),
        ),
        WorkUnitToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'A work token used to query the execution service. Token output from <code>GetWorkUnits</code>.',
          ),
        ),
      }),
    )
    .output(GetWorkUnitResultsResponseSchema),
  postGetWorkUnits: oc
    .route({
      method: 'POST',
      path: '/GetWorkUnits',
      description:
        'Retrieves the work units generated by the <code>StartQueryPlanning</code> operation.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        PageSize: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        QueryId: v.pipe(
          v.pipe(v.string(), v.codePoints(36)),
          v.description('The ID of the plan query operation.'),
        ),
      }),
    )
    .output(GetWorkUnitsResponseSchema),
  postGrantPermissions: oc
    .route({
      method: 'POST',
      path: '/GrantPermissions',
      description:
        '<p>Grants permissions to the principal to access metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3.</p> <p>For information about permissions, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/security-data-access.html">Security and Access Control to Metadata and Data</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
        ),
        Principal: v.pipe(
          v.partial(
            v.object({
              DataLakePrincipalIdentifier: v.intersect([
                DataLakePrincipalStringSchema,
                v.pipe(v.any(), v.description('An identifier for the Lake Formation principal.')),
              ]),
            }),
          ),
          v.description(
            'The Lake Formation principal. Supported principals are IAM users or IAM roles.',
          ),
        ),
        Resource: v.pipe(
          v.partial(
            v.object({
              Catalog: v.intersect([
                CatalogResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
                  ),
                ),
              ]),
              Database: v.intersect([
                DatabaseResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The database for the resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database permissions to a principal. ',
                  ),
                ),
              ]),
              Table: v.intersect([
                TableResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The table for the resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
                  ),
                ),
              ]),
              TableWithColumns: v.intersect([
                TableWithColumnsResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The table with columns for the resource. A principal with permissions to this resource can select metadata from the columns of a table in the Data Catalog and the underlying data in Amazon S3.',
                  ),
                ),
              ]),
              DataLocation: v.intersect([
                DataLocationResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The location of an Amazon S3 path where permissions are granted or revoked. ',
                  ),
                ),
              ]),
              DataCellsFilter: v.intersect([
                DataCellsFilterResourceSchema,
                v.pipe(v.any(), v.description('A data cell filter.')),
              ]),
              LFTag: v.intersect([
                LFTagKeyResourceSchema,
                v.pipe(v.any(), v.description('The LF-tag key and values attached to a resource.')),
              ]),
              LFTagPolicy: v.intersect([
                LFTagPolicyResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "A list of LF-tag conditions that define a resource's LF-tag policy.",
                  ),
                ),
              ]),
            }),
          ),
          v.description('A structure for the resource.'),
        ),
        Permissions: v.pipe(
          v.array(PermissionSchema),
          v.description(
            'The permissions granted to the principal on the resource. Lake Formation defines privileges to grant and revoke access to metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3. Lake Formation requires that each principal be authorized to perform a specific task on Lake Formation resources. ',
          ),
        ),
        PermissionsWithGrantOption: v.optional(
          v.pipe(
            v.array(PermissionSchema),
            v.description(
              'Indicates a list of the granted permissions that the principal may pass to other users. These permissions may only be a subset of the permissions granted in the <code>Privileges</code>.',
            ),
          ),
        ),
      }),
    )
    .output(GrantPermissionsResponseSchema),
  postListDataCellsFilter: oc
    .route({
      method: 'POST',
      path: '/ListDataCellsFilter',
      description: 'Lists all the data cell filters on a table.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Table: v.optional(
          v.pipe(
            v.partial(
              v.object({
                CatalogId: v.intersect([
                  CatalogIdStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
                    ),
                  ),
                ]),
                DatabaseName: v.intersect([
                  NameStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the database for the table. Unique to a Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database privileges to a principal. ',
                    ),
                  ),
                ]),
                Name: v.intersect([
                  NameStringSchema,
                  v.pipe(v.any(), v.description('The name of the table.')),
                ]),
                TableWildcard: v.intersect([
                  TableWildcardSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>A wildcard object representing every table under a database.</p> <p>At least one of <code>TableResource$Name</code> or <code>TableResource$TableWildcard</code> is required.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'A structure for the table object. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
            ),
          ),
        ),
      }),
    )
    .output(ListDataCellsFilterResponseSchema),
  postListLFTags: oc
    .route({
      method: 'POST',
      path: '/ListLFTags',
      description: 'Lists LF-tags that the requester has permission to view. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
        ),
        ResourceShareType: v.optional(
          v.pipe(
            v.picklist(['FOREIGN', 'ALL']),
            v.description(
              'If resource share type is <code>ALL</code>, returns both in-account LF-tags and shared LF-tags that the requester has permission to view. If resource share type is <code>FOREIGN</code>, returns all share LF-tags that the requester can view. If no resource share type is passed, lists LF-tags in the given catalog ID that the requester has permission to view.',
            ),
          ),
        ),
      }),
    )
    .output(ListLFTagsResponseSchema),
  postListPermissions: oc
    .route({
      method: 'POST',
      path: '/ListPermissions',
      description:
        '<p>Returns a list of the principal permissions on the resource, filtered by the permissions of the caller. For example, if you are granted an ALTER permission, you are able to see only the principal permissions for ALTER.</p> <p>This operation returns only those permissions that have been explicitly granted.</p> <p>For information about permissions, see <a href="https://docs-aws.amazon.com/lake-formation/latest/dg/security-data-access.html">Security and Access Control to Metadata and Data</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
        ),
        Principal: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DataLakePrincipalIdentifier: v.intersect([
                  DataLakePrincipalStringSchema,
                  v.pipe(v.any(), v.description('An identifier for the Lake Formation principal.')),
                ]),
              }),
            ),
            v.description(
              'The Lake Formation principal. Supported principals are IAM users or IAM roles.',
            ),
          ),
        ),
        ResourceType: v.optional(
          v.pipe(
            v.picklist([
              'CATALOG',
              'DATABASE',
              'TABLE',
              'DATA_LOCATION',
              'LF_TAG',
              'LF_TAG_POLICY',
              'LF_TAG_POLICY_DATABASE',
              'LF_TAG_POLICY_TABLE',
            ]),
            v.description('Specifies a resource type to filter the permissions returned.'),
          ),
        ),
        Resource: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Catalog: v.intersect([
                  CatalogResourceSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
                    ),
                  ),
                ]),
                Database: v.intersect([
                  DatabaseResourceSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The database for the resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database permissions to a principal. ',
                    ),
                  ),
                ]),
                Table: v.intersect([
                  TableResourceSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The table for the resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
                    ),
                  ),
                ]),
                TableWithColumns: v.intersect([
                  TableWithColumnsResourceSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The table with columns for the resource. A principal with permissions to this resource can select metadata from the columns of a table in the Data Catalog and the underlying data in Amazon S3.',
                    ),
                  ),
                ]),
                DataLocation: v.intersect([
                  DataLocationResourceSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The location of an Amazon S3 path where permissions are granted or revoked. ',
                    ),
                  ),
                ]),
                DataCellsFilter: v.intersect([
                  DataCellsFilterResourceSchema,
                  v.pipe(v.any(), v.description('A data cell filter.')),
                ]),
                LFTag: v.intersect([
                  LFTagKeyResourceSchema,
                  v.pipe(
                    v.any(),
                    v.description('The LF-tag key and values attached to a resource.'),
                  ),
                ]),
                LFTagPolicy: v.intersect([
                  LFTagPolicyResourceSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "A list of LF-tag conditions that define a resource's LF-tag policy.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description('A structure for the resource.'),
          ),
        ),
        IncludeRelated: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5)),
            v.description('Indicates that related permissions should be included in the results.'),
          ),
        ),
      }),
    )
    .output(ListPermissionsResponseSchema),
  postListResources: oc
    .route({
      method: 'POST',
      path: '/ListResources',
      description: 'Lists the resources registered to be managed by the Data Catalog.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        FilterConditionList: v.optional(
          v.pipe(
            v.pipe(v.array(FilterConditionSchema), v.minLength(1), v.maxLength(20)),
            v.description(
              'Any applicable row-level and/or column-level filtering conditions for the resources.',
            ),
          ),
        ),
      }),
    )
    .output(ListResourcesResponseSchema),
  postListTableStorageOptimizers: oc
    .route({
      method: 'POST',
      path: '/ListTableStorageOptimizers',
      description:
        'Returns the configuration of all storage optimizers associated with a specified table.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The Catalog ID of the table.'),
          ),
        ),
        DatabaseName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Name of the database where the table is present.'),
        ),
        TableName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Name of the table.'),
        ),
        StorageOptimizerType: v.optional(
          v.pipe(
            v.picklist(['COMPACTION', 'GARBAGE_COLLECTION', 'ALL']),
            v.description(
              'The specific type of storage optimizers to list. The supported value is <code>compaction</code>.',
            ),
          ),
        ),
      }),
    )
    .output(ListTableStorageOptimizersResponseSchema),
  postListTransactions: oc
    .route({
      method: 'POST',
      path: '/ListTransactions',
      description:
        '<p>Returns metadata about transactions and their status. To prevent the response from growing indefinitely, only uncommitted transactions and those available for time-travel queries are returned.</p> <p>This operation can help you identify uncommitted transactions or to get information about transactions.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The catalog for which to list transactions. Defaults to the account ID of the caller.',
            ),
          ),
        ),
        StatusFilter: v.optional(
          v.pipe(
            v.picklist(['ALL', 'COMPLETED', 'ACTIVE', 'COMMITTED', 'ABORTED']),
            v.description(
              ' A filter indicating the status of transactions to return. Options are ALL | COMPLETED | COMMITTED | ABORTED | ACTIVE. The default is <code>ALL</code>.',
            ),
          ),
        ),
      }),
    )
    .output(ListTransactionsResponseSchema),
  postPutDataLakeSettings: oc
    .route({
      method: 'POST',
      path: '/PutDataLakeSettings',
      description:
        '<p>Sets the list of data lake administrators who have admin privileges on all resources managed by Lake Formation. For more information on admin privileges, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/lake-formation-permissions.html">Granting Lake Formation Permissions</a>.</p> <p>This API replaces the current list of data lake admins with the new list being passed. To add an admin, fetch the current list and add the new admin to that list and pass that list in this API.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
        ),
        DataLakeSettings: v.pipe(
          v.partial(
            v.object({
              DataLakeAdmins: v.intersect([
                DataLakePrincipalListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A list of Lake Formation principals. Supported principals are IAM users or IAM roles.',
                  ),
                ),
              ]),
              CreateDatabaseDefaultPermissions: v.intersect([
                PrincipalPermissionsListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Specifies whether access control on newly created database is managed by Lake Formation permissions or exclusively by IAM permissions.</p> <p>A null value indicates access control by Lake Formation permissions. A value that assigns ALL to IAM_ALLOWED_PRINCIPALS indicates access control by IAM permissions. This is referred to as the setting "Use only IAM access control," and is for backward compatibility with the Glue permission model implemented by IAM permissions.</p> <p>The only permitted values are an empty array or an array that contains a single JSON object that grants ALL to IAM_ALLOWED_PRINCIPALS.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/change-settings.html">Changing the Default Security Settings for Your Data Lake</a>.</p>',
                  ),
                ),
              ]),
              CreateTableDefaultPermissions: v.intersect([
                PrincipalPermissionsListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Specifies whether access control on newly created table is managed by Lake Formation permissions or exclusively by IAM permissions.</p> <p>A null value indicates access control by Lake Formation permissions. A value that assigns ALL to IAM_ALLOWED_PRINCIPALS indicates access control by IAM permissions. This is referred to as the setting "Use only IAM access control," and is for backward compatibility with the Glue permission model implemented by IAM permissions.</p> <p>The only permitted values are an empty array or an array that contains a single JSON object that grants ALL to IAM_ALLOWED_PRINCIPALS.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/change-settings.html">Changing the Default Security Settings for Your Data Lake</a>.</p>',
                  ),
                ),
              ]),
              Parameters: v.intersect([
                ParametersMapSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A key-value map that provides an additional configuration on your data lake. CrossAccountVersion is the key you can configure in the Parameters field. Accepted values for the CrossAccountVersion key are 1, 2, and 3.',
                  ),
                ),
              ]),
              TrustedResourceOwners: v.intersect([
                TrustedResourceOwnersSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "<p>A list of the resource-owning account IDs that the caller's account can use to share their user access details (user ARNs). The user ARNs can be logged in the resource owner's CloudTrail log.</p> <p>You may want to specify this property when you are in a high-trust boundary, such as the same team or company. </p>",
                  ),
                ),
              ]),
              AllowExternalDataFiltering: v.intersect([
                NullableBooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Whether to allow Amazon EMR clusters to access data managed by Lake Formation. </p> <p>If true, you allow Amazon EMR clusters to access data in Amazon S3 locations that are registered with Lake Formation.</p> <p>If false or null, no Amazon EMR clusters will be able to access data in Amazon S3 locations that are registered with Lake Formation.</p> <p>For more information, see <a href="https://docs-aws.amazon.com/lake-formation/latest/dg/getting-started-setup.html#emr-switch">(Optional) Allow Data Filtering on Amazon EMR</a>.</p>',
                  ),
                ),
              ]),
              ExternalDataFilteringAllowList: v.intersect([
                DataLakePrincipalListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A list of the account IDs of Amazon Web Services accounts with Amazon EMR clusters that are to perform data filtering.&gt;',
                  ),
                ),
              ]),
              AuthorizedSessionTagValueList: v.intersect([
                AuthorizedSessionTagValueListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Lake Formation relies on a privileged process secured by Amazon EMR or the third party integrator to tag the user\'s role while assuming it. Lake Formation will publish the acceptable key-value pair, for example key = "LakeFormationTrustedCaller" and value = "TRUE" and the third party integrator must properly tag the temporary security credentials that will be used to call Lake Formation\'s administrative APIs.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'A structure representing a list of Lake Formation principals designated as data lake administrators and lists of principal permission entries for default create database and default create table permissions.',
          ),
        ),
      }),
    )
    .output(PutDataLakeSettingsResponseSchema),
  postRegisterResource: oc
    .route({
      method: 'POST',
      path: '/RegisterResource',
      description:
        '<p>Registers the resource as managed by the Data Catalog.</p> <p>To add or update data, Lake Formation needs read/write access to the chosen Amazon S3 path. Choose a role that you know has permission to do this, or choose the AWSServiceRoleForLakeFormationDataAccess service-linked role. When you register the first Amazon S3 path, the service-linked role and a new inline policy are created on your behalf. Lake Formation adds the first path to the inline policy and attaches it to the service-linked role. When you register subsequent paths, Lake Formation adds the path to the existing policy.</p> <p>The following request registers a new location and gives Lake Formation permission to use the service-linked role to access that location.</p> <p> <code>ResourceArn = arn:aws:s3:::my-bucket UseServiceLinkedRole = true</code> </p> <p>If <code>UseServiceLinkedRole</code> is not set to true, you must provide or set the <code>RoleArn</code>:</p> <p> <code>arn:aws:iam::12345:role/my-data-access-role</code> </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.pipe(
          v.string(),
          v.description(
            'The Amazon Resource Name (ARN) of the resource that you want to register.',
          ),
        ),
        UseServiceLinkedRole: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '<p>Designates an Identity and Access Management (IAM) service-linked role by registering this role with the Data Catalog. A service-linked role is a unique type of IAM role that is linked directly to Lake Formation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/service-linked-roles.html">Using Service-Linked Roles for Lake Formation</a>.</p>',
            ),
          ),
        ),
        RoleArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/arn:aws:iam::[0-9]*:role\/.*/)),
            v.description('The identifier for the role that registers the resource.'),
          ),
        ),
        WithFederation: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether or not the resource is a federated resource.'),
          ),
        ),
      }),
    )
    .output(RegisterResourceResponseSchema),
  postRemoveLFTagsFromResource: oc
    .route({
      method: 'POST',
      path: '/RemoveLFTagsFromResource',
      description:
        'Removes an LF-tag from the resource. Only database, table, or tableWithColumns resource are allowed. To tag columns, use the column inclusion list in <code>tableWithColumns</code> to specify column input.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
        ),
        Resource: v.pipe(
          v.partial(
            v.object({
              Catalog: v.intersect([
                CatalogResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
                  ),
                ),
              ]),
              Database: v.intersect([
                DatabaseResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The database for the resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database permissions to a principal. ',
                  ),
                ),
              ]),
              Table: v.intersect([
                TableResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The table for the resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
                  ),
                ),
              ]),
              TableWithColumns: v.intersect([
                TableWithColumnsResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The table with columns for the resource. A principal with permissions to this resource can select metadata from the columns of a table in the Data Catalog and the underlying data in Amazon S3.',
                  ),
                ),
              ]),
              DataLocation: v.intersect([
                DataLocationResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The location of an Amazon S3 path where permissions are granted or revoked. ',
                  ),
                ),
              ]),
              DataCellsFilter: v.intersect([
                DataCellsFilterResourceSchema,
                v.pipe(v.any(), v.description('A data cell filter.')),
              ]),
              LFTag: v.intersect([
                LFTagKeyResourceSchema,
                v.pipe(v.any(), v.description('The LF-tag key and values attached to a resource.')),
              ]),
              LFTagPolicy: v.intersect([
                LFTagPolicyResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "A list of LF-tag conditions that define a resource's LF-tag policy.",
                  ),
                ),
              ]),
            }),
          ),
          v.description('A structure for the resource.'),
        ),
        LFTags: v.pipe(
          v.pipe(v.array(LFTagPairSchema), v.minLength(1), v.maxLength(50)),
          v.description('The LF-tags to be removed from the resource.'),
        ),
      }),
    )
    .output(RemoveLFTagsFromResourceResponseSchema),
  postRevokePermissions: oc
    .route({
      method: 'POST',
      path: '/RevokePermissions',
      description:
        'Revokes permissions to the principal to access metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
        ),
        Principal: v.pipe(
          v.partial(
            v.object({
              DataLakePrincipalIdentifier: v.intersect([
                DataLakePrincipalStringSchema,
                v.pipe(v.any(), v.description('An identifier for the Lake Formation principal.')),
              ]),
            }),
          ),
          v.description(
            'The Lake Formation principal. Supported principals are IAM users or IAM roles.',
          ),
        ),
        Resource: v.pipe(
          v.partial(
            v.object({
              Catalog: v.intersect([
                CatalogResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
                  ),
                ),
              ]),
              Database: v.intersect([
                DatabaseResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The database for the resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database permissions to a principal. ',
                  ),
                ),
              ]),
              Table: v.intersect([
                TableResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The table for the resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
                  ),
                ),
              ]),
              TableWithColumns: v.intersect([
                TableWithColumnsResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The table with columns for the resource. A principal with permissions to this resource can select metadata from the columns of a table in the Data Catalog and the underlying data in Amazon S3.',
                  ),
                ),
              ]),
              DataLocation: v.intersect([
                DataLocationResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The location of an Amazon S3 path where permissions are granted or revoked. ',
                  ),
                ),
              ]),
              DataCellsFilter: v.intersect([
                DataCellsFilterResourceSchema,
                v.pipe(v.any(), v.description('A data cell filter.')),
              ]),
              LFTag: v.intersect([
                LFTagKeyResourceSchema,
                v.pipe(v.any(), v.description('The LF-tag key and values attached to a resource.')),
              ]),
              LFTagPolicy: v.intersect([
                LFTagPolicyResourceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "A list of LF-tag conditions that define a resource's LF-tag policy.",
                  ),
                ),
              ]),
            }),
          ),
          v.description('A structure for the resource.'),
        ),
        Permissions: v.pipe(
          v.array(PermissionSchema),
          v.description(
            'The permissions revoked to the principal on the resource. For information about permissions, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/security-data-access.html">Security and Access Control to Metadata and Data</a>.',
          ),
        ),
        PermissionsWithGrantOption: v.optional(
          v.pipe(
            v.array(PermissionSchema),
            v.description(
              'Indicates a list of permissions for which to revoke the grant option allowing the principal to pass permissions to other principals.',
            ),
          ),
        ),
      }),
    )
    .output(RevokePermissionsResponseSchema),
  postSearchDatabasesByLFTags: oc
    .route({
      method: 'POST',
      path: '/SearchDatabasesByLFTags',
      description:
        'This operation allows a search on <code>DATABASE</code> resources by <code>TagCondition</code>. This operation is used by admins who want to grant user permissions on certain <code>TagConditions</code>. Before making a grant, the admin can use <code>SearchDatabasesByTags</code> to find all resources where the given <code>TagConditions</code> are valid to verify whether the returned resources can be shared.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
        ),
        Expression: v.pipe(
          v.array(LFTagSchema),
          v.description(
            'A list of conditions (<code>LFTag</code> structures) to search for in database resources.',
          ),
        ),
      }),
    )
    .output(SearchDatabasesByLFTagsResponseSchema),
  postSearchTablesByLFTags: oc
    .route({
      method: 'POST',
      path: '/SearchTablesByLFTags',
      description:
        'This operation allows a search on <code>TABLE</code> resources by <code>LFTag</code>s. This will be used by admins who want to grant user permissions on certain LF-tags. Before making a grant, the admin can use <code>SearchTablesByLFTags</code> to find all resources where the given <code>LFTag</code>s are valid to verify whether the returned resources can be shared.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
        ),
        Expression: v.pipe(
          v.array(LFTagSchema),
          v.description(
            'A list of conditions (<code>LFTag</code> structures) to search for in table resources.',
          ),
        ),
      }),
    )
    .output(SearchTablesByLFTagsResponseSchema),
  postStartQueryPlanning: oc
    .route({
      method: 'POST',
      path: '/StartQueryPlanning',
      description:
        '<p>Submits a request to process a query statement.</p> <p>This operation generates work units that can be retrieved with the <code>GetWorkUnits</code> operation as soon as the query state is WORKUNITS_AVAILABLE or FINISHED.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        QueryPlanningContext: v.pipe(
          v.partial(
            v.object({
              CatalogId: v.intersect([
                CatalogIdStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The ID of the Data Catalog where the partition in question resides. If none is provided, the Amazon Web Services account ID is used by default.',
                  ),
                ),
              ]),
              DatabaseName: v.intersect([
                QueryPlanningContextDatabaseNameStringSchema,
                v.pipe(v.any(), v.description('The database containing the table.')),
              ]),
              QueryAsOfTime: v.intersect([
                TimestampSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
                  ),
                ),
              ]),
              QueryParameters: v.intersect([
                QueryParameterMapSchema,
                v.pipe(v.any(), v.description('A map consisting of key-value pairs.')),
              ]),
              TransactionId: v.intersect([
                TransactionIdStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The transaction ID at which to read the table contents. If this transaction is not committed, the read will be treated as part of that transaction and will see its writes. If this transaction has aborted, an error will be returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('A structure containing information about the query plan.'),
        ),
        QueryString: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('A PartiQL query statement used as an input to the planner service.'),
        ),
      }),
    )
    .output(StartQueryPlanningResponseSchema),
  postStartTransaction: oc
    .route({
      method: 'POST',
      path: '/StartTransaction',
      description:
        'Starts a new transaction and returns its transaction ID. Transaction IDs are opaque objects that you can use to identify a transaction.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          TransactionType: v.pipe(
            v.picklist(['READ_AND_WRITE', 'READ_ONLY']),
            v.description(
              'Indicates whether this transaction should be read only or read and write. Writes made using a read-only transaction ID will be rejected. Read-only transactions do not need to be committed. ',
            ),
          ),
        }),
      ),
    )
    .output(StartTransactionResponseSchema),
  postUpdateDataCellsFilter: oc
    .route({
      method: 'POST',
      path: '/UpdateDataCellsFilter',
      description: 'Updates a data cell filter.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TableData: v.pipe(
          v.partial(
            v.object({
              TableCatalogId: v.intersect([
                CatalogIdStringSchema,
                v.pipe(v.any(), v.description('The ID of the catalog to which the table belongs.')),
              ]),
              DatabaseName: v.intersect([
                NameStringSchema,
                v.pipe(v.any(), v.description('A database in the Glue Data Catalog.')),
              ]),
              TableName: v.intersect([
                NameStringSchema,
                v.pipe(v.any(), v.description('A table in the database.')),
              ]),
              Name: v.intersect([
                NameStringSchema,
                v.pipe(
                  v.any(),
                  v.description('The name given by the user to the data filter cell.'),
                ),
              ]),
              RowFilter: v.intersect([
                RowFilterSchema,
                v.pipe(v.any(), v.description('A PartiQL predicate.')),
              ]),
              ColumnNames: v.intersect([
                ColumnNamesSchema,
                v.pipe(v.any(), v.description('A list of column names.')),
              ]),
              ColumnWildcard: v.intersect([
                ColumnWildcardSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A wildcard with exclusions.</p> <p>You must specify either a <code>ColumnNames</code> list or the <code>ColumnWildCard</code>. </p>',
                  ),
                ),
              ]),
              VersionId: v.intersect([
                VersionStringSchema,
                v.pipe(v.any(), v.description('The ID of the data cells filter version.')),
              ]),
            }),
          ),
          v.description('A structure that describes certain columns on certain rows.'),
        ),
      }),
    )
    .output(UpdateDataCellsFilterResponseSchema),
  postUpdateLFTag: oc
    .route({
      method: 'POST',
      path: '/UpdateLFTag',
      description:
        'Updates the list of possible values for the specified LF-tag key. If the LF-tag does not exist, the operation throws an EntityNotFoundException. The values in the delete key values will be deleted from list of possible values. If any value in the delete key values is attached to a resource, then API errors out with a 400 Exception - "Update not allowed". Untag the attribute before deleting the LF-tag key\'s value. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
        ),
        TagKey: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('The key-name for the LF-tag for which to add or delete values.'),
        ),
        TagValuesToDelete: v.optional(
          v.pipe(
            v.pipe(v.array(LFTagValueSchema), v.minLength(1), v.maxLength(50)),
            v.description('A list of LF-tag values to delete from the LF-tag.'),
          ),
        ),
        TagValuesToAdd: v.optional(
          v.pipe(
            v.pipe(v.array(LFTagValueSchema), v.minLength(1), v.maxLength(50)),
            v.description('A list of LF-tag values to add from the LF-tag.'),
          ),
        ),
      }),
    )
    .output(UpdateLFTagResponseSchema),
  postUpdateResource: oc
    .route({
      method: 'POST',
      path: '/UpdateResource',
      description:
        'Updates the data access role used for vending access to the given (registered) resource in Lake Formation. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        RoleArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:aws:iam::[0-9]*:role\/.*/)),
          v.description('The new role to use for the given resource registered in Lake Formation.'),
        ),
        ResourceArn: v.pipe(v.string(), v.description('The resource ARN.')),
        WithFederation: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether or not the resource is a federated resource.'),
          ),
        ),
      }),
    )
    .output(UpdateResourceResponseSchema),
  postUpdateTableObjects: oc
    .route({
      method: 'POST',
      path: '/UpdateTableObjects',
      description:
        'Updates the manifest of Amazon S3 objects that make up the specified governed table.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The catalog containing the governed table to update. Defaults to the caller’s account ID.',
            ),
          ),
        ),
        DatabaseName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The database containing the governed table to update.'),
        ),
        TableName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The governed table to update.'),
        ),
        TransactionId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[\p{L}\p{N}\p{P}]*/u),
              v.minCodePoints(1),
              v.maxCodePoints(255),
            ),
            v.description('The transaction at which to do the write.'),
          ),
        ),
        WriteOperations: v.pipe(
          v.pipe(v.array(WriteOperationSchema), v.minLength(1), v.maxLength(100)),
          v.description(
            'A list of <code>WriteOperation</code> objects that define an object to add to or delete from the manifest for a governed table.',
          ),
        ),
      }),
    )
    .output(UpdateTableObjectsResponseSchema),
  postUpdateTableStorageOptimizer: oc
    .route({
      method: 'POST',
      path: '/UpdateTableStorageOptimizer',
      description: 'Updates the configuration of the storage optimizers for a table.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The Catalog ID of the table.'),
          ),
        ),
        DatabaseName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Name of the database where the table is present.'),
        ),
        TableName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Name of the table for which to enable the storage optimizer.'),
        ),
        StorageOptimizerConfig: v.pipe(
          v.record(v.string(), StorageOptimizerConfigSchema),
          v.description('Name of the table for which to enable the storage optimizer.'),
        ),
      }),
    )
    .output(UpdateTableStorageOptimizerResponseSchema),
}
