import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  TimePartitioningSchema,
  TrainingRunSchema,
  TransformColumnSchema,
  ViewDefinitionSchema,
} from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjects: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          maxResults: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
        }),
      ),
    )
    .output(ProjectListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdDatasets: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        all: v.optional(v.boolean()),
        filter: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(DatasetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdDatasets: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        access: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    dataset: v.pipe(
                      DatasetAccessEntrySchema,
                      v.description(
                        '[Pick one] A grant authorizing all resources of a particular type in a particular dataset access to this dataset. Only views are supported for now. The role field is not required when this field is set. If that dataset is deleted and re-created, its access needs to be granted again via an update operation.',
                      ),
                    ),
                    domain: v.pipe(
                      v.string(),
                      v.description(
                        '[Pick one] A domain to grant access to. Any users signed in with the domain specified will be granted the specified access. Example: "example.com". Maps to IAM policy member "domain:DOMAIN".',
                      ),
                    ),
                    groupByEmail: v.pipe(
                      v.string(),
                      v.description(
                        '[Pick one] An email address of a Google Group to grant access to. Maps to IAM policy member "group:GROUP".',
                      ),
                    ),
                    iamMember: v.pipe(
                      v.string(),
                      v.description(
                        "[Pick one] Some other type of member that appears in the IAM Policy but isn't a user, group, domain, or special group.",
                      ),
                    ),
                    role: v.pipe(
                      v.string(),
                      v.description(
                        'An IAM role ID that should be granted to the user, group, or domain specified in this access entry. The following legacy mappings will be applied: OWNER <=> roles/bigquery.dataOwner WRITER <=> roles/bigquery.dataEditor READER <=> roles/bigquery.dataViewer This field will accept any of the above formats, but will return only the legacy format. For example, if you set this field to "roles/bigquery.dataOwner", it will be returned back as "OWNER".',
                      ),
                    ),
                    routine: v.pipe(
                      RoutineReferenceSchema,
                      v.description(
                        '[Pick one] A routine from a different dataset to grant access to. Queries executed against that routine will have read access to views/tables/routines in this dataset. Only UDF is supported for now. The role field is not required when this field is set. If that routine is updated by any user, access to the routine needs to be granted again via an update operation.',
                      ),
                    ),
                    specialGroup: v.pipe(
                      v.string(),
                      v.description(
                        '[Pick one] A special group to grant access to. Possible values include: projectOwners: Owners of the enclosing project. projectReaders: Readers of the enclosing project. projectWriters: Writers of the enclosing project. allAuthenticatedUsers: All authenticated BigQuery users. Maps to similarly-named IAM members.',
                      ),
                    ),
                    userByEmail: v.pipe(
                      v.string(),
                      v.description(
                        '[Pick one] An email address of a user to grant access to. For example: fred@example.com. Maps to IAM policy member "user:EMAIL" or "serviceAccount:EMAIL".',
                      ),
                    ),
                    view: v.pipe(
                      TableReferenceSchema,
                      v.description(
                        '[Pick one] A view from a different dataset to grant access to. Queries executed against that view will have read access to views/tables/routines in this dataset. The role field is not required when this field is set. If that view is updated by any user, access to the view needs to be granted again via an update operation.',
                      ),
                    ),
                  }),
                ),
                v.description('An object that defines dataset access for an entity.'),
              ),
            ),
            v.description(
              'Optional. An array of objects that define dataset access for one or more entities. You can set this property when inserting or updating a dataset in order to control who is allowed to access the data. If unspecified at dataset creation time, BigQuery adds default dataset access for the following entities: access.specialGroup: projectReaders; access.role: READER; access.specialGroup: projectWriters; access.role: WRITER; access.specialGroup: projectOwners; access.role: OWNER; access.userByEmail: [dataset creator email]; access.role: OWNER;',
            ),
          ),
        ),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time when this dataset was created, in milliseconds since the epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        datasetReference: v.optional(
          v.pipe(
            DatasetReferenceSchema,
            v.description('Required. A reference that identifies the dataset.'),
          ),
        ),
        defaultCollation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. Defines the default collation specification of future tables created in the dataset. If a table is created in this dataset without table-level default collation, then the table inherits the dataset default collation, which is applied to the string fields that do not have explicit collation specified. A change to this field affects only tables created afterwards, and does not alter the existing tables. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
            ),
          ),
        ),
        defaultEncryptionConfiguration: v.optional(
          v.pipe(
            EncryptionConfigurationSchema,
            v.description(
              'The default encryption key for all tables in the dataset. Once this property is set, all newly-created partitioned tables in the dataset will have encryption key set to this value, unless table creation request (or query) overrides the key.',
            ),
          ),
        ),
        defaultPartitionExpirationMs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This default partition expiration, expressed in milliseconds. When new time-partitioned tables are created in a dataset where this property is set, the table will inherit this value, propagated as the `TimePartitioning.expirationMs` property on the new table. If you set `TimePartitioning.expirationMs` explicitly when creating a table, the `defaultPartitionExpirationMs` of the containing dataset is ignored. When creating a partitioned table, if `defaultPartitionExpirationMs` is set, the `defaultTableExpirationMs` value is ignored and the table will not be inherit a table expiration deadline.',
            ),
          ),
        ),
        defaultRoundingMode: v.optional(
          v.pipe(
            v.picklist([
              'ROUNDING_MODE_UNSPECIFIED',
              'ROUND_HALF_AWAY_FROM_ZERO',
              'ROUND_HALF_EVEN',
            ]),
            v.description(
              "Optional. Defines the default rounding mode specification of new tables created within this dataset. During table creation, if this field is specified, the table within this dataset will inherit the default rounding mode of the dataset. Setting the default rounding mode on a table overrides this option. Existing tables in the dataset are unaffected. If columns are defined during that table creation, they will immediately inherit the table's default rounding mode, unless otherwise specified.",
            ),
          ),
        ),
        defaultTableExpirationMs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. The default lifetime of all tables in the dataset, in milliseconds. The minimum lifetime value is 3600000 milliseconds (one hour). To clear an existing default expiration with a PATCH request, set to 0. Once this property is set, all newly-created tables in the dataset will have an expirationTime property set to the creation time plus the value in this property, and changing the value will only affect new tables, not existing ones. When the expirationTime for a given table is reached, that table will be deleted automatically. If a table's expirationTime is modified or removed before the table expires, or if you provide an explicit expirationTime when creating a table, that value takes precedence over the default expiration time indicated by this property.",
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. A user-friendly description of the dataset.'),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. A hash of the resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        externalDatasetReference: v.optional(
          v.pipe(
            ExternalDatasetReferenceSchema,
            v.description(
              'Optional. Reference to a read-only external dataset defined in data catalogs outside of BigQuery. Filled out when the dataset type is EXTERNAL.',
            ),
          ),
        ),
        friendlyName: v.optional(
          v.pipe(v.string(), v.description('Optional. A descriptive name for the dataset.')),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The fully-qualified unique name of the dataset in the format projectId:datasetId. The dataset name without the project name is given in the datasetId field. When creating a new dataset, leave this field blank, and instead specify the datasetId field.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        isCaseInsensitive: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. TRUE if the dataset and its table names are case-insensitive, otherwise FALSE. By default, this is FALSE, which means the dataset and its table names are case-sensitive. This field does not affect routine references.',
            ),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'bigquery#dataset'),
          v.description('Output only. The resource type.'),
          v.metadata({ readOnly: true }),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'The labels associated with this dataset. You can use these to organize and group your datasets. You can set this property when inserting or updating a dataset. See Creating and Updating Dataset Labels for more information.',
            ),
          ),
        ),
        lastModifiedTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The date when this dataset was last modified, in milliseconds since the epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        linkedDatasetSource: v.optional(
          v.pipe(
            LinkedDatasetSourceSchema,
            v.description(
              'Optional. The source dataset reference when the dataset is of type LINKED. For all other dataset types it is not set. This field cannot be updated once it is set. Any attempt to update this field using Update and Patch API Operations will be ignored.',
            ),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The geographic location where the dataset should reside. See https://cloud.google.com/bigquery/docs/locations for supported locations.',
            ),
          ),
        ),
        maxTimeTravelHours: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Defines the time travel window in hours. The value can be from 48 to 168 hours (2 to 7 days). The default value is 168 hours if this is not set.',
            ),
          ),
        ),
        satisfiesPzi: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Reserved for future use.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        satisfiesPzs: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Reserved for future use.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. A URL that can be used to access the resource again. You can use this URL in Get or Update requests to the resource.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        storageBillingModel: v.optional(
          v.pipe(
            v.picklist(['STORAGE_BILLING_MODEL_UNSPECIFIED', 'LOGICAL', 'PHYSICAL']),
            v.description('Optional. Updates storage_billing_model for the dataset.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    tagKey: v.pipe(
                      v.string(),
                      v.description(
                        'Required. The namespaced friendly name of the tag key, e.g. "12345/environment" where 12345 is org id.',
                      ),
                    ),
                    tagValue: v.pipe(
                      v.string(),
                      v.description(
                        'Required. The friendly short name of the tag value, e.g. "production".',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A global tag managed by Resource Manager. https://cloud.google.com/iam/docs/tags-access-control#definitions',
                ),
              ),
            ),
            v.description('Output only. Tags for the Dataset.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Same as `type` in `ListFormatDataset`. The type of the dataset, one of: * DEFAULT - only accessible by owner and authorized accounts, * PUBLIC - accessible by everyone, * LINKED - linked dataset, * EXTERNAL - dataset with definition in external metadata catalog. -- *BIGLAKE_METASTORE - dataset that references a database created in BigLakeMetastore service. --',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(DatasetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdDatasetsDatasetId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        datasetId: v.string(),
        datasetView: v.optional(
          v.picklist(['DATASET_VIEW_UNSPECIFIED', 'METADATA', 'ACL', 'FULL']),
        ),
      }),
    )
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectIdDatasetsDatasetId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        datasetId: v.string(),
        access: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    dataset: v.pipe(
                      DatasetAccessEntrySchema,
                      v.description(
                        '[Pick one] A grant authorizing all resources of a particular type in a particular dataset access to this dataset. Only views are supported for now. The role field is not required when this field is set. If that dataset is deleted and re-created, its access needs to be granted again via an update operation.',
                      ),
                    ),
                    domain: v.pipe(
                      v.string(),
                      v.description(
                        '[Pick one] A domain to grant access to. Any users signed in with the domain specified will be granted the specified access. Example: "example.com". Maps to IAM policy member "domain:DOMAIN".',
                      ),
                    ),
                    groupByEmail: v.pipe(
                      v.string(),
                      v.description(
                        '[Pick one] An email address of a Google Group to grant access to. Maps to IAM policy member "group:GROUP".',
                      ),
                    ),
                    iamMember: v.pipe(
                      v.string(),
                      v.description(
                        "[Pick one] Some other type of member that appears in the IAM Policy but isn't a user, group, domain, or special group.",
                      ),
                    ),
                    role: v.pipe(
                      v.string(),
                      v.description(
                        'An IAM role ID that should be granted to the user, group, or domain specified in this access entry. The following legacy mappings will be applied: OWNER <=> roles/bigquery.dataOwner WRITER <=> roles/bigquery.dataEditor READER <=> roles/bigquery.dataViewer This field will accept any of the above formats, but will return only the legacy format. For example, if you set this field to "roles/bigquery.dataOwner", it will be returned back as "OWNER".',
                      ),
                    ),
                    routine: v.pipe(
                      RoutineReferenceSchema,
                      v.description(
                        '[Pick one] A routine from a different dataset to grant access to. Queries executed against that routine will have read access to views/tables/routines in this dataset. Only UDF is supported for now. The role field is not required when this field is set. If that routine is updated by any user, access to the routine needs to be granted again via an update operation.',
                      ),
                    ),
                    specialGroup: v.pipe(
                      v.string(),
                      v.description(
                        '[Pick one] A special group to grant access to. Possible values include: projectOwners: Owners of the enclosing project. projectReaders: Readers of the enclosing project. projectWriters: Writers of the enclosing project. allAuthenticatedUsers: All authenticated BigQuery users. Maps to similarly-named IAM members.',
                      ),
                    ),
                    userByEmail: v.pipe(
                      v.string(),
                      v.description(
                        '[Pick one] An email address of a user to grant access to. For example: fred@example.com. Maps to IAM policy member "user:EMAIL" or "serviceAccount:EMAIL".',
                      ),
                    ),
                    view: v.pipe(
                      TableReferenceSchema,
                      v.description(
                        '[Pick one] A view from a different dataset to grant access to. Queries executed against that view will have read access to views/tables/routines in this dataset. The role field is not required when this field is set. If that view is updated by any user, access to the view needs to be granted again via an update operation.',
                      ),
                    ),
                  }),
                ),
                v.description('An object that defines dataset access for an entity.'),
              ),
            ),
            v.description(
              'Optional. An array of objects that define dataset access for one or more entities. You can set this property when inserting or updating a dataset in order to control who is allowed to access the data. If unspecified at dataset creation time, BigQuery adds default dataset access for the following entities: access.specialGroup: projectReaders; access.role: READER; access.specialGroup: projectWriters; access.role: WRITER; access.specialGroup: projectOwners; access.role: OWNER; access.userByEmail: [dataset creator email]; access.role: OWNER;',
            ),
          ),
        ),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time when this dataset was created, in milliseconds since the epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        datasetReference: v.optional(
          v.pipe(
            DatasetReferenceSchema,
            v.description('Required. A reference that identifies the dataset.'),
          ),
        ),
        defaultCollation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. Defines the default collation specification of future tables created in the dataset. If a table is created in this dataset without table-level default collation, then the table inherits the dataset default collation, which is applied to the string fields that do not have explicit collation specified. A change to this field affects only tables created afterwards, and does not alter the existing tables. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
            ),
          ),
        ),
        defaultEncryptionConfiguration: v.optional(
          v.pipe(
            EncryptionConfigurationSchema,
            v.description(
              'The default encryption key for all tables in the dataset. Once this property is set, all newly-created partitioned tables in the dataset will have encryption key set to this value, unless table creation request (or query) overrides the key.',
            ),
          ),
        ),
        defaultPartitionExpirationMs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This default partition expiration, expressed in milliseconds. When new time-partitioned tables are created in a dataset where this property is set, the table will inherit this value, propagated as the `TimePartitioning.expirationMs` property on the new table. If you set `TimePartitioning.expirationMs` explicitly when creating a table, the `defaultPartitionExpirationMs` of the containing dataset is ignored. When creating a partitioned table, if `defaultPartitionExpirationMs` is set, the `defaultTableExpirationMs` value is ignored and the table will not be inherit a table expiration deadline.',
            ),
          ),
        ),
        defaultRoundingMode: v.optional(
          v.pipe(
            v.picklist([
              'ROUNDING_MODE_UNSPECIFIED',
              'ROUND_HALF_AWAY_FROM_ZERO',
              'ROUND_HALF_EVEN',
            ]),
            v.description(
              "Optional. Defines the default rounding mode specification of new tables created within this dataset. During table creation, if this field is specified, the table within this dataset will inherit the default rounding mode of the dataset. Setting the default rounding mode on a table overrides this option. Existing tables in the dataset are unaffected. If columns are defined during that table creation, they will immediately inherit the table's default rounding mode, unless otherwise specified.",
            ),
          ),
        ),
        defaultTableExpirationMs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. The default lifetime of all tables in the dataset, in milliseconds. The minimum lifetime value is 3600000 milliseconds (one hour). To clear an existing default expiration with a PATCH request, set to 0. Once this property is set, all newly-created tables in the dataset will have an expirationTime property set to the creation time plus the value in this property, and changing the value will only affect new tables, not existing ones. When the expirationTime for a given table is reached, that table will be deleted automatically. If a table's expirationTime is modified or removed before the table expires, or if you provide an explicit expirationTime when creating a table, that value takes precedence over the default expiration time indicated by this property.",
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. A user-friendly description of the dataset.'),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. A hash of the resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        externalDatasetReference: v.optional(
          v.pipe(
            ExternalDatasetReferenceSchema,
            v.description(
              'Optional. Reference to a read-only external dataset defined in data catalogs outside of BigQuery. Filled out when the dataset type is EXTERNAL.',
            ),
          ),
        ),
        friendlyName: v.optional(
          v.pipe(v.string(), v.description('Optional. A descriptive name for the dataset.')),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The fully-qualified unique name of the dataset in the format projectId:datasetId. The dataset name without the project name is given in the datasetId field. When creating a new dataset, leave this field blank, and instead specify the datasetId field.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        isCaseInsensitive: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. TRUE if the dataset and its table names are case-insensitive, otherwise FALSE. By default, this is FALSE, which means the dataset and its table names are case-sensitive. This field does not affect routine references.',
            ),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'bigquery#dataset'),
          v.description('Output only. The resource type.'),
          v.metadata({ readOnly: true }),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'The labels associated with this dataset. You can use these to organize and group your datasets. You can set this property when inserting or updating a dataset. See Creating and Updating Dataset Labels for more information.',
            ),
          ),
        ),
        lastModifiedTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The date when this dataset was last modified, in milliseconds since the epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        linkedDatasetSource: v.optional(
          v.pipe(
            LinkedDatasetSourceSchema,
            v.description(
              'Optional. The source dataset reference when the dataset is of type LINKED. For all other dataset types it is not set. This field cannot be updated once it is set. Any attempt to update this field using Update and Patch API Operations will be ignored.',
            ),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The geographic location where the dataset should reside. See https://cloud.google.com/bigquery/docs/locations for supported locations.',
            ),
          ),
        ),
        maxTimeTravelHours: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Defines the time travel window in hours. The value can be from 48 to 168 hours (2 to 7 days). The default value is 168 hours if this is not set.',
            ),
          ),
        ),
        satisfiesPzi: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Reserved for future use.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        satisfiesPzs: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Reserved for future use.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. A URL that can be used to access the resource again. You can use this URL in Get or Update requests to the resource.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        storageBillingModel: v.optional(
          v.pipe(
            v.picklist(['STORAGE_BILLING_MODEL_UNSPECIFIED', 'LOGICAL', 'PHYSICAL']),
            v.description('Optional. Updates storage_billing_model for the dataset.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    tagKey: v.pipe(
                      v.string(),
                      v.description(
                        'Required. The namespaced friendly name of the tag key, e.g. "12345/environment" where 12345 is org id.',
                      ),
                    ),
                    tagValue: v.pipe(
                      v.string(),
                      v.description(
                        'Required. The friendly short name of the tag value, e.g. "production".',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A global tag managed by Resource Manager. https://cloud.google.com/iam/docs/tags-access-control#definitions',
                ),
              ),
            ),
            v.description('Output only. Tags for the Dataset.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Same as `type` in `ListFormatDataset`. The type of the dataset, one of: * DEFAULT - only accessible by owner and authorized accounts, * PUBLIC - accessible by everyone, * LINKED - linked dataset, * EXTERNAL - dataset with definition in external metadata catalog. -- *BIGLAKE_METASTORE - dataset that references a database created in BigLakeMetastore service. --',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(DatasetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdDatasetsDatasetId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        datasetId: v.string(),
        deleteContents: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectIdDatasetsDatasetId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        datasetId: v.string(),
        access: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    dataset: v.pipe(
                      DatasetAccessEntrySchema,
                      v.description(
                        '[Pick one] A grant authorizing all resources of a particular type in a particular dataset access to this dataset. Only views are supported for now. The role field is not required when this field is set. If that dataset is deleted and re-created, its access needs to be granted again via an update operation.',
                      ),
                    ),
                    domain: v.pipe(
                      v.string(),
                      v.description(
                        '[Pick one] A domain to grant access to. Any users signed in with the domain specified will be granted the specified access. Example: "example.com". Maps to IAM policy member "domain:DOMAIN".',
                      ),
                    ),
                    groupByEmail: v.pipe(
                      v.string(),
                      v.description(
                        '[Pick one] An email address of a Google Group to grant access to. Maps to IAM policy member "group:GROUP".',
                      ),
                    ),
                    iamMember: v.pipe(
                      v.string(),
                      v.description(
                        "[Pick one] Some other type of member that appears in the IAM Policy but isn't a user, group, domain, or special group.",
                      ),
                    ),
                    role: v.pipe(
                      v.string(),
                      v.description(
                        'An IAM role ID that should be granted to the user, group, or domain specified in this access entry. The following legacy mappings will be applied: OWNER <=> roles/bigquery.dataOwner WRITER <=> roles/bigquery.dataEditor READER <=> roles/bigquery.dataViewer This field will accept any of the above formats, but will return only the legacy format. For example, if you set this field to "roles/bigquery.dataOwner", it will be returned back as "OWNER".',
                      ),
                    ),
                    routine: v.pipe(
                      RoutineReferenceSchema,
                      v.description(
                        '[Pick one] A routine from a different dataset to grant access to. Queries executed against that routine will have read access to views/tables/routines in this dataset. Only UDF is supported for now. The role field is not required when this field is set. If that routine is updated by any user, access to the routine needs to be granted again via an update operation.',
                      ),
                    ),
                    specialGroup: v.pipe(
                      v.string(),
                      v.description(
                        '[Pick one] A special group to grant access to. Possible values include: projectOwners: Owners of the enclosing project. projectReaders: Readers of the enclosing project. projectWriters: Writers of the enclosing project. allAuthenticatedUsers: All authenticated BigQuery users. Maps to similarly-named IAM members.',
                      ),
                    ),
                    userByEmail: v.pipe(
                      v.string(),
                      v.description(
                        '[Pick one] An email address of a user to grant access to. For example: fred@example.com. Maps to IAM policy member "user:EMAIL" or "serviceAccount:EMAIL".',
                      ),
                    ),
                    view: v.pipe(
                      TableReferenceSchema,
                      v.description(
                        '[Pick one] A view from a different dataset to grant access to. Queries executed against that view will have read access to views/tables/routines in this dataset. The role field is not required when this field is set. If that view is updated by any user, access to the view needs to be granted again via an update operation.',
                      ),
                    ),
                  }),
                ),
                v.description('An object that defines dataset access for an entity.'),
              ),
            ),
            v.description(
              'Optional. An array of objects that define dataset access for one or more entities. You can set this property when inserting or updating a dataset in order to control who is allowed to access the data. If unspecified at dataset creation time, BigQuery adds default dataset access for the following entities: access.specialGroup: projectReaders; access.role: READER; access.specialGroup: projectWriters; access.role: WRITER; access.specialGroup: projectOwners; access.role: OWNER; access.userByEmail: [dataset creator email]; access.role: OWNER;',
            ),
          ),
        ),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time when this dataset was created, in milliseconds since the epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        datasetReference: v.optional(
          v.pipe(
            DatasetReferenceSchema,
            v.description('Required. A reference that identifies the dataset.'),
          ),
        ),
        defaultCollation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. Defines the default collation specification of future tables created in the dataset. If a table is created in this dataset without table-level default collation, then the table inherits the dataset default collation, which is applied to the string fields that do not have explicit collation specified. A change to this field affects only tables created afterwards, and does not alter the existing tables. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
            ),
          ),
        ),
        defaultEncryptionConfiguration: v.optional(
          v.pipe(
            EncryptionConfigurationSchema,
            v.description(
              'The default encryption key for all tables in the dataset. Once this property is set, all newly-created partitioned tables in the dataset will have encryption key set to this value, unless table creation request (or query) overrides the key.',
            ),
          ),
        ),
        defaultPartitionExpirationMs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This default partition expiration, expressed in milliseconds. When new time-partitioned tables are created in a dataset where this property is set, the table will inherit this value, propagated as the `TimePartitioning.expirationMs` property on the new table. If you set `TimePartitioning.expirationMs` explicitly when creating a table, the `defaultPartitionExpirationMs` of the containing dataset is ignored. When creating a partitioned table, if `defaultPartitionExpirationMs` is set, the `defaultTableExpirationMs` value is ignored and the table will not be inherit a table expiration deadline.',
            ),
          ),
        ),
        defaultRoundingMode: v.optional(
          v.pipe(
            v.picklist([
              'ROUNDING_MODE_UNSPECIFIED',
              'ROUND_HALF_AWAY_FROM_ZERO',
              'ROUND_HALF_EVEN',
            ]),
            v.description(
              "Optional. Defines the default rounding mode specification of new tables created within this dataset. During table creation, if this field is specified, the table within this dataset will inherit the default rounding mode of the dataset. Setting the default rounding mode on a table overrides this option. Existing tables in the dataset are unaffected. If columns are defined during that table creation, they will immediately inherit the table's default rounding mode, unless otherwise specified.",
            ),
          ),
        ),
        defaultTableExpirationMs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. The default lifetime of all tables in the dataset, in milliseconds. The minimum lifetime value is 3600000 milliseconds (one hour). To clear an existing default expiration with a PATCH request, set to 0. Once this property is set, all newly-created tables in the dataset will have an expirationTime property set to the creation time plus the value in this property, and changing the value will only affect new tables, not existing ones. When the expirationTime for a given table is reached, that table will be deleted automatically. If a table's expirationTime is modified or removed before the table expires, or if you provide an explicit expirationTime when creating a table, that value takes precedence over the default expiration time indicated by this property.",
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. A user-friendly description of the dataset.'),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. A hash of the resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        externalDatasetReference: v.optional(
          v.pipe(
            ExternalDatasetReferenceSchema,
            v.description(
              'Optional. Reference to a read-only external dataset defined in data catalogs outside of BigQuery. Filled out when the dataset type is EXTERNAL.',
            ),
          ),
        ),
        friendlyName: v.optional(
          v.pipe(v.string(), v.description('Optional. A descriptive name for the dataset.')),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The fully-qualified unique name of the dataset in the format projectId:datasetId. The dataset name without the project name is given in the datasetId field. When creating a new dataset, leave this field blank, and instead specify the datasetId field.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        isCaseInsensitive: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. TRUE if the dataset and its table names are case-insensitive, otherwise FALSE. By default, this is FALSE, which means the dataset and its table names are case-sensitive. This field does not affect routine references.',
            ),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'bigquery#dataset'),
          v.description('Output only. The resource type.'),
          v.metadata({ readOnly: true }),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'The labels associated with this dataset. You can use these to organize and group your datasets. You can set this property when inserting or updating a dataset. See Creating and Updating Dataset Labels for more information.',
            ),
          ),
        ),
        lastModifiedTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The date when this dataset was last modified, in milliseconds since the epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        linkedDatasetSource: v.optional(
          v.pipe(
            LinkedDatasetSourceSchema,
            v.description(
              'Optional. The source dataset reference when the dataset is of type LINKED. For all other dataset types it is not set. This field cannot be updated once it is set. Any attempt to update this field using Update and Patch API Operations will be ignored.',
            ),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The geographic location where the dataset should reside. See https://cloud.google.com/bigquery/docs/locations for supported locations.',
            ),
          ),
        ),
        maxTimeTravelHours: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Defines the time travel window in hours. The value can be from 48 to 168 hours (2 to 7 days). The default value is 168 hours if this is not set.',
            ),
          ),
        ),
        satisfiesPzi: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Reserved for future use.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        satisfiesPzs: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Reserved for future use.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. A URL that can be used to access the resource again. You can use this URL in Get or Update requests to the resource.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        storageBillingModel: v.optional(
          v.pipe(
            v.picklist(['STORAGE_BILLING_MODEL_UNSPECIFIED', 'LOGICAL', 'PHYSICAL']),
            v.description('Optional. Updates storage_billing_model for the dataset.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    tagKey: v.pipe(
                      v.string(),
                      v.description(
                        'Required. The namespaced friendly name of the tag key, e.g. "12345/environment" where 12345 is org id.',
                      ),
                    ),
                    tagValue: v.pipe(
                      v.string(),
                      v.description(
                        'Required. The friendly short name of the tag value, e.g. "production".',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A global tag managed by Resource Manager. https://cloud.google.com/iam/docs/tags-access-control#definitions',
                ),
              ),
            ),
            v.description('Output only. Tags for the Dataset.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Same as `type` in `ListFormatDataset`. The type of the dataset, one of: * DEFAULT - only accessible by owner and authorized accounts, * PUBLIC - accessible by everyone, * LINKED - linked dataset, * EXTERNAL - dataset with definition in external metadata catalog. -- *BIGLAKE_METASTORE - dataset that references a database created in BigLakeMetastore service. --',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(DatasetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdDatasetsDatasetIdModels: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        datasetId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdDatasetsDatasetIdModelsModelId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        datasetId: v.string(),
        modelId: v.string(),
      }),
    )
    .output(ModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdDatasetsDatasetIdModelsModelId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        datasetId: v.string(),
        modelId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectIdDatasetsDatasetIdModelsModelId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        datasetId: v.string(),
        modelId: v.string(),
        bestTrialId: v.optional(
          v.pipe(
            v.string(),
            v.description('The best trial_id across all training runs.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time when this model was created, in millisecs since the epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        defaultTrialId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The default trial_id to use in TVFs when the trial_id is not passed in. For single-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, this is the best trial ID. For multi-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, this is the smallest trial ID among all Pareto optimal trials.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional. A user-friendly description of this model.')),
        ),
        encryptionConfiguration: v.optional(
          v.pipe(
            EncryptionConfigurationSchema,
            v.description(
              'Custom encryption configuration (e.g., Cloud KMS keys). This shows the encryption configuration of the model data while stored in BigQuery storage. This field can be used with PatchModel to update encryption key for an already encrypted model.',
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. A hash of this resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        expirationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The time when this model expires, in milliseconds since the epoch. If not present, the model will persist indefinitely. Expired models will be deleted and their storage reclaimed. The defaultTableExpirationMs property of the encapsulating dataset can be used to set a default expirationTime on newly created models.',
            ),
          ),
        ),
        featureColumns: v.optional(
          v.pipe(
            v.array(StandardSqlFieldSchema),
            v.description(
              'Output only. Input feature columns for the model inference. If the model is trained with TRANSFORM clause, these are the input of the TRANSFORM clause.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        friendlyName: v.optional(
          v.pipe(v.string(), v.description('Optional. A descriptive name for this model.')),
        ),
        hparamSearchSpaces: v.optional(
          v.pipe(
            HparamSearchSpacesSchema,
            v.description('Output only. All hyperparameter search spaces in this model.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        hparamTrials: v.optional(
          v.pipe(
            v.array(HparamTuningTrialSchema),
            v.description(
              'Output only. Trials of a [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) model sorted by trial_id.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        labelColumns: v.optional(
          v.pipe(
            v.array(StandardSqlFieldSchema),
            v.description(
              'Output only. Label columns that were used to train this model. The output of the model will have a "predicted_" prefix to these columns.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'The labels associated with this model. You can use these to organize and group your models. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
            ),
          ),
        ),
        lastModifiedTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time when this model was last modified, in millisecs since the epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The geographic location where the model resides. This value is inherited from the dataset.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        modelReference: v.optional(
          v.pipe(
            ModelReferenceSchema,
            v.description('Required. Unique identifier for this model.'),
          ),
        ),
        modelType: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Output only. Type of the model resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        optimalTrialIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Output only. For single-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, it only contains the best trial. For multi-objective [hyperparameter tuning](/bigquery-ml/docs/reference/standard-sql/bigqueryml-syntax-hp-tuning-overview) models, it contains all Pareto optimal trials sorted by trial_id.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        remoteModelInfo: v.optional(
          v.pipe(
            RemoteModelInfoSchema,
            v.description('Output only. Remote model info'),
            v.metadata({ readOnly: true }),
          ),
        ),
        trainingRuns: v.optional(
          v.pipe(
            v.array(TrainingRunSchema),
            v.description('Information for all training runs in increasing order of start_time.'),
          ),
        ),
        transformColumns: v.optional(
          v.pipe(
            v.array(TransformColumnSchema),
            v.description(
              'Output only. This field will be populated if a TRANSFORM clause was used to train a model. TRANSFORM clause (if used) takes feature_columns as input and outputs transform_columns. transform_columns then are used to train the model.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(ModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdDatasetsDatasetIdRoutines: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        datasetId: v.string(),
        filter: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        readMask: v.optional(v.string()),
      }),
    )
    .output(ListRoutinesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdDatasetsDatasetIdRoutines: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        datasetId: v.string(),
        arguments: v.optional(v.pipe(v.array(ArgumentSchema), v.description('Optional.'))),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time when this routine was created, in milliseconds since the epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        dataGovernanceType: v.optional(
          v.pipe(
            v.picklist(['DATA_GOVERNANCE_TYPE_UNSPECIFIED', 'DATA_MASKING']),
            v.description(
              'Optional. If set to `DATA_MASKING`, the function is validated and made available as a masking function. For more information, see [Create custom masking routines](https://cloud.google.com/bigquery/docs/user-defined-functions#custom-mask).',
            ),
          ),
        ),
        definitionBody: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The body of the routine. For functions, this is the expression in the AS clause. If language=SQL, it is the substring inside (but excluding) the parentheses. For example, for the function created with the following statement: `CREATE FUNCTION JoinLines(x string, y string) as (concat(x, "\\n", y))` The definition_body is `concat(x, "\\n", y)` (\\n is not replaced with linebreak). If language=JAVASCRIPT, it is the evaluated string in the AS clause. For example, for the function created with the following statement: `CREATE FUNCTION f() RETURNS STRING LANGUAGE js AS \'return "\\n";\\n\'` The definition_body is `return "\\n";\\n` Note that both \\n are replaced with linebreaks.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. The description of the routine, if defined.'),
          ),
        ),
        determinismLevel: v.optional(
          v.pipe(
            v.picklist(['DETERMINISM_LEVEL_UNSPECIFIED', 'DETERMINISTIC', 'NOT_DETERMINISTIC']),
            v.description('Optional. The determinism level of the JavaScript UDF, if defined.'),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. A hash of this resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        importedLibraries: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Optional. If language = "JAVASCRIPT", this field stores the path of the imported JAVASCRIPT libraries.',
            ),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.picklist(['LANGUAGE_UNSPECIFIED', 'SQL', 'JAVASCRIPT', 'PYTHON', 'JAVA', 'SCALA']),
            v.description(
              'Optional. Defaults to "SQL" if remote_function_options field is absent, not set otherwise.',
            ),
          ),
        ),
        lastModifiedTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time when this routine was last modified, in milliseconds since the epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        remoteFunctionOptions: v.optional(
          v.pipe(
            RemoteFunctionOptionsSchema,
            v.description('Optional. Remote function specific options.'),
          ),
        ),
        returnTableType: v.optional(
          v.pipe(
            StandardSqlTableTypeSchema,
            v.description(
              'Optional. Can be set only if routine_type = "TABLE_VALUED_FUNCTION". If absent, the return table type is inferred from definition_body at query time in each query that references this routine. If present, then the columns in the evaluated table result will be cast to match the column types specified in return table type, at query time.',
            ),
          ),
        ),
        returnType: v.optional(
          v.pipe(
            StandardSqlDataTypeSchema,
            v.description(
              'Optional if language = "SQL"; required otherwise. Cannot be set if routine_type = "TABLE_VALUED_FUNCTION". If absent, the return type is inferred from definition_body at query time in each query that references this routine. If present, then the evaluated result will be cast to the specified returned type at query time. For example, for the functions created with the following statements: * `CREATE FUNCTION Add(x FLOAT64, y FLOAT64) RETURNS FLOAT64 AS (x + y);` * `CREATE FUNCTION Increment(x FLOAT64) AS (Add(x, 1));` * `CREATE FUNCTION Decrement(x FLOAT64) RETURNS FLOAT64 AS (Add(x, -1));` The return_type is `{type_kind: "FLOAT64"}` for `Add` and `Decrement`, and is absent for `Increment` (inferred as FLOAT64 at query time). Suppose the function `Add` is replaced by `CREATE OR REPLACE FUNCTION Add(x INT64, y INT64) AS (x + y);` Then the inferred return type of `Increment` is automatically changed to INT64 at query time, while the return type of `Decrement` remains FLOAT64.',
            ),
          ),
        ),
        routineReference: v.optional(
          v.pipe(
            RoutineReferenceSchema,
            v.description('Required. Reference describing the ID of this routine.'),
          ),
        ),
        routineType: v.optional(
          v.pipe(
            v.picklist([
              'ROUTINE_TYPE_UNSPECIFIED',
              'SCALAR_FUNCTION',
              'PROCEDURE',
              'TABLE_VALUED_FUNCTION',
              'AGGREGATE_FUNCTION',
            ]),
            v.description('Required. The type of routine.'),
          ),
        ),
        securityMode: v.optional(
          v.pipe(
            v.picklist(['SECURITY_MODE_UNSPECIFIED', 'DEFINER', 'INVOKER']),
            v.description(
              "Optional. The security mode of the routine, if defined. If not defined, the security mode is automatically determined from the routine's configuration.",
            ),
          ),
        ),
        sparkOptions: v.optional(
          v.pipe(SparkOptionsSchema, v.description('Optional. Spark specific options.')),
        ),
        strictMode: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Optional. Use this option to catch many common errors. Error checking is not exhaustive, and successfully creating a procedure doesn't guarantee that the procedure will successfully execute at runtime. If `strictMode` is set to `TRUE`, the procedure body is further checked for errors such as non-existent tables or columns. The `CREATE PROCEDURE` statement fails if the body fails any of these checks. If `strictMode` is set to `FALSE`, the procedure body is checked only for syntax. For procedures that invoke themselves recursively, specify `strictMode=FALSE` to avoid non-existent procedure errors during validation. Default value is `TRUE`.",
            ),
          ),
        ),
      }),
    )
    .output(RoutineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdDatasetsDatasetIdRoutinesRoutineId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        datasetId: v.string(),
        routineId: v.string(),
        readMask: v.optional(v.string()),
      }),
    )
    .output(RoutineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectIdDatasetsDatasetIdRoutinesRoutineId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        datasetId: v.string(),
        routineId: v.string(),
        arguments: v.optional(v.pipe(v.array(ArgumentSchema), v.description('Optional.'))),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time when this routine was created, in milliseconds since the epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        dataGovernanceType: v.optional(
          v.pipe(
            v.picklist(['DATA_GOVERNANCE_TYPE_UNSPECIFIED', 'DATA_MASKING']),
            v.description(
              'Optional. If set to `DATA_MASKING`, the function is validated and made available as a masking function. For more information, see [Create custom masking routines](https://cloud.google.com/bigquery/docs/user-defined-functions#custom-mask).',
            ),
          ),
        ),
        definitionBody: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The body of the routine. For functions, this is the expression in the AS clause. If language=SQL, it is the substring inside (but excluding) the parentheses. For example, for the function created with the following statement: `CREATE FUNCTION JoinLines(x string, y string) as (concat(x, "\\n", y))` The definition_body is `concat(x, "\\n", y)` (\\n is not replaced with linebreak). If language=JAVASCRIPT, it is the evaluated string in the AS clause. For example, for the function created with the following statement: `CREATE FUNCTION f() RETURNS STRING LANGUAGE js AS \'return "\\n";\\n\'` The definition_body is `return "\\n";\\n` Note that both \\n are replaced with linebreaks.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. The description of the routine, if defined.'),
          ),
        ),
        determinismLevel: v.optional(
          v.pipe(
            v.picklist(['DETERMINISM_LEVEL_UNSPECIFIED', 'DETERMINISTIC', 'NOT_DETERMINISTIC']),
            v.description('Optional. The determinism level of the JavaScript UDF, if defined.'),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. A hash of this resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        importedLibraries: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Optional. If language = "JAVASCRIPT", this field stores the path of the imported JAVASCRIPT libraries.',
            ),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.picklist(['LANGUAGE_UNSPECIFIED', 'SQL', 'JAVASCRIPT', 'PYTHON', 'JAVA', 'SCALA']),
            v.description(
              'Optional. Defaults to "SQL" if remote_function_options field is absent, not set otherwise.',
            ),
          ),
        ),
        lastModifiedTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time when this routine was last modified, in milliseconds since the epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        remoteFunctionOptions: v.optional(
          v.pipe(
            RemoteFunctionOptionsSchema,
            v.description('Optional. Remote function specific options.'),
          ),
        ),
        returnTableType: v.optional(
          v.pipe(
            StandardSqlTableTypeSchema,
            v.description(
              'Optional. Can be set only if routine_type = "TABLE_VALUED_FUNCTION". If absent, the return table type is inferred from definition_body at query time in each query that references this routine. If present, then the columns in the evaluated table result will be cast to match the column types specified in return table type, at query time.',
            ),
          ),
        ),
        returnType: v.optional(
          v.pipe(
            StandardSqlDataTypeSchema,
            v.description(
              'Optional if language = "SQL"; required otherwise. Cannot be set if routine_type = "TABLE_VALUED_FUNCTION". If absent, the return type is inferred from definition_body at query time in each query that references this routine. If present, then the evaluated result will be cast to the specified returned type at query time. For example, for the functions created with the following statements: * `CREATE FUNCTION Add(x FLOAT64, y FLOAT64) RETURNS FLOAT64 AS (x + y);` * `CREATE FUNCTION Increment(x FLOAT64) AS (Add(x, 1));` * `CREATE FUNCTION Decrement(x FLOAT64) RETURNS FLOAT64 AS (Add(x, -1));` The return_type is `{type_kind: "FLOAT64"}` for `Add` and `Decrement`, and is absent for `Increment` (inferred as FLOAT64 at query time). Suppose the function `Add` is replaced by `CREATE OR REPLACE FUNCTION Add(x INT64, y INT64) AS (x + y);` Then the inferred return type of `Increment` is automatically changed to INT64 at query time, while the return type of `Decrement` remains FLOAT64.',
            ),
          ),
        ),
        routineReference: v.optional(
          v.pipe(
            RoutineReferenceSchema,
            v.description('Required. Reference describing the ID of this routine.'),
          ),
        ),
        routineType: v.optional(
          v.pipe(
            v.picklist([
              'ROUTINE_TYPE_UNSPECIFIED',
              'SCALAR_FUNCTION',
              'PROCEDURE',
              'TABLE_VALUED_FUNCTION',
              'AGGREGATE_FUNCTION',
            ]),
            v.description('Required. The type of routine.'),
          ),
        ),
        securityMode: v.optional(
          v.pipe(
            v.picklist(['SECURITY_MODE_UNSPECIFIED', 'DEFINER', 'INVOKER']),
            v.description(
              "Optional. The security mode of the routine, if defined. If not defined, the security mode is automatically determined from the routine's configuration.",
            ),
          ),
        ),
        sparkOptions: v.optional(
          v.pipe(SparkOptionsSchema, v.description('Optional. Spark specific options.')),
        ),
        strictMode: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Optional. Use this option to catch many common errors. Error checking is not exhaustive, and successfully creating a procedure doesn't guarantee that the procedure will successfully execute at runtime. If `strictMode` is set to `TRUE`, the procedure body is further checked for errors such as non-existent tables or columns. The `CREATE PROCEDURE` statement fails if the body fails any of these checks. If `strictMode` is set to `FALSE`, the procedure body is checked only for syntax. For procedures that invoke themselves recursively, specify `strictMode=FALSE` to avoid non-existent procedure errors during validation. Default value is `TRUE`.",
            ),
          ),
        ),
      }),
    )
    .output(RoutineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdDatasetsDatasetIdRoutinesRoutineId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        datasetId: v.string(),
        routineId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdDatasetsDatasetIdTables: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        datasetId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(TableListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdDatasetsDatasetIdTables: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        datasetId: v.string(),
        biglakeConfiguration: v.optional(
          v.pipe(
            BigLakeConfigurationSchema,
            v.description('Optional. Specifies the configuration of a BigLake managed table.'),
          ),
        ),
        cloneDefinition: v.optional(
          v.pipe(
            CloneDefinitionSchema,
            v.description(
              'Output only. Contains information about the clone. This value is set via the clone operation.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        clustering: v.optional(
          v.pipe(
            ClusteringSchema,
            v.description(
              'Clustering specification for the table. Must be specified with time-based partitioning, data in the table will be first partitioned and subsequently clustered.',
            ),
          ),
        ),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time when this table was created, in milliseconds since the epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        defaultCollation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. Defines the default collation specification of new STRING fields in the table. During table creation or update, if a STRING field is added to this table without explicit collation specified, then the table inherits the table default collation. A change to this field affects only fields added afterwards, and does not alter the existing fields. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
            ),
          ),
        ),
        defaultRoundingMode: v.optional(
          v.pipe(
            v.picklist([
              'ROUNDING_MODE_UNSPECIFIED',
              'ROUND_HALF_AWAY_FROM_ZERO',
              'ROUND_HALF_EVEN',
            ]),
            v.description(
              "Optional. Defines the default rounding mode specification of new decimal fields (NUMERIC OR BIGNUMERIC) in the table. During table creation or update, if a decimal field is added to this table without an explicit rounding mode specified, then the field inherits the table default rounding mode. Changing this field doesn't affect existing fields.",
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional. A user-friendly description of this table.')),
        ),
        encryptionConfiguration: v.optional(
          v.pipe(
            EncryptionConfigurationSchema,
            v.description('Custom encryption configuration (e.g., Cloud KMS keys).'),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. A hash of this resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        expirationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The time when this table expires, in milliseconds since the epoch. If not present, the table will persist indefinitely. Expired tables will be deleted and their storage reclaimed. The defaultTableExpirationMs property of the encapsulating dataset can be used to set a default expirationTime on newly created tables.',
            ),
          ),
        ),
        externalDataConfiguration: v.optional(
          v.pipe(
            ExternalDataConfigurationSchema,
            v.description(
              'Optional. Describes the data format, location, and other properties of a table stored outside of BigQuery. By defining these properties, the data source can then be queried as if it were a standard BigQuery table.',
            ),
          ),
        ),
        friendlyName: v.optional(
          v.pipe(v.string(), v.description('Optional. A descriptive name for this table.')),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. An opaque ID uniquely identifying the table.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'bigquery#table'),
          v.description('The type of resource ID.'),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'The labels associated with this table. You can use these to organize and group your tables. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
            ),
          ),
        ),
        lastModifiedTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time when this table was last modified, in milliseconds since the epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The geographic location where the table resides. This value is inherited from the dataset.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        materializedView: v.optional(
          v.pipe(
            MaterializedViewDefinitionSchema,
            v.description('Optional. The materialized view definition.'),
          ),
        ),
        materializedViewStatus: v.optional(
          v.pipe(
            MaterializedViewStatusSchema,
            v.description('Output only. The materialized view status.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        maxStaleness: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The maximum staleness of data that could be returned when the table (or stale MV) is queried. Staleness encoded as a string encoding of sql IntervalValue type.',
            ),
          ),
        ),
        model: v.optional(v.pipe(ModelDefinitionSchema, v.description('Deprecated.'))),
        numActiveLogicalBytes: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Number of logical bytes that are less than 90 days old.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        numActivePhysicalBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Number of physical bytes less than 90 days old. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The size of this table in logical bytes, excluding any data in the streaming buffer.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numLongTermBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The number of logical bytes in the table that are considered "long-term storage".',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numLongTermLogicalBytes: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Number of logical bytes that are more than 90 days old.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        numLongTermPhysicalBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Number of physical bytes more than 90 days old. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numPartitions: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The number of partitions present in the table or materialized view. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numPhysicalBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The physical size of this table in bytes. This includes storage used for time travel.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numRows: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The number of rows of data in this table, excluding any data in the streaming buffer.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numTimeTravelPhysicalBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Number of physical bytes used by time travel storage (deleted or changed data). This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numTotalLogicalBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Total number of logical bytes in the table or materialized view.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numTotalPhysicalBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The physical size of this table in bytes. This also includes storage used for time travel. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        rangePartitioning: v.optional(
          v.pipe(
            RangePartitioningSchema,
            v.description('If specified, configures range partitioning for this table.'),
          ),
        ),
        replicas: v.optional(
          v.pipe(
            v.array(TableReferenceSchema),
            v.description(
              'Optional. Output only. Table references of all replicas currently active on the table.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        requirePartitionFilter: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Optional. If set to true, queries over this table require a partition filter that can be used for partition elimination to be specified.',
          ),
        ),
        resourceTags: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '[Optional] The tags associated with this table. Tag keys are globally unique. See additional information on [tags](https://cloud.google.com/iam/docs/tags-access-control#definitions). An object containing a list of "key": value pairs. The key is the namespaced friendly name of the tag key, e.g. "12345/environment" where 12345 is parent id. The value is the friendly short name of the tag value, e.g. "production".',
            ),
          ),
        ),
        schema: v.optional(
          v.pipe(TableSchemaSchema, v.description('Optional. Describes the schema of this table.')),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. A URL that can be used to access this resource again.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        snapshotDefinition: v.optional(
          v.pipe(
            SnapshotDefinitionSchema,
            v.description(
              'Output only. Contains information about the snapshot. This value is set via snapshot creation.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        streamingBuffer: v.optional(
          v.pipe(
            StreamingbufferSchema,
            v.description(
              "Output only. Contains information regarding this table's streaming buffer, if one is present. This field will be absent if the table is not being streamed to or if there is no data in the streaming buffer.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        tableConstraints: v.optional(
          v.pipe(
            TableConstraintsSchema,
            v.description('Optional. Tables Primary Key and Foreign Key information'),
          ),
        ),
        tableReference: v.optional(
          v.pipe(
            TableReferenceSchema,
            v.description('Required. Reference describing the ID of this table.'),
          ),
        ),
        tableReplicationInfo: v.optional(
          v.pipe(
            TableReplicationInfoSchema,
            v.description(
              'Optional. Table replication info for table created `AS REPLICA` DDL like: `CREATE MATERIALIZED VIEW mv1 AS REPLICA OF src_mv`',
            ),
          ),
        ),
        timePartitioning: v.optional(
          v.pipe(
            TimePartitioningSchema,
            v.description('If specified, configures time-based partitioning for this table.'),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Describes the table type. The following values are supported: * `TABLE`: A normal BigQuery table. * `VIEW`: A virtual table defined by a SQL query. * `EXTERNAL`: A table that references data stored in an external storage system, such as Google Cloud Storage. * `MATERIALIZED_VIEW`: A precomputed view defined by a SQL query. * `SNAPSHOT`: An immutable BigQuery table that preserves the contents of a base table at a particular time. See additional information on [table snapshots](/bigquery/docs/table-snapshots-intro). The default value is `TABLE`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        view: v.optional(
          v.pipe(ViewDefinitionSchema, v.description('Optional. The view definition.')),
        ),
      }),
    )
    .output(TableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdDatasetsDatasetIdTablesTableId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        datasetId: v.string(),
        tableId: v.string(),
        selectedFields: v.optional(v.string()),
        view: v.optional(
          v.picklist(['TABLE_METADATA_VIEW_UNSPECIFIED', 'BASIC', 'STORAGE_STATS', 'FULL']),
        ),
      }),
    )
    .output(TableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectIdDatasetsDatasetIdTablesTableId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        datasetId: v.string(),
        tableId: v.string(),
        autodetect_schema: v.optional(v.boolean()),
        biglakeConfiguration: v.optional(
          v.pipe(
            BigLakeConfigurationSchema,
            v.description('Optional. Specifies the configuration of a BigLake managed table.'),
          ),
        ),
        cloneDefinition: v.optional(
          v.pipe(
            CloneDefinitionSchema,
            v.description(
              'Output only. Contains information about the clone. This value is set via the clone operation.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        clustering: v.optional(
          v.pipe(
            ClusteringSchema,
            v.description(
              'Clustering specification for the table. Must be specified with time-based partitioning, data in the table will be first partitioned and subsequently clustered.',
            ),
          ),
        ),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time when this table was created, in milliseconds since the epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        defaultCollation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. Defines the default collation specification of new STRING fields in the table. During table creation or update, if a STRING field is added to this table without explicit collation specified, then the table inherits the table default collation. A change to this field affects only fields added afterwards, and does not alter the existing fields. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
            ),
          ),
        ),
        defaultRoundingMode: v.optional(
          v.pipe(
            v.picklist([
              'ROUNDING_MODE_UNSPECIFIED',
              'ROUND_HALF_AWAY_FROM_ZERO',
              'ROUND_HALF_EVEN',
            ]),
            v.description(
              "Optional. Defines the default rounding mode specification of new decimal fields (NUMERIC OR BIGNUMERIC) in the table. During table creation or update, if a decimal field is added to this table without an explicit rounding mode specified, then the field inherits the table default rounding mode. Changing this field doesn't affect existing fields.",
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional. A user-friendly description of this table.')),
        ),
        encryptionConfiguration: v.optional(
          v.pipe(
            EncryptionConfigurationSchema,
            v.description('Custom encryption configuration (e.g., Cloud KMS keys).'),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. A hash of this resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        expirationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The time when this table expires, in milliseconds since the epoch. If not present, the table will persist indefinitely. Expired tables will be deleted and their storage reclaimed. The defaultTableExpirationMs property of the encapsulating dataset can be used to set a default expirationTime on newly created tables.',
            ),
          ),
        ),
        externalDataConfiguration: v.optional(
          v.pipe(
            ExternalDataConfigurationSchema,
            v.description(
              'Optional. Describes the data format, location, and other properties of a table stored outside of BigQuery. By defining these properties, the data source can then be queried as if it were a standard BigQuery table.',
            ),
          ),
        ),
        friendlyName: v.optional(
          v.pipe(v.string(), v.description('Optional. A descriptive name for this table.')),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. An opaque ID uniquely identifying the table.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'bigquery#table'),
          v.description('The type of resource ID.'),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'The labels associated with this table. You can use these to organize and group your tables. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
            ),
          ),
        ),
        lastModifiedTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time when this table was last modified, in milliseconds since the epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The geographic location where the table resides. This value is inherited from the dataset.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        materializedView: v.optional(
          v.pipe(
            MaterializedViewDefinitionSchema,
            v.description('Optional. The materialized view definition.'),
          ),
        ),
        materializedViewStatus: v.optional(
          v.pipe(
            MaterializedViewStatusSchema,
            v.description('Output only. The materialized view status.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        maxStaleness: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The maximum staleness of data that could be returned when the table (or stale MV) is queried. Staleness encoded as a string encoding of sql IntervalValue type.',
            ),
          ),
        ),
        model: v.optional(v.pipe(ModelDefinitionSchema, v.description('Deprecated.'))),
        numActiveLogicalBytes: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Number of logical bytes that are less than 90 days old.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        numActivePhysicalBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Number of physical bytes less than 90 days old. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The size of this table in logical bytes, excluding any data in the streaming buffer.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numLongTermBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The number of logical bytes in the table that are considered "long-term storage".',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numLongTermLogicalBytes: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Number of logical bytes that are more than 90 days old.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        numLongTermPhysicalBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Number of physical bytes more than 90 days old. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numPartitions: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The number of partitions present in the table or materialized view. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numPhysicalBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The physical size of this table in bytes. This includes storage used for time travel.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numRows: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The number of rows of data in this table, excluding any data in the streaming buffer.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numTimeTravelPhysicalBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Number of physical bytes used by time travel storage (deleted or changed data). This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numTotalLogicalBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Total number of logical bytes in the table or materialized view.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numTotalPhysicalBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The physical size of this table in bytes. This also includes storage used for time travel. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        rangePartitioning: v.optional(
          v.pipe(
            RangePartitioningSchema,
            v.description('If specified, configures range partitioning for this table.'),
          ),
        ),
        replicas: v.optional(
          v.pipe(
            v.array(TableReferenceSchema),
            v.description(
              'Optional. Output only. Table references of all replicas currently active on the table.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        requirePartitionFilter: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Optional. If set to true, queries over this table require a partition filter that can be used for partition elimination to be specified.',
          ),
        ),
        resourceTags: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '[Optional] The tags associated with this table. Tag keys are globally unique. See additional information on [tags](https://cloud.google.com/iam/docs/tags-access-control#definitions). An object containing a list of "key": value pairs. The key is the namespaced friendly name of the tag key, e.g. "12345/environment" where 12345 is parent id. The value is the friendly short name of the tag value, e.g. "production".',
            ),
          ),
        ),
        schema: v.optional(
          v.pipe(TableSchemaSchema, v.description('Optional. Describes the schema of this table.')),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. A URL that can be used to access this resource again.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        snapshotDefinition: v.optional(
          v.pipe(
            SnapshotDefinitionSchema,
            v.description(
              'Output only. Contains information about the snapshot. This value is set via snapshot creation.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        streamingBuffer: v.optional(
          v.pipe(
            StreamingbufferSchema,
            v.description(
              "Output only. Contains information regarding this table's streaming buffer, if one is present. This field will be absent if the table is not being streamed to or if there is no data in the streaming buffer.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        tableConstraints: v.optional(
          v.pipe(
            TableConstraintsSchema,
            v.description('Optional. Tables Primary Key and Foreign Key information'),
          ),
        ),
        tableReference: v.optional(
          v.pipe(
            TableReferenceSchema,
            v.description('Required. Reference describing the ID of this table.'),
          ),
        ),
        tableReplicationInfo: v.optional(
          v.pipe(
            TableReplicationInfoSchema,
            v.description(
              'Optional. Table replication info for table created `AS REPLICA` DDL like: `CREATE MATERIALIZED VIEW mv1 AS REPLICA OF src_mv`',
            ),
          ),
        ),
        timePartitioning: v.optional(
          v.pipe(
            TimePartitioningSchema,
            v.description('If specified, configures time-based partitioning for this table.'),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Describes the table type. The following values are supported: * `TABLE`: A normal BigQuery table. * `VIEW`: A virtual table defined by a SQL query. * `EXTERNAL`: A table that references data stored in an external storage system, such as Google Cloud Storage. * `MATERIALIZED_VIEW`: A precomputed view defined by a SQL query. * `SNAPSHOT`: An immutable BigQuery table that preserves the contents of a base table at a particular time. See additional information on [table snapshots](/bigquery/docs/table-snapshots-intro). The default value is `TABLE`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        view: v.optional(
          v.pipe(ViewDefinitionSchema, v.description('Optional. The view definition.')),
        ),
      }),
    )
    .output(TableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdDatasetsDatasetIdTablesTableId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        datasetId: v.string(),
        tableId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectIdDatasetsDatasetIdTablesTableId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        datasetId: v.string(),
        tableId: v.string(),
        autodetect_schema: v.optional(v.boolean()),
        biglakeConfiguration: v.optional(
          v.pipe(
            BigLakeConfigurationSchema,
            v.description('Optional. Specifies the configuration of a BigLake managed table.'),
          ),
        ),
        cloneDefinition: v.optional(
          v.pipe(
            CloneDefinitionSchema,
            v.description(
              'Output only. Contains information about the clone. This value is set via the clone operation.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        clustering: v.optional(
          v.pipe(
            ClusteringSchema,
            v.description(
              'Clustering specification for the table. Must be specified with time-based partitioning, data in the table will be first partitioned and subsequently clustered.',
            ),
          ),
        ),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time when this table was created, in milliseconds since the epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        defaultCollation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. Defines the default collation specification of new STRING fields in the table. During table creation or update, if a STRING field is added to this table without explicit collation specified, then the table inherits the table default collation. A change to this field affects only fields added afterwards, and does not alter the existing fields. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.",
            ),
          ),
        ),
        defaultRoundingMode: v.optional(
          v.pipe(
            v.picklist([
              'ROUNDING_MODE_UNSPECIFIED',
              'ROUND_HALF_AWAY_FROM_ZERO',
              'ROUND_HALF_EVEN',
            ]),
            v.description(
              "Optional. Defines the default rounding mode specification of new decimal fields (NUMERIC OR BIGNUMERIC) in the table. During table creation or update, if a decimal field is added to this table without an explicit rounding mode specified, then the field inherits the table default rounding mode. Changing this field doesn't affect existing fields.",
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional. A user-friendly description of this table.')),
        ),
        encryptionConfiguration: v.optional(
          v.pipe(
            EncryptionConfigurationSchema,
            v.description('Custom encryption configuration (e.g., Cloud KMS keys).'),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. A hash of this resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        expirationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The time when this table expires, in milliseconds since the epoch. If not present, the table will persist indefinitely. Expired tables will be deleted and their storage reclaimed. The defaultTableExpirationMs property of the encapsulating dataset can be used to set a default expirationTime on newly created tables.',
            ),
          ),
        ),
        externalDataConfiguration: v.optional(
          v.pipe(
            ExternalDataConfigurationSchema,
            v.description(
              'Optional. Describes the data format, location, and other properties of a table stored outside of BigQuery. By defining these properties, the data source can then be queried as if it were a standard BigQuery table.',
            ),
          ),
        ),
        friendlyName: v.optional(
          v.pipe(v.string(), v.description('Optional. A descriptive name for this table.')),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. An opaque ID uniquely identifying the table.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'bigquery#table'),
          v.description('The type of resource ID.'),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'The labels associated with this table. You can use these to organize and group your tables. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter and each label in the list must have a different key.',
            ),
          ),
        ),
        lastModifiedTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time when this table was last modified, in milliseconds since the epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The geographic location where the table resides. This value is inherited from the dataset.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        materializedView: v.optional(
          v.pipe(
            MaterializedViewDefinitionSchema,
            v.description('Optional. The materialized view definition.'),
          ),
        ),
        materializedViewStatus: v.optional(
          v.pipe(
            MaterializedViewStatusSchema,
            v.description('Output only. The materialized view status.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        maxStaleness: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The maximum staleness of data that could be returned when the table (or stale MV) is queried. Staleness encoded as a string encoding of sql IntervalValue type.',
            ),
          ),
        ),
        model: v.optional(v.pipe(ModelDefinitionSchema, v.description('Deprecated.'))),
        numActiveLogicalBytes: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Number of logical bytes that are less than 90 days old.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        numActivePhysicalBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Number of physical bytes less than 90 days old. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The size of this table in logical bytes, excluding any data in the streaming buffer.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numLongTermBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The number of logical bytes in the table that are considered "long-term storage".',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numLongTermLogicalBytes: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Number of logical bytes that are more than 90 days old.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        numLongTermPhysicalBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Number of physical bytes more than 90 days old. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numPartitions: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The number of partitions present in the table or materialized view. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numPhysicalBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The physical size of this table in bytes. This includes storage used for time travel.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numRows: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The number of rows of data in this table, excluding any data in the streaming buffer.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numTimeTravelPhysicalBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Number of physical bytes used by time travel storage (deleted or changed data). This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numTotalLogicalBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Total number of logical bytes in the table or materialized view.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        numTotalPhysicalBytes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The physical size of this table in bytes. This also includes storage used for time travel. This data is not kept in real time, and might be delayed by a few seconds to a few minutes.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        rangePartitioning: v.optional(
          v.pipe(
            RangePartitioningSchema,
            v.description('If specified, configures range partitioning for this table.'),
          ),
        ),
        replicas: v.optional(
          v.pipe(
            v.array(TableReferenceSchema),
            v.description(
              'Optional. Output only. Table references of all replicas currently active on the table.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        requirePartitionFilter: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Optional. If set to true, queries over this table require a partition filter that can be used for partition elimination to be specified.',
          ),
        ),
        resourceTags: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '[Optional] The tags associated with this table. Tag keys are globally unique. See additional information on [tags](https://cloud.google.com/iam/docs/tags-access-control#definitions). An object containing a list of "key": value pairs. The key is the namespaced friendly name of the tag key, e.g. "12345/environment" where 12345 is parent id. The value is the friendly short name of the tag value, e.g. "production".',
            ),
          ),
        ),
        schema: v.optional(
          v.pipe(TableSchemaSchema, v.description('Optional. Describes the schema of this table.')),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. A URL that can be used to access this resource again.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        snapshotDefinition: v.optional(
          v.pipe(
            SnapshotDefinitionSchema,
            v.description(
              'Output only. Contains information about the snapshot. This value is set via snapshot creation.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        streamingBuffer: v.optional(
          v.pipe(
            StreamingbufferSchema,
            v.description(
              "Output only. Contains information regarding this table's streaming buffer, if one is present. This field will be absent if the table is not being streamed to or if there is no data in the streaming buffer.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        tableConstraints: v.optional(
          v.pipe(
            TableConstraintsSchema,
            v.description('Optional. Tables Primary Key and Foreign Key information'),
          ),
        ),
        tableReference: v.optional(
          v.pipe(
            TableReferenceSchema,
            v.description('Required. Reference describing the ID of this table.'),
          ),
        ),
        tableReplicationInfo: v.optional(
          v.pipe(
            TableReplicationInfoSchema,
            v.description(
              'Optional. Table replication info for table created `AS REPLICA` DDL like: `CREATE MATERIALIZED VIEW mv1 AS REPLICA OF src_mv`',
            ),
          ),
        ),
        timePartitioning: v.optional(
          v.pipe(
            TimePartitioningSchema,
            v.description('If specified, configures time-based partitioning for this table.'),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Describes the table type. The following values are supported: * `TABLE`: A normal BigQuery table. * `VIEW`: A virtual table defined by a SQL query. * `EXTERNAL`: A table that references data stored in an external storage system, such as Google Cloud Storage. * `MATERIALIZED_VIEW`: A precomputed view defined by a SQL query. * `SNAPSHOT`: An immutable BigQuery table that preserves the contents of a base table at a particular time. See additional information on [table snapshots](/bigquery/docs/table-snapshots-intro). The default value is `TABLE`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        view: v.optional(
          v.pipe(ViewDefinitionSchema, v.description('Optional. The view definition.')),
        ),
      }),
    )
    .output(TableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdDatasetsDatasetIdTablesTableIdData: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        datasetId: v.string(),
        tableId: v.string(),
        'formatOptions.useInt64Timestamp': v.optional(v.boolean()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        selectedFields: v.optional(v.string()),
        startIndex: v.optional(v.string()),
      }),
    )
    .output(TableDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdDatasetsDatasetIdTablesTableIdInsertAll: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        datasetId: v.string(),
        tableId: v.string(),
        ignoreUnknownValues: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Accept rows that contain values that do not match the schema. The unknown values are ignored. Default is false, which treats unknown values as errors.',
            ),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'bigquery#tableDataInsertAllRequest'),
          v.description(
            'Optional. The resource type of the response. The value is not checked at the backend. Historically, it has been set to "bigquery#tableDataInsertAllRequest" but you are not required to set it.',
          ),
        ),
        rows: v.optional(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  insertId: v.pipe(
                    v.string(),
                    v.description(
                      'Insertion ID for best-effort deduplication. This feature is not recommended, and users seeking stronger insertion semantics are encouraged to use other mechanisms such as the BigQuery Write API.',
                    ),
                  ),
                  json: v.pipe(JsonObjectSchema, v.description('Data for a single row.')),
                }),
              ),
              v.description('Data for a single insertion row.'),
            ),
          ),
        ),
        skipInvalidRows: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Insert all valid rows of a request, even if invalid rows exist. The default value is false, which causes the entire request to fail if any invalid rows exist.',
            ),
          ),
        ),
        templateSuffix: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. If specified, treats the destination table as a base template, and inserts the rows into an instance table named "{destination}{templateSuffix}". BigQuery will manage creation of the instance table, using the schema of the base template table. See https://cloud.google.com/bigquery/streaming-data-into-bigquery#template-tables for considerations when working with templates tables.',
            ),
          ),
        ),
        traceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Unique request trace id. Used for debugging purposes only. It is case-sensitive, limited to up to 36 ASCII characters. A UUID is recommended.',
            ),
          ),
        ),
      }),
    )
    .output(TableDataInsertAllResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdDatasetsDatasetIdTablesTableIdRowAccessPolicies: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        datasetId: v.string(),
        tableId: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListRowAccessPoliciesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdDatasetsDatasetIdUndelete: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        datasetId: v.string(),
        deletionTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The exact time when the dataset was deleted. If not specified, it will undelete the most recently deleted version.',
            ),
          ),
        ),
      }),
    )
    .output(DatasetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdJobs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        allUsers: v.optional(v.boolean()),
        maxCreationTime: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        minCreationTime: v.optional(v.string()),
        pageToken: v.optional(v.string()),
        parentJobId: v.optional(v.string()),
        projection: v.optional(v.picklist(['full', 'minimal'])),
        stateFilter: v.optional(v.array(v.picklist(['done', 'pending', 'running']))),
      }),
    )
    .output(JobListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdJobs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
      }),
    )
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdJobsJobId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        jobId: v.string(),
        location: v.optional(v.string()),
      }),
    )
    .output(JobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdJobsJobIdCancel: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        jobId: v.string(),
        location: v.optional(v.string()),
      }),
    )
    .output(JobCancelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdJobsJobIdDelete: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        jobId: v.string(),
        location: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdQueries: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        connectionProperties: v.optional(
          v.pipe(
            v.array(ConnectionPropertySchema),
            v.description('Optional. Connection properties which can modify the query behavior.'),
          ),
        ),
        continuous: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '[Optional] Specifies whether the query should be executed as a continuous query. The default value is false.',
            ),
          ),
        ),
        createSession: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Optional. If true, creates a new session using a randomly generated session_id. If false, runs query with an existing session_id passed in ConnectionProperty, otherwise runs query in non-session mode. The session location will be set to QueryRequest.location if it is present, otherwise it's set to the default location based on existing routing logic.",
            ),
          ),
        ),
        defaultDataset: v.optional(
          v.pipe(
            DatasetReferenceSchema,
            v.description(
              "Optional. Specifies the default datasetId and projectId to assume for any unqualified table names in the query. If not set, all table names in the query string must be qualified in the format 'datasetId.tableId'.",
            ),
          ),
        ),
        dryRun: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Optional. If set to true, BigQuery doesn't run the job. Instead, if the query is valid, BigQuery returns statistics about the job such as how many bytes would be processed. If the query is invalid, an error returns. The default value is false.",
            ),
          ),
        ),
        formatOptions: v.optional(
          v.pipe(DataFormatOptionsSchema, v.description('Optional. Output format adjustments.')),
        ),
        jobCreationMode: v.optional(
          v.pipe(
            v.picklist([
              'JOB_CREATION_MODE_UNSPECIFIED',
              'JOB_CREATION_REQUIRED',
              'JOB_CREATION_OPTIONAL',
            ]),
            v.description(
              'Optional. If not set, jobs are always required. If set, the query request will follow the behavior described JobCreationMode. This feature is not yet available. Jobs will always be created.',
            ),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'bigquery#queryRequest'),
          v.description('The resource type of the request.'),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. The labels associated with this query. Labels can be used to organize and group query jobs. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label keys must start with a letter and each label in the list must have a different key.',
            ),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The geographic location where the job should run. See details at https://cloud.google.com/bigquery/docs/locations#specifying_your_location.',
            ),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
            v.description(
              'Optional. The maximum number of rows of data to return per page of results. Setting this flag to a small value such as 1000 and then paging through results might improve reliability when the query result set is large. In addition to this limit, responses are also limited to 10 MB. By default, there is no maximum row count, and only the byte limit applies.',
            ),
          ),
        ),
        maximumBytesBilled: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Limits the bytes billed for this query. Queries with bytes billed above this limit will fail (without incurring a charge). If unspecified, the project default is used.',
            ),
          ),
        ),
        parameterMode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'GoogleSQL only. Set to POSITIONAL to use positional (?) query parameters or to NAMED to use named (@myparam) query parameters in this query.',
            ),
          ),
        ),
        preserveNulls: v.optional(
          v.pipe(
            v.boolean(),
            v.description('This property is deprecated.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        query: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. A query string to execute, using Google Standard SQL or legacy SQL syntax. Example: "SELECT COUNT(f1) FROM myProjectId.myDatasetId.myTableId".',
            ),
          ),
        ),
        queryParameters: v.optional(
          v.pipe(
            v.array(QueryParameterSchema),
            v.description('Query parameters for GoogleSQL queries.'),
          ),
        ),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. A unique user provided identifier to ensure idempotent behavior for queries. Note that this is different from the job_id. It has the following properties: 1. It is case-sensitive, limited to up to 36 ASCII characters. A UUID is recommended. 2. Read only queries can ignore this token since they are nullipotent by definition. 3. For the purposes of idempotency ensured by the request_id, a request is considered duplicate of another only if they have the same request_id and are actually duplicates. When determining whether a request is a duplicate of another request, all parameters in the request that may affect the result are considered. For example, query, connection_properties, query_parameters, use_legacy_sql are parameters that affect the result and are considered when determining whether a request is a duplicate, but properties like timeout_ms don't affect the result and are thus not considered. Dry run query requests are never considered duplicate of another request. 4. When a duplicate mutating query request is detected, it returns: a. the results of the mutation if it completes successfully within the timeout. b. the running operation if it is still in progress at the end of the timeout. 5. Its lifetime is limited to 15 minutes. In other words, if two requests are sent with the same request_id, but more than 15 minutes apart, idempotency is not guaranteed.",
            ),
          ),
        ),
        timeoutMs: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
            v.description(
              'Optional. Optional: Specifies the maximum amount of time, in milliseconds, that the client is willing to wait for the query to complete. By default, this limit is 10 seconds (10,000 milliseconds). If the query is complete, the jobComplete field in the response is true. If the query has not yet completed, jobComplete is false. You can request a longer timeout period in the timeoutMs field. However, the call is not guaranteed to wait for the specified timeout; it typically returns after around 200 seconds (200,000 milliseconds), even if the query is not complete. If jobComplete is false, you can continue to wait for the query to complete by calling the getQueryResults method until the jobComplete field in the getQueryResults response is true.',
            ),
          ),
        ),
        useLegacySql: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            "Specifies whether to use BigQuery's legacy SQL dialect for this query. The default value is true. If set to false, the query will use BigQuery's GoogleSQL: https://cloud.google.com/bigquery/sql-reference/ When useLegacySql is set to false, the value of flattenResults is ignored; query will be run as if flattenResults is false.",
          ),
        ),
        useQueryCache: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Optional. Whether to look for the result in the query cache. The query cache is a best-effort cache that will be flushed whenever tables in the query are modified. The default value is true.',
          ),
        ),
      }),
    )
    .output(QueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdQueriesJobId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        jobId: v.string(),
        'formatOptions.useInt64Timestamp': v.optional(v.boolean()),
        location: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        startIndex: v.optional(v.string()),
        timeoutMs: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(GetQueryResultsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdServiceAccount: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
      }),
    )
    .output(GetServiceAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
