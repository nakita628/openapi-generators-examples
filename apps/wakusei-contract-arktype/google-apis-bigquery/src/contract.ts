import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ArgumentSchema,
  BigLakeConfigurationSchema,
  CloneDefinitionSchema,
  ClusteringSchema,
  ConnectionPropertySchema,
  DataFormatOptionsSchema,
  DatasetAccessEntrySchema,
  DatasetListSchema,
  DatasetReferenceSchema,
  DatasetSchema,
  EncryptionConfigurationSchema,
  ExternalDataConfigurationSchema,
  ExternalDatasetReferenceSchema,
  GetPolicyOptionsSchema,
  GetQueryResultsResponseSchema,
  GetServiceAccountResponseSchema,
  HparamSearchSpacesSchema,
  HparamTuningTrialSchema,
  JobCancelResponseSchema,
  JobListSchema,
  JobSchema,
  JsonObjectSchema,
  LinkedDatasetSourceSchema,
  ListModelsResponseSchema,
  ListRoutinesResponseSchema,
  ListRowAccessPoliciesResponseSchema,
  MaterializedViewDefinitionSchema,
  MaterializedViewStatusSchema,
  ModelDefinitionSchema,
  ModelReferenceSchema,
  ModelSchema,
  PolicySchema,
  ProjectListSchema,
  QueryParameterSchema,
  QueryResponseSchema,
  RangePartitioningSchema,
  RemoteFunctionOptionsSchema,
  RemoteModelInfoSchema,
  RoutineReferenceSchema,
  RoutineSchema,
  SnapshotDefinitionSchema,
  SparkOptionsSchema,
  StandardSqlDataTypeSchema,
  StandardSqlFieldSchema,
  StandardSqlTableTypeSchema,
  StreamingbufferSchema,
  TableConstraintsSchema,
  TableDataInsertAllResponseSchema,
  TableDataListSchema,
  TableListSchema,
  TableReferenceSchema,
  TableReplicationInfoSchema,
  TableSchema,
  TableSchemaSchema,
  TestIamPermissionsResponseSchema,
  TimePartitioningSchema,
  TrainingRunSchema,
  TransformColumnSchema,
  ViewDefinitionSchema,
} from './components'

export const contract = {
  getProjects: oc
    .route({
      method: 'GET',
      path: '/projects',
      tags: ['projects'],
      description:
        'RPC to list projects to which the user has been granted any project role. Users of this method are encouraged to consider the [Resource Manager](https://cloud.google.com/resource-manager/docs/) API, which provides the underlying data for this method and has more capabilities.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(ProjectListSchema),
  getProjectsProjectIdDatasets: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/datasets',
      tags: ['datasets'],
      description:
        'Lists all datasets in the specified project to which the user has been granted the READER dataset role.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter?': type('string'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(DatasetListSchema),
  postProjectsProjectIdDatasets: oc
    .route({
      method: 'POST',
      path: '/projects/{projectId}/datasets',
      tags: ['datasets'],
      description: 'Creates a new empty dataset.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'access?': type(
          type({
            'dataset?': DatasetAccessEntrySchema.describe(
              '[Pick one] A grant authorizing all resources of a particular type in a particular dataset access to this dataset. Only views are supported for now. The role field is not required when this field is set. If that dataset is deleted and re-created, its access needs to be granted again via an update operation.',
            ),
            'domain?': type('string').describe(
              '[Pick one] A domain to grant access to. Any users signed in with the domain specified will be granted the specified access. Example: "example.com". Maps to IAM policy member "domain:DOMAIN".',
            ),
            'groupByEmail?': type('string').describe(
              '[Pick one] An email address of a Google Group to grant access to. Maps to IAM policy member "group:GROUP".',
            ),
            'iamMember?': type('string').describe(
              "[Pick one] Some other type of member that appears in the IAM Policy but isn't a user, group, domain, or special group.",
            ),
            'role?': type('string').describe(
              'An IAM role ID that should be granted to the user, group, or domain specified in this access entry. The following legacy mappings will be applied: OWNER <=> roles/bigquery.dataOwner WRITER <=> roles/bigquery.dataEditor READER <=> roles/bigquery.dataViewer This field will accept any of the above formats, but will return only the legacy format. For example, if you set this field to "roles/bigquery.dataOwner", it will be returned back as "OWNER".',
            ),
            'routine?': RoutineReferenceSchema.describe(
              '[Pick one] A routine from a different dataset to grant access to. Queries executed against that routine will have read access to views/tables/routines in this dataset. Only UDF is supported for now. The role field is not required when this field is set. If that routine is updated by any user, access to the routine needs to be granted again via an update operation.',
            ),
            'specialGroup?': type('string').describe(
              '[Pick one] A special group to grant access to. Possible values include: projectOwners: Owners of the enclosing project. projectReaders: Readers of the enclosing project. projectWriters: Writers of the enclosing project. allAuthenticatedUsers: All authenticated BigQuery users. Maps to similarly-named IAM members.',
            ),
            'userByEmail?': type('string').describe(
              '[Pick one] An email address of a user to grant access to. For example: fred@example.com. Maps to IAM policy member "user:EMAIL" or "serviceAccount:EMAIL".',
            ),
            'view?': TableReferenceSchema.describe(
              '[Pick one] A view from a different dataset to grant access to. Queries executed against that view will have read access to views/tables/routines in this dataset. The role field is not required when this field is set. If that view is updated by any user, access to the view needs to be granted again via an update operation.',
            ),
          }).describe('An object that defines dataset access for an entity.'),
        )
          .array()
          .describe(
            'Optional. An array of objects that define dataset access for one or more entities. You can set this property when inserting or updating a dataset in order to control who is allowed to access the data. If unspecified at dataset creation time, BigQuery adds default dataset access for the following entities: access.specialGroup: projectReaders; access.role: READER; access.specialGroup: projectWriters; access.role: WRITER; access.specialGroup: projectOwners; access.role: OWNER; access.userByEmail: [dataset creator email]; access.role: OWNER;',
          ),
        'creationTime?': type('string').describe(
          'Output only. The time when this dataset was created, in milliseconds since the epoch.',
        ),
        'datasetReference?': DatasetReferenceSchema,
        'defaultCollation?': type('string').describe(
          "Optional. Defines the default collation specification of future tables created in the dataset. If a table is created in this dataset without table-level default collation, then the table inherits the dataset default collation, which is applied to the string fields that do not have explicit collation specified. A change to this field affects only tables created afterwards, and does not alter the existing tables. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
        ),
        'defaultEncryptionConfiguration?': EncryptionConfigurationSchema,
        'defaultPartitionExpirationMs?': type('string').describe(
          'This default partition expiration, expressed in milliseconds. When new time-partitioned tables are created in a dataset where this property is set, the table will inherit this value, propagated as the `TimePartitioning.expirationMs` property on the new table. If you set `TimePartitioning.expirationMs` explicitly when creating a table, the `defaultPartitionExpirationMs` of the containing dataset is ignored. When creating a partitioned table, if `defaultPartitionExpirationMs` is set, the `defaultTableExpirationMs` value is ignored and the table will not be inherit a table expiration deadline.',
        ),
        'defaultRoundingMode?': type(
          "'ROUNDING_MODE_UNSPECIFIED' | 'ROUND_HALF_AWAY_FROM_ZERO' | 'ROUND_HALF_EVEN'",
        ).describe(
          "Optional. Defines the default rounding mode specification of new tables created within this dataset. During table creation, if this field is specified, the table within this dataset will inherit the default rounding mode of the dataset. Setting the default rounding mode on a table overrides this option. Existing tables in the dataset are unaffected. If columns are defined during that table creation, they will immediately inherit the table's default rounding mode, unless otherwise specified.",
        ),
        'defaultTableExpirationMs?': type('string').describe(
          "Optional. The default lifetime of all tables in the dataset, in milliseconds. The minimum lifetime value is 3600000 milliseconds (one hour). To clear an existing default expiration with a PATCH request, set to 0. Once this property is set, all newly-created tables in the dataset will have an expirationTime property set to the creation time plus the value in this property, and changing the value will only affect new tables, not existing ones. When the expirationTime for a given table is reached, that table will be deleted automatically. If a table's expirationTime is modified or removed before the table expires, or if you provide an explicit expirationTime when creating a table, that value takes precedence over the default expiration time indicated by this property.",
        ),
        'description?': type('string').describe(
          'Optional. A user-friendly description of the dataset.',
        ),
        'etag?': type('string').describe('Output only. A hash of the resource.'),
        'externalDatasetReference?': ExternalDatasetReferenceSchema,
        'friendlyName?': type('string').describe('Optional. A descriptive name for the dataset.'),
        'id?': type('string').describe(
          'Output only. The fully-qualified unique name of the dataset in the format projectId:datasetId. The dataset name without the project name is given in the datasetId field. When creating a new dataset, leave this field blank, and instead specify the datasetId field.',
        ),
        'isCaseInsensitive?': type('boolean').describe(
          'Optional. TRUE if the dataset and its table names are case-insensitive, otherwise FALSE. By default, this is FALSE, which means the dataset and its table names are case-sensitive. This field does not affect routine references.',
        ),
        'kind?': type('string').describe('Output only. The resource type.'),
        'labels?': type({ '[string]': 'string' }).describe(
          'The labels associated with this dataset. You can use these to organize and group your datasets. You can set this property when inserting or updating a dataset. See Creating and Updating Dataset Labels for more information.',
        ),
        'lastModifiedTime?': type('string').describe(
          'Output only. The date when this dataset was last modified, in milliseconds since the epoch.',
        ),
        'linkedDatasetSource?': LinkedDatasetSourceSchema,
        'location?': type('string').describe(
          'The geographic location where the dataset should reside. See https://cloud.google.com/bigquery/docs/locations for supported locations.',
        ),
        'maxTimeTravelHours?': type('string').describe(
          'Optional. Defines the time travel window in hours. The value can be from 48 to 168 hours (2 to 7 days). The default value is 168 hours if this is not set.',
        ),
        'satisfiesPzi?': type('boolean').describe('Output only. Reserved for future use.'),
        'satisfiesPzs?': type('boolean').describe('Output only. Reserved for future use.'),
        'selfLink?': type('string').describe(
          'Output only. A URL that can be used to access the resource again. You can use this URL in Get or Update requests to the resource.',
        ),
        'storageBillingModel?': type(
          "'STORAGE_BILLING_MODEL_UNSPECIFIED' | 'LOGICAL' | 'PHYSICAL'",
        ).describe('Optional. Updates storage_billing_model for the dataset.'),
        'tags?': type(
          type({
            'tagKey?': type('string').describe(
              'Required. The namespaced friendly name of the tag key, e.g. "12345/environment" where 12345 is org id.',
            ),
            'tagValue?': type('string').describe(
              'Required. The friendly short name of the tag value, e.g. "production".',
            ),
          }).describe(
            'A global tag managed by Resource Manager. https://cloud.google.com/iam/docs/tags-access-control#definitions',
          ),
        )
          .array()
          .describe('Output only. Tags for the Dataset.'),
        'type?': type('string').describe(
          'Output only. Same as `type` in `ListFormatDataset`. The type of the dataset, one of: * DEFAULT - only accessible by owner and authorized accounts, * PUBLIC - accessible by everyone, * LINKED - linked dataset, * EXTERNAL - dataset with definition in external metadata catalog. -- *BIGLAKE_METASTORE - dataset that references a database created in BigLakeMetastore service. --',
        ),
      }),
    )
    .output(DatasetSchema),
  getProjectsProjectIdDatasetsDatasetId: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/datasets/{datasetId}',
      tags: ['datasets'],
      description: 'Returns the dataset specified by datasetID.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        datasetId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'datasetView?': type("'DATASET_VIEW_UNSPECIFIED' | 'METADATA' | 'ACL' | 'FULL'"),
      }),
    )
    .output(DatasetSchema),
  putProjectsProjectIdDatasetsDatasetId: oc
    .route({
      method: 'PUT',
      path: '/projects/{projectId}/datasets/{datasetId}',
      tags: ['datasets'],
      description:
        'Updates information in an existing dataset. The update method replaces the entire dataset resource, whereas the patch method only replaces fields that are provided in the submitted dataset resource.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        datasetId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'access?': type(
          type({
            'dataset?': DatasetAccessEntrySchema.describe(
              '[Pick one] A grant authorizing all resources of a particular type in a particular dataset access to this dataset. Only views are supported for now. The role field is not required when this field is set. If that dataset is deleted and re-created, its access needs to be granted again via an update operation.',
            ),
            'domain?': type('string').describe(
              '[Pick one] A domain to grant access to. Any users signed in with the domain specified will be granted the specified access. Example: "example.com". Maps to IAM policy member "domain:DOMAIN".',
            ),
            'groupByEmail?': type('string').describe(
              '[Pick one] An email address of a Google Group to grant access to. Maps to IAM policy member "group:GROUP".',
            ),
            'iamMember?': type('string').describe(
              "[Pick one] Some other type of member that appears in the IAM Policy but isn't a user, group, domain, or special group.",
            ),
            'role?': type('string').describe(
              'An IAM role ID that should be granted to the user, group, or domain specified in this access entry. The following legacy mappings will be applied: OWNER <=> roles/bigquery.dataOwner WRITER <=> roles/bigquery.dataEditor READER <=> roles/bigquery.dataViewer This field will accept any of the above formats, but will return only the legacy format. For example, if you set this field to "roles/bigquery.dataOwner", it will be returned back as "OWNER".',
            ),
            'routine?': RoutineReferenceSchema.describe(
              '[Pick one] A routine from a different dataset to grant access to. Queries executed against that routine will have read access to views/tables/routines in this dataset. Only UDF is supported for now. The role field is not required when this field is set. If that routine is updated by any user, access to the routine needs to be granted again via an update operation.',
            ),
            'specialGroup?': type('string').describe(
              '[Pick one] A special group to grant access to. Possible values include: projectOwners: Owners of the enclosing project. projectReaders: Readers of the enclosing project. projectWriters: Writers of the enclosing project. allAuthenticatedUsers: All authenticated BigQuery users. Maps to similarly-named IAM members.',
            ),
            'userByEmail?': type('string').describe(
              '[Pick one] An email address of a user to grant access to. For example: fred@example.com. Maps to IAM policy member "user:EMAIL" or "serviceAccount:EMAIL".',
            ),
            'view?': TableReferenceSchema.describe(
              '[Pick one] A view from a different dataset to grant access to. Queries executed against that view will have read access to views/tables/routines in this dataset. The role field is not required when this field is set. If that view is updated by any user, access to the view needs to be granted again via an update operation.',
            ),
          }).describe('An object that defines dataset access for an entity.'),
        )
          .array()
          .describe(
            'Optional. An array of objects that define dataset access for one or more entities. You can set this property when inserting or updating a dataset in order to control who is allowed to access the data. If unspecified at dataset creation time, BigQuery adds default dataset access for the following entities: access.specialGroup: projectReaders; access.role: READER; access.specialGroup: projectWriters; access.role: WRITER; access.specialGroup: projectOwners; access.role: OWNER; access.userByEmail: [dataset creator email]; access.role: OWNER;',
          ),
        'creationTime?': type('string').describe(
          'Output only. The time when this dataset was created, in milliseconds since the epoch.',
        ),
        'datasetReference?': DatasetReferenceSchema,
        'defaultCollation?': type('string').describe(
          "Optional. Defines the default collation specification of future tables created in the dataset. If a table is created in this dataset without table-level default collation, then the table inherits the dataset default collation, which is applied to the string fields that do not have explicit collation specified. A change to this field affects only tables created afterwards, and does not alter the existing tables. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
        ),
        'defaultEncryptionConfiguration?': EncryptionConfigurationSchema,
        'defaultPartitionExpirationMs?': type('string').describe(
          'This default partition expiration, expressed in milliseconds. When new time-partitioned tables are created in a dataset where this property is set, the table will inherit this value, propagated as the `TimePartitioning.expirationMs` property on the new table. If you set `TimePartitioning.expirationMs` explicitly when creating a table, the `defaultPartitionExpirationMs` of the containing dataset is ignored. When creating a partitioned table, if `defaultPartitionExpirationMs` is set, the `defaultTableExpirationMs` value is ignored and the table will not be inherit a table expiration deadline.',
        ),
        'defaultRoundingMode?': type(
          "'ROUNDING_MODE_UNSPECIFIED' | 'ROUND_HALF_AWAY_FROM_ZERO' | 'ROUND_HALF_EVEN'",
        ).describe(
          "Optional. Defines the default rounding mode specification of new tables created within this dataset. During table creation, if this field is specified, the table within this dataset will inherit the default rounding mode of the dataset. Setting the default rounding mode on a table overrides this option. Existing tables in the dataset are unaffected. If columns are defined during that table creation, they will immediately inherit the table's default rounding mode, unless otherwise specified.",
        ),
        'defaultTableExpirationMs?': type('string').describe(
          "Optional. The default lifetime of all tables in the dataset, in milliseconds. The minimum lifetime value is 3600000 milliseconds (one hour). To clear an existing default expiration with a PATCH request, set to 0. Once this property is set, all newly-created tables in the dataset will have an expirationTime property set to the creation time plus the value in this property, and changing the value will only affect new tables, not existing ones. When the expirationTime for a given table is reached, that table will be deleted automatically. If a table's expirationTime is modified or removed before the table expires, or if you provide an explicit expirationTime when creating a table, that value takes precedence over the default expiration time indicated by this property.",
        ),
        'description?': type('string').describe(
          'Optional. A user-friendly description of the dataset.',
        ),
        'etag?': type('string').describe('Output only. A hash of the resource.'),
        'externalDatasetReference?': ExternalDatasetReferenceSchema,
        'friendlyName?': type('string').describe('Optional. A descriptive name for the dataset.'),
        'id?': type('string').describe(
          'Output only. The fully-qualified unique name of the dataset in the format projectId:datasetId. The dataset name without the project name is given in the datasetId field. When creating a new dataset, leave this field blank, and instead specify the datasetId field.',
        ),
        'isCaseInsensitive?': type('boolean').describe(
          'Optional. TRUE if the dataset and its table names are case-insensitive, otherwise FALSE. By default, this is FALSE, which means the dataset and its table names are case-sensitive. This field does not affect routine references.',
        ),
        'kind?': type('string').describe('Output only. The resource type.'),
        'labels?': type({ '[string]': 'string' }).describe(
          'The labels associated with this dataset. You can use these to organize and group your datasets. You can set this property when inserting or updating a dataset. See Creating and Updating Dataset Labels for more information.',
        ),
        'lastModifiedTime?': type('string').describe(
          'Output only. The date when this dataset was last modified, in milliseconds since the epoch.',
        ),
        'linkedDatasetSource?': LinkedDatasetSourceSchema,
        'location?': type('string').describe(
          'The geographic location where the dataset should reside. See https://cloud.google.com/bigquery/docs/locations for supported locations.',
        ),
        'maxTimeTravelHours?': type('string').describe(
          'Optional. Defines the time travel window in hours. The value can be from 48 to 168 hours (2 to 7 days). The default value is 168 hours if this is not set.',
        ),
        'satisfiesPzi?': type('boolean').describe('Output only. Reserved for future use.'),
        'satisfiesPzs?': type('boolean').describe('Output only. Reserved for future use.'),
        'selfLink?': type('string').describe(
          'Output only. A URL that can be used to access the resource again. You can use this URL in Get or Update requests to the resource.',
        ),
        'storageBillingModel?': type(
          "'STORAGE_BILLING_MODEL_UNSPECIFIED' | 'LOGICAL' | 'PHYSICAL'",
        ).describe('Optional. Updates storage_billing_model for the dataset.'),
        'tags?': type(
          type({
            'tagKey?': type('string').describe(
              'Required. The namespaced friendly name of the tag key, e.g. "12345/environment" where 12345 is org id.',
            ),
            'tagValue?': type('string').describe(
              'Required. The friendly short name of the tag value, e.g. "production".',
            ),
          }).describe(
            'A global tag managed by Resource Manager. https://cloud.google.com/iam/docs/tags-access-control#definitions',
          ),
        )
          .array()
          .describe('Output only. Tags for the Dataset.'),
        'type?': type('string').describe(
          'Output only. Same as `type` in `ListFormatDataset`. The type of the dataset, one of: * DEFAULT - only accessible by owner and authorized accounts, * PUBLIC - accessible by everyone, * LINKED - linked dataset, * EXTERNAL - dataset with definition in external metadata catalog. -- *BIGLAKE_METASTORE - dataset that references a database created in BigLakeMetastore service. --',
        ),
      }),
    )
    .output(DatasetSchema),
  deleteProjectsProjectIdDatasetsDatasetId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{projectId}/datasets/{datasetId}',
      tags: ['datasets'],
      description:
        'Deletes the dataset specified by the datasetId value. Before you can delete a dataset, you must delete all its tables, either manually or by specifying deleteContents. Immediately after deletion, you can create another dataset with the same name.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        datasetId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'deleteContents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  patchProjectsProjectIdDatasetsDatasetId: oc
    .route({
      method: 'PATCH',
      path: '/projects/{projectId}/datasets/{datasetId}',
      tags: ['datasets'],
      description:
        'Updates information in an existing dataset. The update method replaces the entire dataset resource, whereas the patch method only replaces fields that are provided in the submitted dataset resource. This method supports RFC5789 patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        datasetId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'access?': type(
          type({
            'dataset?': DatasetAccessEntrySchema.describe(
              '[Pick one] A grant authorizing all resources of a particular type in a particular dataset access to this dataset. Only views are supported for now. The role field is not required when this field is set. If that dataset is deleted and re-created, its access needs to be granted again via an update operation.',
            ),
            'domain?': type('string').describe(
              '[Pick one] A domain to grant access to. Any users signed in with the domain specified will be granted the specified access. Example: "example.com". Maps to IAM policy member "domain:DOMAIN".',
            ),
            'groupByEmail?': type('string').describe(
              '[Pick one] An email address of a Google Group to grant access to. Maps to IAM policy member "group:GROUP".',
            ),
            'iamMember?': type('string').describe(
              "[Pick one] Some other type of member that appears in the IAM Policy but isn't a user, group, domain, or special group.",
            ),
            'role?': type('string').describe(
              'An IAM role ID that should be granted to the user, group, or domain specified in this access entry. The following legacy mappings will be applied: OWNER <=> roles/bigquery.dataOwner WRITER <=> roles/bigquery.dataEditor READER <=> roles/bigquery.dataViewer This field will accept any of the above formats, but will return only the legacy format. For example, if you set this field to "roles/bigquery.dataOwner", it will be returned back as "OWNER".',
            ),
            'routine?': RoutineReferenceSchema.describe(
              '[Pick one] A routine from a different dataset to grant access to. Queries executed against that routine will have read access to views/tables/routines in this dataset. Only UDF is supported for now. The role field is not required when this field is set. If that routine is updated by any user, access to the routine needs to be granted again via an update operation.',
            ),
            'specialGroup?': type('string').describe(
              '[Pick one] A special group to grant access to. Possible values include: projectOwners: Owners of the enclosing project. projectReaders: Readers of the enclosing project. projectWriters: Writers of the enclosing project. allAuthenticatedUsers: All authenticated BigQuery users. Maps to similarly-named IAM members.',
            ),
            'userByEmail?': type('string').describe(
              '[Pick one] An email address of a user to grant access to. For example: fred@example.com. Maps to IAM policy member "user:EMAIL" or "serviceAccount:EMAIL".',
            ),
            'view?': TableReferenceSchema.describe(
              '[Pick one] A view from a different dataset to grant access to. Queries executed against that view will have read access to views/tables/routines in this dataset. The role field is not required when this field is set. If that view is updated by any user, access to the view needs to be granted again via an update operation.',
            ),
          }).describe('An object that defines dataset access for an entity.'),
        )
          .array()
          .describe(
            'Optional. An array of objects that define dataset access for one or more entities. You can set this property when inserting or updating a dataset in order to control who is allowed to access the data. If unspecified at dataset creation time, BigQuery adds default dataset access for the following entities: access.specialGroup: projectReaders; access.role: READER; access.specialGroup: projectWriters; access.role: WRITER; access.specialGroup: projectOwners; access.role: OWNER; access.userByEmail: [dataset creator email]; access.role: OWNER;',
          ),
        'creationTime?': type('string').describe(
          'Output only. The time when this dataset was created, in milliseconds since the epoch.',
        ),
        'datasetReference?': DatasetReferenceSchema,
        'defaultCollation?': type('string').describe(
          "Optional. Defines the default collation specification of future tables created in the dataset. If a table is created in this dataset without table-level default collation, then the table inherits the dataset default collation, which is applied to the string fields that do not have explicit collation specified. A change to this field affects only tables created afterwards, and does not alter the existing tables. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
        ),
        'defaultEncryptionConfiguration?': EncryptionConfigurationSchema,
        'defaultPartitionExpirationMs?': type('string').describe(
          'This default partition expiration, expressed in milliseconds. When new time-partitioned tables are created in a dataset where this property is set, the table will inherit this value, propagated as the `TimePartitioning.expirationMs` property on the new table. If you set `TimePartitioning.expirationMs` explicitly when creating a table, the `defaultPartitionExpirationMs` of the containing dataset is ignored. When creating a partitioned table, if `defaultPartitionExpirationMs` is set, the `defaultTableExpirationMs` value is ignored and the table will not be inherit a table expiration deadline.',
        ),
        'defaultRoundingMode?': type(
          "'ROUNDING_MODE_UNSPECIFIED' | 'ROUND_HALF_AWAY_FROM_ZERO' | 'ROUND_HALF_EVEN'",
        ).describe(
          "Optional. Defines the default rounding mode specification of new tables created within this dataset. During table creation, if this field is specified, the table within this dataset will inherit the default rounding mode of the dataset. Setting the default rounding mode on a table overrides this option. Existing tables in the dataset are unaffected. If columns are defined during that table creation, they will immediately inherit the table's default rounding mode, unless otherwise specified.",
        ),
        'defaultTableExpirationMs?': type('string').describe(
          "Optional. The default lifetime of all tables in the dataset, in milliseconds. The minimum lifetime value is 3600000 milliseconds (one hour). To clear an existing default expiration with a PATCH request, set to 0. Once this property is set, all newly-created tables in the dataset will have an expirationTime property set to the creation time plus the value in this property, and changing the value will only affect new tables, not existing ones. When the expirationTime for a given table is reached, that table will be deleted automatically. If a table's expirationTime is modified or removed before the table expires, or if you provide an explicit expirationTime when creating a table, that value takes precedence over the default expiration time indicated by this property.",
        ),
        'description?': type('string').describe(
          'Optional. A user-friendly description of the dataset.',
        ),
        'etag?': type('string').describe('Output only. A hash of the resource.'),
        'externalDatasetReference?': ExternalDatasetReferenceSchema,
        'friendlyName?': type('string').describe('Optional. A descriptive name for the dataset.'),
        'id?': type('string').describe(
          'Output only. The fully-qualified unique name of the dataset in the format projectId:datasetId. The dataset name without the project name is given in the datasetId field. When creating a new dataset, leave this field blank, and instead specify the datasetId field.',
        ),
        'isCaseInsensitive?': type('boolean').describe(
          'Optional. TRUE if the dataset and its table names are case-insensitive, otherwise FALSE. By default, this is FALSE, which means the dataset and its table names are case-sensitive. This field does not affect routine references.',
        ),
        'kind?': type('string').describe('Output only. The resource type.'),
        'labels?': type({ '[string]': 'string' }).describe(
          'The labels associated with this dataset. You can use these to organize and group your datasets. You can set this property when inserting or updating a dataset. See Creating and Updating Dataset Labels for more information.',
        ),
        'lastModifiedTime?': type('string').describe(
          'Output only. The date when this dataset was last modified, in milliseconds since the epoch.',
        ),
        'linkedDatasetSource?': LinkedDatasetSourceSchema,
        'location?': type('string').describe(
          'The geographic location where the dataset should reside. See https://cloud.google.com/bigquery/docs/locations for supported locations.',
        ),
        'maxTimeTravelHours?': type('string').describe(
          'Optional. Defines the time travel window in hours. The value can be from 48 to 168 hours (2 to 7 days). The default value is 168 hours if this is not set.',
        ),
        'satisfiesPzi?': type('boolean').describe('Output only. Reserved for future use.'),
        'satisfiesPzs?': type('boolean').describe('Output only. Reserved for future use.'),
        'selfLink?': type('string').describe(
          'Output only. A URL that can be used to access the resource again. You can use this URL in Get or Update requests to the resource.',
        ),
        'storageBillingModel?': type(
          "'STORAGE_BILLING_MODEL_UNSPECIFIED' | 'LOGICAL' | 'PHYSICAL'",
        ).describe('Optional. Updates storage_billing_model for the dataset.'),
        'tags?': type(
          type({
            'tagKey?': type('string').describe(
              'Required. The namespaced friendly name of the tag key, e.g. "12345/environment" where 12345 is org id.',
            ),
            'tagValue?': type('string').describe(
              'Required. The friendly short name of the tag value, e.g. "production".',
            ),
          }).describe(
            'A global tag managed by Resource Manager. https://cloud.google.com/iam/docs/tags-access-control#definitions',
          ),
        )
          .array()
          .describe('Output only. Tags for the Dataset.'),
        'type?': type('string').describe(
          'Output only. Same as `type` in `ListFormatDataset`. The type of the dataset, one of: * DEFAULT - only accessible by owner and authorized accounts, * PUBLIC - accessible by everyone, * LINKED - linked dataset, * EXTERNAL - dataset with definition in external metadata catalog. -- *BIGLAKE_METASTORE - dataset that references a database created in BigLakeMetastore service. --',
        ),
      }),
    )
    .output(DatasetSchema),
  getProjectsProjectIdDatasetsDatasetIdModels: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/datasets/{datasetId}/models',
      tags: ['models'],
      description:
        'Lists all models in the specified dataset. Requires the READER dataset role. After retrieving the list of models, you can get information about a particular model by calling the models.get method.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        datasetId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(ListModelsResponseSchema),
  getProjectsProjectIdDatasetsDatasetIdModelsModelId: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/datasets/{datasetId}/models/{modelId}',
      tags: ['models'],
      description: 'Gets the specified model resource by model ID.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        datasetId: type('string'),
        modelId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(ModelSchema),
  deleteProjectsProjectIdDatasetsDatasetIdModelsModelId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{projectId}/datasets/{datasetId}/models/{modelId}',
      tags: ['models'],
      description: 'Deletes the model specified by modelId from the dataset.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        datasetId: type('string'),
        modelId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    ),
  patchProjectsProjectIdDatasetsDatasetIdModelsModelId: oc
    .route({
      method: 'PATCH',
      path: '/projects/{projectId}/datasets/{datasetId}/models/{modelId}',
      tags: ['models'],
      description: 'Patch specific fields in the specified model.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        datasetId: type('string'),
        modelId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'bestTrialId?': type('string').describe('The best trial_id across all training runs.'),
        'creationTime?': type('string').describe(
          'Output only. The time when this model was created, in millisecs since the epoch.',
        ),
        'defaultTrialId?': type('string').describe(
          'Output only. The default trial_id to use in TVFs when the trial_id is not passed in. For single-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, this is the best trial ID. For multi-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, this is the smallest trial ID among all Pareto optimal trials.',
        ),
        'description?': type('string').describe(
          'Optional. A user-friendly description of this model.',
        ),
        'encryptionConfiguration?': EncryptionConfigurationSchema,
        'etag?': type('string').describe('Output only. A hash of this resource.'),
        'expirationTime?': type('string').describe(
          'Optional. The time when this model expires, in milliseconds since the epoch. If not present, the model will persist indefinitely. Expired models will be deleted and their storage reclaimed. The defaultTableExpirationMs property of the encapsulating dataset can be used to set a default expirationTime on newly created models.',
        ),
        'featureColumns?': type(StandardSqlFieldSchema)
          .array()
          .describe(
            'Output only. Input feature columns for the model inference. If the model is trained with TRANSFORM clause, these are the input of the TRANSFORM clause.',
          ),
        'friendlyName?': type('string').describe('Optional. A descriptive name for this model.'),
        'hparamSearchSpaces?': HparamSearchSpacesSchema,
        'hparamTrials?': type(HparamTuningTrialSchema)
          .array()
          .describe(
            'Output only. Trials of a [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) model sorted by trial_id.',
          ),
        'labelColumns?': type(StandardSqlFieldSchema)
          .array()
          .describe(
            'Output only. Label columns that were used to train this model. The output of the model will have a "predicted_" prefix to these columns.',
          ),
        'labels?': type({ '[string]': 'string' }).describe(
          'The labels associated with this model. You can use these to organize and group your models. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
        ),
        'lastModifiedTime?': type('string').describe(
          'Output only. The time when this model was last modified, in millisecs since the epoch.',
        ),
        'location?': type('string').describe(
          'Output only. The geographic location where the model resides. This value is inherited from the dataset.',
        ),
        'modelReference?': ModelReferenceSchema,
        'modelType?': type
          .enumerated(
            'MODEL_TYPE_UNSPECIFIED',
            'LINEAR_REGRESSION',
            'LOGISTIC_REGRESSION',
            'KMEANS',
            'MATRIX_FACTORIZATION',
            'DNN_CLASSIFIER',
            'TENSORFLOW',
            'DNN_REGRESSOR',
            'XGBOOST',
            'BOOSTED_TREE_REGRESSOR',
            'BOOSTED_TREE_CLASSIFIER',
            'ARIMA',
            'AUTOML_REGRESSOR',
            'AUTOML_CLASSIFIER',
            'PCA',
            'DNN_LINEAR_COMBINED_CLASSIFIER',
            'DNN_LINEAR_COMBINED_REGRESSOR',
            'AUTOENCODER',
            'ARIMA_PLUS',
            'ARIMA_PLUS_XREG',
            'RANDOM_FOREST_REGRESSOR',
            'RANDOM_FOREST_CLASSIFIER',
            'TENSORFLOW_LITE',
            'ONNX',
          )
          .describe('Output only. Type of the model resource.'),
        'optimalTrialIds?': type('string[]').describe(
          'Output only. For single-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, it only contains the best trial. For multi-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, it contains all Pareto optimal trials sorted by trial_id.',
        ),
        'remoteModelInfo?': RemoteModelInfoSchema,
        'trainingRuns?': type(TrainingRunSchema)
          .array()
          .describe('Information for all training runs in increasing order of start_time.'),
        'transformColumns?': type(TransformColumnSchema)
          .array()
          .describe(
            'Output only. This field will be populated if a TRANSFORM clause was used to train a model. TRANSFORM clause (if used) takes feature_columns as input and outputs transform_columns. transform_columns then are used to train the model.',
          ),
      }),
    )
    .output(ModelSchema),
  getProjectsProjectIdDatasetsDatasetIdRoutines: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/datasets/{datasetId}/routines',
      tags: ['routines'],
      description: 'Lists all routines in the specified dataset. Requires the READER dataset role.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        datasetId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'filter?': type('string'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
        'readMask?': type('string'),
      }),
    )
    .output(ListRoutinesResponseSchema),
  postProjectsProjectIdDatasetsDatasetIdRoutines: oc
    .route({
      method: 'POST',
      path: '/projects/{projectId}/datasets/{datasetId}/routines',
      tags: ['routines'],
      description: 'Creates a new routine in the dataset.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        datasetId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'arguments?': type(ArgumentSchema).array().describe('Optional.'),
        'creationTime?': type('string').describe(
          'Output only. The time when this routine was created, in milliseconds since the epoch.',
        ),
        'dataGovernanceType?': type("'DATA_GOVERNANCE_TYPE_UNSPECIFIED' | 'DATA_MASKING'").describe(
          'Optional. If set to `DATA_MASKING`, the function is validated and made available as a masking function. For more information, see [Create custom masking routines](https://cloud.google.com/bigquery/docs/user-defined-functions#custom-mask).',
        ),
        'definitionBody?': type('string').describe(
          'Required. The body of the routine. For functions, this is the expression in the AS clause. If language=SQL, it is the substring inside (but excluding) the parentheses. For example, for the function created with the following statement: `CREATE FUNCTION JoinLines(x string, y string) as (concat(x, "\\n", y))` The definition_body is `concat(x, "\\n", y)` (\\n is not replaced with linebreak). If language=JAVASCRIPT, it is the evaluated string in the AS clause. For example, for the function created with the following statement: `CREATE FUNCTION f() RETURNS STRING LANGUAGE js AS \'return "\\n";\\n\'` The definition_body is `return "\\n";\\n` Note that both \\n are replaced with linebreaks.',
        ),
        'description?': type('string').describe(
          'Optional. The description of the routine, if defined.',
        ),
        'determinismLevel?': type(
          "'DETERMINISM_LEVEL_UNSPECIFIED' | 'DETERMINISTIC' | 'NOT_DETERMINISTIC'",
        ).describe('Optional. The determinism level of the JavaScript UDF, if defined.'),
        'etag?': type('string').describe('Output only. A hash of this resource.'),
        'importedLibraries?': type('string[]').describe(
          'Optional. If language = "JAVASCRIPT", this field stores the path of the imported JAVASCRIPT libraries.',
        ),
        'language?': type(
          "'LANGUAGE_UNSPECIFIED' | 'SQL' | 'JAVASCRIPT' | 'PYTHON' | 'JAVA' | 'SCALA'",
        ).describe(
          'Optional. Defaults to "SQL" if remote_function_options field is absent, not set otherwise.',
        ),
        'lastModifiedTime?': type('string').describe(
          'Output only. The time when this routine was last modified, in milliseconds since the epoch.',
        ),
        'remoteFunctionOptions?': RemoteFunctionOptionsSchema,
        'returnTableType?': StandardSqlTableTypeSchema,
        'returnType?': StandardSqlDataTypeSchema,
        'routineReference?': RoutineReferenceSchema,
        'routineType?': type(
          "'ROUTINE_TYPE_UNSPECIFIED' | 'SCALAR_FUNCTION' | 'PROCEDURE' | 'TABLE_VALUED_FUNCTION' | 'AGGREGATE_FUNCTION'",
        ).describe('Required. The type of routine.'),
        'securityMode?': type("'SECURITY_MODE_UNSPECIFIED' | 'DEFINER' | 'INVOKER'").describe(
          "Optional. The security mode of the routine, if defined. If not defined, the security mode is automatically determined from the routine's configuration.",
        ),
        'sparkOptions?': SparkOptionsSchema,
        'strictMode?': type('boolean').describe(
          "Optional. Use this option to catch many common errors. Error checking is not exhaustive, and successfully creating a procedure doesn't guarantee that the procedure will successfully execute at runtime. If `strictMode` is set to `TRUE`, the procedure body is further checked for errors such as non-existent tables or columns. The `CREATE PROCEDURE` statement fails if the body fails any of these checks. If `strictMode` is set to `FALSE`, the procedure body is checked only for syntax. For procedures that invoke themselves recursively, specify `strictMode=FALSE` to avoid non-existent procedure errors during validation. Default value is `TRUE`.",
        ),
      }),
    )
    .output(RoutineSchema),
  getProjectsProjectIdDatasetsDatasetIdRoutinesRoutineId: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/datasets/{datasetId}/routines/{routineId}',
      tags: ['routines'],
      description: 'Gets the specified routine resource by routine ID.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        datasetId: type('string'),
        routineId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'readMask?': type('string'),
      }),
    )
    .output(RoutineSchema),
  putProjectsProjectIdDatasetsDatasetIdRoutinesRoutineId: oc
    .route({
      method: 'PUT',
      path: '/projects/{projectId}/datasets/{datasetId}/routines/{routineId}',
      tags: ['routines'],
      description:
        'Updates information in an existing routine. The update method replaces the entire Routine resource.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        datasetId: type('string'),
        routineId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'arguments?': type(ArgumentSchema).array().describe('Optional.'),
        'creationTime?': type('string').describe(
          'Output only. The time when this routine was created, in milliseconds since the epoch.',
        ),
        'dataGovernanceType?': type("'DATA_GOVERNANCE_TYPE_UNSPECIFIED' | 'DATA_MASKING'").describe(
          'Optional. If set to `DATA_MASKING`, the function is validated and made available as a masking function. For more information, see [Create custom masking routines](https://cloud.google.com/bigquery/docs/user-defined-functions#custom-mask).',
        ),
        'definitionBody?': type('string').describe(
          'Required. The body of the routine. For functions, this is the expression in the AS clause. If language=SQL, it is the substring inside (but excluding) the parentheses. For example, for the function created with the following statement: `CREATE FUNCTION JoinLines(x string, y string) as (concat(x, "\\n", y))` The definition_body is `concat(x, "\\n", y)` (\\n is not replaced with linebreak). If language=JAVASCRIPT, it is the evaluated string in the AS clause. For example, for the function created with the following statement: `CREATE FUNCTION f() RETURNS STRING LANGUAGE js AS \'return "\\n";\\n\'` The definition_body is `return "\\n";\\n` Note that both \\n are replaced with linebreaks.',
        ),
        'description?': type('string').describe(
          'Optional. The description of the routine, if defined.',
        ),
        'determinismLevel?': type(
          "'DETERMINISM_LEVEL_UNSPECIFIED' | 'DETERMINISTIC' | 'NOT_DETERMINISTIC'",
        ).describe('Optional. The determinism level of the JavaScript UDF, if defined.'),
        'etag?': type('string').describe('Output only. A hash of this resource.'),
        'importedLibraries?': type('string[]').describe(
          'Optional. If language = "JAVASCRIPT", this field stores the path of the imported JAVASCRIPT libraries.',
        ),
        'language?': type(
          "'LANGUAGE_UNSPECIFIED' | 'SQL' | 'JAVASCRIPT' | 'PYTHON' | 'JAVA' | 'SCALA'",
        ).describe(
          'Optional. Defaults to "SQL" if remote_function_options field is absent, not set otherwise.',
        ),
        'lastModifiedTime?': type('string').describe(
          'Output only. The time when this routine was last modified, in milliseconds since the epoch.',
        ),
        'remoteFunctionOptions?': RemoteFunctionOptionsSchema,
        'returnTableType?': StandardSqlTableTypeSchema,
        'returnType?': StandardSqlDataTypeSchema,
        'routineReference?': RoutineReferenceSchema,
        'routineType?': type(
          "'ROUTINE_TYPE_UNSPECIFIED' | 'SCALAR_FUNCTION' | 'PROCEDURE' | 'TABLE_VALUED_FUNCTION' | 'AGGREGATE_FUNCTION'",
        ).describe('Required. The type of routine.'),
        'securityMode?': type("'SECURITY_MODE_UNSPECIFIED' | 'DEFINER' | 'INVOKER'").describe(
          "Optional. The security mode of the routine, if defined. If not defined, the security mode is automatically determined from the routine's configuration.",
        ),
        'sparkOptions?': SparkOptionsSchema,
        'strictMode?': type('boolean').describe(
          "Optional. Use this option to catch many common errors. Error checking is not exhaustive, and successfully creating a procedure doesn't guarantee that the procedure will successfully execute at runtime. If `strictMode` is set to `TRUE`, the procedure body is further checked for errors such as non-existent tables or columns. The `CREATE PROCEDURE` statement fails if the body fails any of these checks. If `strictMode` is set to `FALSE`, the procedure body is checked only for syntax. For procedures that invoke themselves recursively, specify `strictMode=FALSE` to avoid non-existent procedure errors during validation. Default value is `TRUE`.",
        ),
      }),
    )
    .output(RoutineSchema),
  deleteProjectsProjectIdDatasetsDatasetIdRoutinesRoutineId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{projectId}/datasets/{datasetId}/routines/{routineId}',
      tags: ['routines'],
      description: 'Deletes the routine specified by routineId from the dataset.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        datasetId: type('string'),
        routineId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    ),
  getProjectsProjectIdDatasetsDatasetIdTables: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/datasets/{datasetId}/tables',
      tags: ['tables'],
      description: 'Lists all tables in the specified dataset. Requires the READER dataset role.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        datasetId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(TableListSchema),
  postProjectsProjectIdDatasetsDatasetIdTables: oc
    .route({
      method: 'POST',
      path: '/projects/{projectId}/datasets/{datasetId}/tables',
      tags: ['tables'],
      description: 'Creates a new, empty table in the dataset.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        datasetId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'biglakeConfiguration?': BigLakeConfigurationSchema,
        'cloneDefinition?': CloneDefinitionSchema,
        'clustering?': ClusteringSchema,
        'creationTime?': type('string').describe(
          'Output only. The time when this table was created, in milliseconds since the epoch.',
        ),
        'defaultCollation?': type('string').describe(
          "Optional. Defines the default collation specification of new STRING fields in the table. During table creation or update, if a STRING field is added to this table without explicit collation specified, then the table inherits the table default collation. A change to this field affects only fields added afterwards, and does not alter the existing fields. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
        ),
        'defaultRoundingMode?': type(
          "'ROUNDING_MODE_UNSPECIFIED' | 'ROUND_HALF_AWAY_FROM_ZERO' | 'ROUND_HALF_EVEN'",
        ).describe(
          "Optional. Defines the default rounding mode specification of new decimal fields (NUMERIC OR BIGNUMERIC) in the table. During table creation or update, if a decimal field is added to this table without an explicit rounding mode specified, then the field inherits the table default rounding mode. Changing this field doesn't affect existing fields.",
        ),
        'description?': type('string').describe(
          'Optional. A user-friendly description of this table.',
        ),
        'encryptionConfiguration?': EncryptionConfigurationSchema,
        'etag?': type('string').describe('Output only. A hash of this resource.'),
        'expirationTime?': type('string').describe(
          'Optional. The time when this table expires, in milliseconds since the epoch. If not present, the table will persist indefinitely. Expired tables will be deleted and their storage reclaimed. The defaultTableExpirationMs property of the encapsulating dataset can be used to set a default expirationTime on newly created tables.',
        ),
        'externalDataConfiguration?': ExternalDataConfigurationSchema,
        'friendlyName?': type('string').describe('Optional. A descriptive name for this table.'),
        'id?': type('string').describe('Output only. An opaque ID uniquely identifying the table.'),
        'kind?': type('string').describe('The type of resource ID.'),
        'labels?': type({ '[string]': 'string' }).describe(
          'The labels associated with this table. You can use these to organize and group your tables. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
        ),
        'lastModifiedTime?': type('string').describe(
          'Output only. The time when this table was last modified, in milliseconds since the epoch.',
        ),
        'location?': type('string').describe(
          'Output only. The geographic location where the table resides. This value is inherited from the dataset.',
        ),
        'materializedView?': MaterializedViewDefinitionSchema,
        'materializedViewStatus?': MaterializedViewStatusSchema,
        'maxStaleness?': type('string').describe(
          'Optional. The maximum staleness of data that could be returned when the table (or stale MV) is queried. Staleness encoded as a string encoding of sql IntervalValue type.',
        ),
        'model?': ModelDefinitionSchema,
        'numActiveLogicalBytes?': type('string').describe(
          'Output only. Number of logical bytes that are less than 90 days old.',
        ),
        'numActivePhysicalBytes?': type('string').describe(
          'Output only. Number of physical bytes less than 90 days old. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
        ),
        'numBytes?': type('string').describe(
          'Output only. The size of this table in logical bytes, excluding any data in the streaming buffer.',
        ),
        'numLongTermBytes?': type('string').describe(
          'Output only. The number of logical bytes in the table that are considered "long-term storage".',
        ),
        'numLongTermLogicalBytes?': type('string').describe(
          'Output only. Number of logical bytes that are more than 90 days old.',
        ),
        'numLongTermPhysicalBytes?': type('string').describe(
          'Output only. Number of physical bytes more than 90 days old. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
        ),
        'numPartitions?': type('string').describe(
          'Output only. The number of partitions present in the table or materialized view. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
        ),
        'numPhysicalBytes?': type('string').describe(
          'Output only. The physical size of this table in bytes. This includes storage used for time travel.',
        ),
        'numRows?': type('string').describe(
          'Output only. The number of rows of data in this table, excluding any data in the streaming buffer.',
        ),
        'numTimeTravelPhysicalBytes?': type('string').describe(
          'Output only. Number of physical bytes used by time travel storage (deleted or changed data). This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
        ),
        'numTotalLogicalBytes?': type('string').describe(
          'Output only. Total number of logical bytes in the table or materialized view.',
        ),
        'numTotalPhysicalBytes?': type('string').describe(
          'Output only. The physical size of this table in bytes. This also includes storage used for time travel. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
        ),
        'rangePartitioning?': RangePartitioningSchema,
        'replicas?': type(TableReferenceSchema)
          .array()
          .describe(
            'Optional. Output only. Table references of all replicas currently active on the table.',
          ),
        'requirePartitionFilter?': type('boolean').describe(
          'Optional. If set to true, queries over this table require a partition filter that can be used for partition elimination to be specified.',
        ),
        'resourceTags?': type({ '[string]': 'string' }).describe(
          '[Optional] The tags associated with this table. Tag keys are globally unique. See additional information on [tags](https://cloud.google.com/iam/docs/tags-access-control#definitions). An object containing a list of "key": value pairs. The key is the namespaced friendly name of the tag key, e.g. "12345/environment" where 12345 is parent id. The value is the friendly short name of the tag value, e.g. "production".',
        ),
        'schema?': TableSchemaSchema,
        'selfLink?': type('string').describe(
          'Output only. A URL that can be used to access this resource again.',
        ),
        'snapshotDefinition?': SnapshotDefinitionSchema,
        'streamingBuffer?': StreamingbufferSchema,
        'tableConstraints?': TableConstraintsSchema,
        'tableReference?': TableReferenceSchema,
        'tableReplicationInfo?': TableReplicationInfoSchema,
        'timePartitioning?': TimePartitioningSchema,
        'type?': type('string').describe(
          'Output only. Describes the table type. The following values are supported: * `TABLE`: A normal BigQuery table. * `VIEW`: A virtual table defined by a SQL query. * `EXTERNAL`: A table that references data stored in an external storage system, such as Google Cloud Storage. * `MATERIALIZED_VIEW`: A precomputed view defined by a SQL query. * `SNAPSHOT`: An immutable BigQuery table that preserves the contents of a base table at a particular time. See additional information on [table snapshots](/bigquery/docs/table-snapshots-intro). The default value is `TABLE`.',
        ),
        'view?': ViewDefinitionSchema,
      }),
    )
    .output(TableSchema),
  getProjectsProjectIdDatasetsDatasetIdTablesTableId: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/datasets/{datasetId}/tables/{tableId}',
      tags: ['tables'],
      description:
        'Gets the specified table resource by table ID. This method does not return the data in the table, it only returns the table resource, which describes the structure of this table.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        datasetId: type('string'),
        tableId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'selectedFields?': type('string'),
        'view?': type("'TABLE_METADATA_VIEW_UNSPECIFIED' | 'BASIC' | 'STORAGE_STATS' | 'FULL'"),
      }),
    )
    .output(TableSchema),
  putProjectsProjectIdDatasetsDatasetIdTablesTableId: oc
    .route({
      method: 'PUT',
      path: '/projects/{projectId}/datasets/{datasetId}/tables/{tableId}',
      tags: ['tables'],
      description:
        'Updates information in an existing table. The update method replaces the entire Table resource, whereas the patch method only replaces fields that are provided in the submitted Table resource.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        datasetId: type('string'),
        tableId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'autodetect_schema?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'biglakeConfiguration?': BigLakeConfigurationSchema,
        'cloneDefinition?': CloneDefinitionSchema,
        'clustering?': ClusteringSchema,
        'creationTime?': type('string').describe(
          'Output only. The time when this table was created, in milliseconds since the epoch.',
        ),
        'defaultCollation?': type('string').describe(
          "Optional. Defines the default collation specification of new STRING fields in the table. During table creation or update, if a STRING field is added to this table without explicit collation specified, then the table inherits the table default collation. A change to this field affects only fields added afterwards, and does not alter the existing fields. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
        ),
        'defaultRoundingMode?': type(
          "'ROUNDING_MODE_UNSPECIFIED' | 'ROUND_HALF_AWAY_FROM_ZERO' | 'ROUND_HALF_EVEN'",
        ).describe(
          "Optional. Defines the default rounding mode specification of new decimal fields (NUMERIC OR BIGNUMERIC) in the table. During table creation or update, if a decimal field is added to this table without an explicit rounding mode specified, then the field inherits the table default rounding mode. Changing this field doesn't affect existing fields.",
        ),
        'description?': type('string').describe(
          'Optional. A user-friendly description of this table.',
        ),
        'encryptionConfiguration?': EncryptionConfigurationSchema,
        'etag?': type('string').describe('Output only. A hash of this resource.'),
        'expirationTime?': type('string').describe(
          'Optional. The time when this table expires, in milliseconds since the epoch. If not present, the table will persist indefinitely. Expired tables will be deleted and their storage reclaimed. The defaultTableExpirationMs property of the encapsulating dataset can be used to set a default expirationTime on newly created tables.',
        ),
        'externalDataConfiguration?': ExternalDataConfigurationSchema,
        'friendlyName?': type('string').describe('Optional. A descriptive name for this table.'),
        'id?': type('string').describe('Output only. An opaque ID uniquely identifying the table.'),
        'kind?': type('string').describe('The type of resource ID.'),
        'labels?': type({ '[string]': 'string' }).describe(
          'The labels associated with this table. You can use these to organize and group your tables. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
        ),
        'lastModifiedTime?': type('string').describe(
          'Output only. The time when this table was last modified, in milliseconds since the epoch.',
        ),
        'location?': type('string').describe(
          'Output only. The geographic location where the table resides. This value is inherited from the dataset.',
        ),
        'materializedView?': MaterializedViewDefinitionSchema,
        'materializedViewStatus?': MaterializedViewStatusSchema,
        'maxStaleness?': type('string').describe(
          'Optional. The maximum staleness of data that could be returned when the table (or stale MV) is queried. Staleness encoded as a string encoding of sql IntervalValue type.',
        ),
        'model?': ModelDefinitionSchema,
        'numActiveLogicalBytes?': type('string').describe(
          'Output only. Number of logical bytes that are less than 90 days old.',
        ),
        'numActivePhysicalBytes?': type('string').describe(
          'Output only. Number of physical bytes less than 90 days old. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
        ),
        'numBytes?': type('string').describe(
          'Output only. The size of this table in logical bytes, excluding any data in the streaming buffer.',
        ),
        'numLongTermBytes?': type('string').describe(
          'Output only. The number of logical bytes in the table that are considered "long-term storage".',
        ),
        'numLongTermLogicalBytes?': type('string').describe(
          'Output only. Number of logical bytes that are more than 90 days old.',
        ),
        'numLongTermPhysicalBytes?': type('string').describe(
          'Output only. Number of physical bytes more than 90 days old. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
        ),
        'numPartitions?': type('string').describe(
          'Output only. The number of partitions present in the table or materialized view. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
        ),
        'numPhysicalBytes?': type('string').describe(
          'Output only. The physical size of this table in bytes. This includes storage used for time travel.',
        ),
        'numRows?': type('string').describe(
          'Output only. The number of rows of data in this table, excluding any data in the streaming buffer.',
        ),
        'numTimeTravelPhysicalBytes?': type('string').describe(
          'Output only. Number of physical bytes used by time travel storage (deleted or changed data). This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
        ),
        'numTotalLogicalBytes?': type('string').describe(
          'Output only. Total number of logical bytes in the table or materialized view.',
        ),
        'numTotalPhysicalBytes?': type('string').describe(
          'Output only. The physical size of this table in bytes. This also includes storage used for time travel. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
        ),
        'rangePartitioning?': RangePartitioningSchema,
        'replicas?': type(TableReferenceSchema)
          .array()
          .describe(
            'Optional. Output only. Table references of all replicas currently active on the table.',
          ),
        'requirePartitionFilter?': type('boolean').describe(
          'Optional. If set to true, queries over this table require a partition filter that can be used for partition elimination to be specified.',
        ),
        'resourceTags?': type({ '[string]': 'string' }).describe(
          '[Optional] The tags associated with this table. Tag keys are globally unique. See additional information on [tags](https://cloud.google.com/iam/docs/tags-access-control#definitions). An object containing a list of "key": value pairs. The key is the namespaced friendly name of the tag key, e.g. "12345/environment" where 12345 is parent id. The value is the friendly short name of the tag value, e.g. "production".',
        ),
        'schema?': TableSchemaSchema,
        'selfLink?': type('string').describe(
          'Output only. A URL that can be used to access this resource again.',
        ),
        'snapshotDefinition?': SnapshotDefinitionSchema,
        'streamingBuffer?': StreamingbufferSchema,
        'tableConstraints?': TableConstraintsSchema,
        'tableReference?': TableReferenceSchema,
        'tableReplicationInfo?': TableReplicationInfoSchema,
        'timePartitioning?': TimePartitioningSchema,
        'type?': type('string').describe(
          'Output only. Describes the table type. The following values are supported: * `TABLE`: A normal BigQuery table. * `VIEW`: A virtual table defined by a SQL query. * `EXTERNAL`: A table that references data stored in an external storage system, such as Google Cloud Storage. * `MATERIALIZED_VIEW`: A precomputed view defined by a SQL query. * `SNAPSHOT`: An immutable BigQuery table that preserves the contents of a base table at a particular time. See additional information on [table snapshots](/bigquery/docs/table-snapshots-intro). The default value is `TABLE`.',
        ),
        'view?': ViewDefinitionSchema,
      }),
    )
    .output(TableSchema),
  deleteProjectsProjectIdDatasetsDatasetIdTablesTableId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{projectId}/datasets/{datasetId}/tables/{tableId}',
      tags: ['tables'],
      description:
        'Deletes the table specified by tableId from the dataset. If the table contains data, all the data will be deleted.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        datasetId: type('string'),
        tableId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    ),
  patchProjectsProjectIdDatasetsDatasetIdTablesTableId: oc
    .route({
      method: 'PATCH',
      path: '/projects/{projectId}/datasets/{datasetId}/tables/{tableId}',
      tags: ['tables'],
      description:
        'Updates information in an existing table. The update method replaces the entire table resource, whereas the patch method only replaces fields that are provided in the submitted table resource. This method supports RFC5789 patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        datasetId: type('string'),
        tableId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'autodetect_schema?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'biglakeConfiguration?': BigLakeConfigurationSchema,
        'cloneDefinition?': CloneDefinitionSchema,
        'clustering?': ClusteringSchema,
        'creationTime?': type('string').describe(
          'Output only. The time when this table was created, in milliseconds since the epoch.',
        ),
        'defaultCollation?': type('string').describe(
          "Optional. Defines the default collation specification of new STRING fields in the table. During table creation or update, if a STRING field is added to this table without explicit collation specified, then the table inherits the table default collation. A change to this field affects only fields added afterwards, and does not alter the existing fields. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
        ),
        'defaultRoundingMode?': type(
          "'ROUNDING_MODE_UNSPECIFIED' | 'ROUND_HALF_AWAY_FROM_ZERO' | 'ROUND_HALF_EVEN'",
        ).describe(
          "Optional. Defines the default rounding mode specification of new decimal fields (NUMERIC OR BIGNUMERIC) in the table. During table creation or update, if a decimal field is added to this table without an explicit rounding mode specified, then the field inherits the table default rounding mode. Changing this field doesn't affect existing fields.",
        ),
        'description?': type('string').describe(
          'Optional. A user-friendly description of this table.',
        ),
        'encryptionConfiguration?': EncryptionConfigurationSchema,
        'etag?': type('string').describe('Output only. A hash of this resource.'),
        'expirationTime?': type('string').describe(
          'Optional. The time when this table expires, in milliseconds since the epoch. If not present, the table will persist indefinitely. Expired tables will be deleted and their storage reclaimed. The defaultTableExpirationMs property of the encapsulating dataset can be used to set a default expirationTime on newly created tables.',
        ),
        'externalDataConfiguration?': ExternalDataConfigurationSchema,
        'friendlyName?': type('string').describe('Optional. A descriptive name for this table.'),
        'id?': type('string').describe('Output only. An opaque ID uniquely identifying the table.'),
        'kind?': type('string').describe('The type of resource ID.'),
        'labels?': type({ '[string]': 'string' }).describe(
          'The labels associated with this table. You can use these to organize and group your tables. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
        ),
        'lastModifiedTime?': type('string').describe(
          'Output only. The time when this table was last modified, in milliseconds since the epoch.',
        ),
        'location?': type('string').describe(
          'Output only. The geographic location where the table resides. This value is inherited from the dataset.',
        ),
        'materializedView?': MaterializedViewDefinitionSchema,
        'materializedViewStatus?': MaterializedViewStatusSchema,
        'maxStaleness?': type('string').describe(
          'Optional. The maximum staleness of data that could be returned when the table (or stale MV) is queried. Staleness encoded as a string encoding of sql IntervalValue type.',
        ),
        'model?': ModelDefinitionSchema,
        'numActiveLogicalBytes?': type('string').describe(
          'Output only. Number of logical bytes that are less than 90 days old.',
        ),
        'numActivePhysicalBytes?': type('string').describe(
          'Output only. Number of physical bytes less than 90 days old. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
        ),
        'numBytes?': type('string').describe(
          'Output only. The size of this table in logical bytes, excluding any data in the streaming buffer.',
        ),
        'numLongTermBytes?': type('string').describe(
          'Output only. The number of logical bytes in the table that are considered "long-term storage".',
        ),
        'numLongTermLogicalBytes?': type('string').describe(
          'Output only. Number of logical bytes that are more than 90 days old.',
        ),
        'numLongTermPhysicalBytes?': type('string').describe(
          'Output only. Number of physical bytes more than 90 days old. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
        ),
        'numPartitions?': type('string').describe(
          'Output only. The number of partitions present in the table or materialized view. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
        ),
        'numPhysicalBytes?': type('string').describe(
          'Output only. The physical size of this table in bytes. This includes storage used for time travel.',
        ),
        'numRows?': type('string').describe(
          'Output only. The number of rows of data in this table, excluding any data in the streaming buffer.',
        ),
        'numTimeTravelPhysicalBytes?': type('string').describe(
          'Output only. Number of physical bytes used by time travel storage (deleted or changed data). This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
        ),
        'numTotalLogicalBytes?': type('string').describe(
          'Output only. Total number of logical bytes in the table or materialized view.',
        ),
        'numTotalPhysicalBytes?': type('string').describe(
          'Output only. The physical size of this table in bytes. This also includes storage used for time travel. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
        ),
        'rangePartitioning?': RangePartitioningSchema,
        'replicas?': type(TableReferenceSchema)
          .array()
          .describe(
            'Optional. Output only. Table references of all replicas currently active on the table.',
          ),
        'requirePartitionFilter?': type('boolean').describe(
          'Optional. If set to true, queries over this table require a partition filter that can be used for partition elimination to be specified.',
        ),
        'resourceTags?': type({ '[string]': 'string' }).describe(
          '[Optional] The tags associated with this table. Tag keys are globally unique. See additional information on [tags](https://cloud.google.com/iam/docs/tags-access-control#definitions). An object containing a list of "key": value pairs. The key is the namespaced friendly name of the tag key, e.g. "12345/environment" where 12345 is parent id. The value is the friendly short name of the tag value, e.g. "production".',
        ),
        'schema?': TableSchemaSchema,
        'selfLink?': type('string').describe(
          'Output only. A URL that can be used to access this resource again.',
        ),
        'snapshotDefinition?': SnapshotDefinitionSchema,
        'streamingBuffer?': StreamingbufferSchema,
        'tableConstraints?': TableConstraintsSchema,
        'tableReference?': TableReferenceSchema,
        'tableReplicationInfo?': TableReplicationInfoSchema,
        'timePartitioning?': TimePartitioningSchema,
        'type?': type('string').describe(
          'Output only. Describes the table type. The following values are supported: * `TABLE`: A normal BigQuery table. * `VIEW`: A virtual table defined by a SQL query. * `EXTERNAL`: A table that references data stored in an external storage system, such as Google Cloud Storage. * `MATERIALIZED_VIEW`: A precomputed view defined by a SQL query. * `SNAPSHOT`: An immutable BigQuery table that preserves the contents of a base table at a particular time. See additional information on [table snapshots](/bigquery/docs/table-snapshots-intro). The default value is `TABLE`.',
        ),
        'view?': ViewDefinitionSchema,
      }),
    )
    .output(TableSchema),
  getProjectsProjectIdDatasetsDatasetIdTablesTableIdData: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/datasets/{datasetId}/tables/{tableId}/data',
      tags: ['tabledata'],
      description: 'List the content of a table in rows.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        datasetId: type('string'),
        tableId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'formatOptions.useInt64Timestamp?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
        'selectedFields?': type('string'),
        'startIndex?': type('string'),
      }),
    )
    .output(TableDataListSchema),
  postProjectsProjectIdDatasetsDatasetIdTablesTableIdInsertAll: oc
    .route({
      method: 'POST',
      path: '/projects/{projectId}/datasets/{datasetId}/tables/{tableId}/insertAll',
      tags: ['tabledata'],
      description:
        'Streams data into BigQuery one record at a time without needing to run a load job.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        datasetId: type('string'),
        tableId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'ignoreUnknownValues?': type('boolean').describe(
          'Optional. Accept rows that contain values that do not match the schema. The unknown values are ignored. Default is false, which treats unknown values as errors.',
        ),
        'kind?': type('string').describe(
          'Optional. The resource type of the response. The value is not checked at the backend. Historically, it has been set to "bigquery#tableDataInsertAllRequest" but you are not required to set it.',
        ),
        'rows?': type(
          type({
            'insertId?': type('string').describe(
              'Insertion ID for best-effort deduplication. This feature is not recommended, and users seeking stronger insertion semantics are encouraged to use other mechanisms such as the BigQuery Write API.',
            ),
            'json?': JsonObjectSchema.describe('Data for a single row.'),
          }).describe('Data for a single insertion row.'),
        ).array(),
        'skipInvalidRows?': type('boolean').describe(
          'Optional. Insert all valid rows of a request, even if invalid rows exist. The default value is false, which causes the entire request to fail if any invalid rows exist.',
        ),
        'templateSuffix?': type('string').describe(
          'Optional. If specified, treats the destination table as a base template, and inserts the rows into an instance table named "{destination}{templateSuffix}". BigQuery will manage creation of the instance table, using the schema of the base template table. See https://cloud.google.com/bigquery/streaming-data-into-bigquery#template-tables for considerations when working with templates tables.',
        ),
        'traceId?': type('string').describe(
          'Optional. Unique request trace id. Used for debugging purposes only. It is case-sensitive, limited to up to 36 ASCII characters. A UUID is recommended.',
        ),
      }),
    )
    .output(TableDataInsertAllResponseSchema),
  getProjectsProjectIdDatasetsDatasetIdTablesTableIdRowAccessPolicies: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/datasets/{datasetId}/tables/{tableId}/rowAccessPolicies',
      tags: ['rowAccessPolicies'],
      description: 'Lists all row access policies on the specified table.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        datasetId: type('string'),
        tableId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(ListRowAccessPoliciesResponseSchema),
  postProjectsProjectIdDatasetsDatasetIdUndelete: oc
    .route({
      method: 'POST',
      path: '/projects/{projectId}/datasets/{datasetId}:undelete',
      tags: ['datasets'],
      description:
        'Undeletes a dataset which is within time travel window based on datasetId. If a time is specified, the dataset version deleted at that time is undeleted, else the last live version is undeleted.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        datasetId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'deletionTime?': type('string').describe(
          'Optional. The exact time when the dataset was deleted. If not specified, it will undelete the most recently deleted version.',
        ),
      }),
    )
    .output(DatasetSchema),
  getProjectsProjectIdJobs: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/jobs',
      tags: ['jobs'],
      description:
        'Lists all jobs that you started in the specified project. Job information is available for a six month period after creation. The job list is sorted in reverse chronological order, by job creation time. Requires the Can View project role, or the Is Owner project role if you set the allUsers property.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'allUsers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxCreationTime?': type('string'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'minCreationTime?': type('string'),
        'pageToken?': type('string'),
        'parentJobId?': type('string'),
        'projection?': type("'full' | 'minimal'"),
        'stateFilter?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'done' | 'pending' | 'running'").array(),
        ),
      }),
    )
    .output(JobListSchema),
  postProjectsProjectIdJobs: oc
    .route({
      method: 'POST',
      path: '/projects/{projectId}/jobs',
      tags: ['jobs'],
      description:
        "Starts a new asynchronous job. This API has two different kinds of endpoint URIs, as this method supports a variety of use cases. * The *Metadata* URI is used for most interactions, as it accepts the job configuration directly. * The *Upload* URI is ONLY for the case when you're sending both a load job configuration and a data stream together. In this case, the Upload URI accepts the job configuration and the data as two distinct multipart MIME parts.",
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(JobSchema),
  getProjectsProjectIdJobsJobId: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/jobs/{jobId}',
      tags: ['jobs'],
      description:
        "Returns information about a specific job. Job information is available for a six month period after creation. Requires that you're the person who ran the job, or have the Is Owner project role.",
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        jobId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'location?': type('string'),
      }),
    )
    .output(JobSchema),
  postProjectsProjectIdJobsJobIdCancel: oc
    .route({
      method: 'POST',
      path: '/projects/{projectId}/jobs/{jobId}/cancel',
      tags: ['jobs'],
      description:
        'Requests that a job be cancelled. This call will return immediately, and the client will need to poll for the job status to see if the cancel completed successfully. Cancelled jobs may still incur costs.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        jobId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'location?': type('string'),
      }),
    )
    .output(JobCancelResponseSchema),
  deleteProjectsProjectIdJobsJobIdDelete: oc
    .route({
      method: 'DELETE',
      path: '/projects/{projectId}/jobs/{jobId}/delete',
      tags: ['jobs'],
      description:
        "Requests the deletion of the metadata of a job. This call returns when the job's metadata is deleted.",
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        jobId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'location?': type('string'),
      }),
    ),
  postProjectsProjectIdQueries: oc
    .route({
      method: 'POST',
      path: '/projects/{projectId}/queries',
      tags: ['jobs'],
      description:
        'Runs a BigQuery SQL query synchronously and returns query results if the query completes within a specified timeout.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'connectionProperties?': type(ConnectionPropertySchema)
          .array()
          .describe('Optional. Connection properties which can modify the query behavior.'),
        'continuous?': type('boolean').describe(
          '[Optional] Specifies whether the query should be executed as a continuous query. The default value is false.',
        ),
        'createSession?': type('boolean').describe(
          "Optional. If true, creates a new session using a randomly generated session_id. If false, runs query with an existing session_id passed in ConnectionProperty, otherwise runs query in non-session mode. The session location will be set to QueryRequest.location if it is present, otherwise it's set to the default location based on existing routing logic.",
        ),
        'defaultDataset?': DatasetReferenceSchema,
        'dryRun?': type('boolean').describe(
          "Optional. If set to true, BigQuery doesn't run the job. Instead, if the query is valid, BigQuery returns statistics about the job such as how many bytes would be processed. If the query is invalid, an error returns. The default value is false.",
        ),
        'formatOptions?': DataFormatOptionsSchema,
        'jobCreationMode?': type(
          "'JOB_CREATION_MODE_UNSPECIFIED' | 'JOB_CREATION_REQUIRED' | 'JOB_CREATION_OPTIONAL'",
        ).describe(
          'Optional. If not set, jobs are always required. If set, the query request will follow the behavior described JobCreationMode. This feature is not yet available. Jobs will always be created.',
        ),
        'kind?': type('string').describe('The resource type of the request.'),
        'labels?': type({ '[string]': 'string' }).describe(
          'Optional. The labels associated with this query. Labels can be used to organize and group query jobs. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label keys must start with a letter and each label in the list must have a different key.',
        ),
        'location?': type('string').describe(
          'The geographic location where the job should run. See details at https://cloud.google.com/bigquery/docs/locations#specifying_your_location.',
        ),
        'maxResults?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
          'Optional. The maximum number of rows of data to return per page of results. Setting this flag to a small value such as 1000 and then paging through results might improve reliability when the query result set is large. In addition to this limit, responses are also limited to 10 MB. By default, there is no maximum row count, and only the byte limit applies.',
        ),
        'maximumBytesBilled?': type('string').describe(
          'Optional. Limits the bytes billed for this query. Queries with bytes billed above this limit will fail (without incurring a charge). If unspecified, the project default is used.',
        ),
        'parameterMode?': type('string').describe(
          'GoogleSQL only. Set to POSITIONAL to use positional (?) query parameters or to NAMED to use named (@myparam) query parameters in this query.',
        ),
        'preserveNulls?': type('boolean').describe('This property is deprecated.'),
        'query?': type('string').describe(
          'Required. A query string to execute, using Google Standard SQL or legacy SQL syntax. Example: "SELECT COUNT(f1) FROM myProjectId.myDatasetId.myTableId".',
        ),
        'queryParameters?': type(QueryParameterSchema)
          .array()
          .describe('Query parameters for GoogleSQL queries.'),
        'requestId?': type('string').describe(
          "Optional. A unique user provided identifier to ensure idempotent behavior for queries. Note that this is different from the job_id. It has the following properties: 1. It is case-sensitive, limited to up to 36 ASCII characters. A UUID is recommended. 2. Read only queries can ignore this token since they are nullipotent by definition. 3. For the purposes of idempotency ensured by the request_id, a request is considered duplicate of another only if they have the same request_id and are actually duplicates. When determining whether a request is a duplicate of another request, all parameters in the request that may affect the result are considered. For example, query, connection_properties, query_parameters, use_legacy_sql are parameters that affect the result and are considered when determining whether a request is a duplicate, but properties like timeout_ms don't affect the result and are thus not considered. Dry run query requests are never considered duplicate of another request. 4. When a duplicate mutating query request is detected, it returns: a. the results of the mutation if it completes successfully within the timeout. b. the running operation if it is still in progress at the end of the timeout. 5. Its lifetime is limited to 15 minutes. In other words, if two requests are sent with the same request_id, but more than 15 minutes apart, idempotency is not guaranteed.",
        ),
        'timeoutMs?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
          'Optional. Optional: Specifies the maximum amount of time, in milliseconds, that the client is willing to wait for the query to complete. By default, this limit is 10 seconds (10,000 milliseconds). If the query is complete, the jobComplete field in the response is true. If the query has not yet completed, jobComplete is false. You can request a longer timeout period in the timeoutMs field. However, the call is not guaranteed to wait for the specified timeout; it typically returns after around 200 seconds (200,000 milliseconds), even if the query is not complete. If jobComplete is false, you can continue to wait for the query to complete by calling the getQueryResults method until the jobComplete field in the getQueryResults response is true.',
        ),
        'useLegacySql?': type('boolean').describe(
          "Specifies whether to use BigQuery's legacy SQL dialect for this query. The default value is true. If set to false, the query will use BigQuery's GoogleSQL: https://cloud.google.com/bigquery/sql-reference/ When useLegacySql is set to false, the value of flattenResults is ignored; query will be run as if flattenResults is false.",
        ),
        'useQueryCache?': type('boolean').describe(
          'Optional. Whether to look for the result in the query cache. The query cache is a best-effort cache that will be flushed whenever tables in the query are modified. The default value is true.',
        ),
      }),
    )
    .output(QueryResponseSchema),
  getProjectsProjectIdQueriesJobId: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/queries/{jobId}',
      tags: ['jobs'],
      description: 'RPC to get the results of a query job.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        jobId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'formatOptions.useInt64Timestamp?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'location?': type('string'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
        'startIndex?': type('string'),
        'timeoutMs?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(GetQueryResultsResponseSchema),
  getProjectsProjectIdServiceAccount: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/serviceAccount',
      tags: ['projects'],
      description:
        'RPC to get the service account for a project used for interactions with Google Cloud KMS',
      successDescription: 'Successful response',
    })
    .input(
      type({
        projectId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(GetServiceAccountResponseSchema),
  postResourceGetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/{resource}:getIamPolicy',
      tags: ['tables'],
      description:
        'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        resource: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'options?': GetPolicyOptionsSchema,
      }),
    )
    .output(PolicySchema),
  postResourceSetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/{resource}:setIamPolicy',
      tags: ['tables'],
      description:
        'Sets the access control policy on the specified resource. Replaces any existing policy. Can return `NOT_FOUND`, `INVALID_ARGUMENT`, and `PERMISSION_DENIED` errors.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        resource: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'policy?': PolicySchema,
        'updateMask?': type('string').describe(
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
        ),
      }),
    )
    .output(PolicySchema),
  postResourceTestIamPermissions: oc
    .route({
      method: 'POST',
      path: '/{resource}:testIamPermissions',
      tags: ['tables'],
      description:
        'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a `NOT_FOUND` error. Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        resource: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'permissions?': type('string[]').describe(
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
        ),
      }),
    )
    .output(TestIamPermissionsResponseSchema),
}
