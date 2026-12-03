import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  BackupRunSchema,
  BackupRunsListResponseSchema,
  CloneContextSchema,
  ConnectSettingsSchema,
  DatabaseInstanceSchema,
  DatabaseSchema,
  DatabasesListResponseSchema,
  DemoteMasterContextSchema,
  DiskEncryptionConfigurationSchema,
  DiskEncryptionStatusSchema,
  ExportContextSchema,
  FailoverContextSchema,
  FlagsListResponseSchema,
  GenerateEphemeralCertResponseSchema,
  ImportContextSchema,
  InstancesListResponseSchema,
  InstancesListServerCasResponseSchema,
  IpMappingSchema,
  MySqlSyncConfigSchema,
  OnPremisesConfigurationSchema,
  OperationErrorSchema,
  OperationSchema,
  OperationsListResponseSchema,
  ReplicaConfigurationSchema,
  RescheduleSchema,
  RestoreBackupContextSchema,
  RotateServerCaContextSchema,
  SettingsSchema,
  SqlInstancesGetDiskShrinkConfigResponseSchema,
  SqlInstancesVerifyExternalSyncSettingsResponseSchema,
  SqlOutOfDiskReportSchema,
  SqlScheduledMaintenanceSchema,
  SqlServerDatabaseDetailsSchema,
  SqlServerUserDetailsSchema,
  SslCertSchema,
  SslCertsInsertResponseSchema,
  SslCertsListResponseSchema,
  TiersListResponseSchema,
  TruncateLogContextSchema,
  UserPasswordValidationPolicySchema,
  UserSchema,
  UsersListResponseSchema,
} from './components'

export const contract = {
  getSqlV1beta4Flags: oc
    .route({
      method: 'GET',
      path: '/sql/v1beta4/flags',
      tags: ['flags'],
      description: 'Lists all available database flags for Cloud SQL instances.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        databaseVersion: v.optional(v.string()),
      }),
    )
    .output(FlagsListResponseSchema),
  getSqlV1beta4ProjectsProjectInstances: oc
    .route({
      method: 'GET',
      path: '/sql/v1beta4/projects/{project}/instances',
      tags: ['instances'],
      description: 'Lists instances under a given project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(InstancesListResponseSchema),
  postSqlV1beta4ProjectsProjectInstances: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances',
      tags: ['instances'],
      description: 'Creates a new Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        availableMaintenanceVersions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Output only. List all maintenance versions applicable on the instance'),
            v.metadata({ readOnly: true }),
          ),
        ),
        backendType: v.optional(
          v.pipe(
            v.picklist(['SQL_BACKEND_TYPE_UNSPECIFIED', 'FIRST_GEN', 'SECOND_GEN', 'EXTERNAL']),
            v.description(
              'The backend type. `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
            ),
          ),
        ),
        connectionName: v.optional(
          v.pipe(
            v.string(),
            v.description('Connection name of the Cloud SQL instance used in connection strings.'),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time when the instance was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        currentDiskSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The current disk usage of the instance in bytes. This property has been deprecated. Use the "cloudsql.googleapis.com/database/disk/bytes_used" metric in Cloud Monitoring API instead. Please see [this announcement](https://groups.google.com/d/msg/google-cloud-sql-announce/I_7-F9EBhT0/BtvFtdFeAgAJ) for details.',
            ),
          ),
        ),
        databaseInstalledVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Stores the current database version running on the instance including minor version such as `MYSQL_8_0_18`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        databaseVersion: v.optional(
          v.pipe(
            v.picklist([
              'SQL_DATABASE_VERSION_UNSPECIFIED',
              'MYSQL_5_1',
              'MYSQL_5_5',
              'MYSQL_5_6',
              'MYSQL_5_7',
              'SQLSERVER_2017_STANDARD',
              'SQLSERVER_2017_ENTERPRISE',
              'SQLSERVER_2017_EXPRESS',
              'SQLSERVER_2017_WEB',
              'POSTGRES_9_6',
              'POSTGRES_10',
              'POSTGRES_11',
              'POSTGRES_12',
              'POSTGRES_13',
              'POSTGRES_14',
              'MYSQL_8_0',
              'MYSQL_8_0_18',
              'MYSQL_8_0_26',
              'MYSQL_8_0_27',
              'MYSQL_8_0_28',
              'MYSQL_8_0_29',
              'MYSQL_8_0_30',
              'MYSQL_8_0_31',
              'MYSQL_8_0_32',
              'MYSQL_8_0_33',
              'MYSQL_8_0_34',
              'MYSQL_8_0_35',
              'MYSQL_8_0_36',
              'SQLSERVER_2019_STANDARD',
              'SQLSERVER_2019_ENTERPRISE',
              'SQLSERVER_2019_EXPRESS',
              'SQLSERVER_2019_WEB',
            ]),
            v.description(
              'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation.',
            ),
          ),
        ),
        diskEncryptionConfiguration: v.optional(DiskEncryptionConfigurationSchema),
        diskEncryptionStatus: v.optional(DiskEncryptionStatusSchema),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This field is deprecated and will be removed from a future version of the API. Use the `settings.settingsVersion` field instead.',
            ),
          ),
        ),
        failoverReplica: v.optional(
          v.pipe(
            v.partial(
              v.object({
                available: v.pipe(
                  v.boolean(),
                  v.description(
                    'The availability status of the failover replica. A false status indicates that the failover replica is out of sync. The primary instance can only failover to the failover replica when the status is true.',
                  ),
                ),
                name: v.pipe(
                  v.string(),
                  v.description(
                    "The name of the failover replica. If specified at instance creation, a failover replica is created for the instance. The name doesn't include the project ID.",
                  ),
                ),
              }),
            ),
            v.description('The name and status of the failover replica.'),
          ),
        ),
        gceZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Compute Engine zone that the instance is currently serving from. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary zone. WARNING: Changing this might restart the instance.',
            ),
          ),
        ),
        instanceType: v.optional(
          v.pipe(
            v.picklist([
              'SQL_INSTANCE_TYPE_UNSPECIFIED',
              'CLOUD_SQL_INSTANCE',
              'ON_PREMISES_INSTANCE',
              'READ_REPLICA_INSTANCE',
            ]),
            v.description('The instance type.'),
          ),
        ),
        ipAddresses: v.optional(
          v.pipe(
            v.array(IpMappingSchema),
            v.description('The assigned IP addresses for the instance.'),
          ),
        ),
        ipv6Address: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The IPv6 address assigned to the instance. (Deprecated) This property was applicable only to First Generation instances.',
            ),
          ),
        ),
        kind: v.optional(v.pipe(v.string(), v.description('This is always `sql#instance`.'))),
        maintenanceVersion: v.optional(
          v.pipe(v.string(), v.description('The current software version on the instance.')),
        ),
        masterInstanceName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the instance which will act as primary in the replication setup.',
            ),
          ),
        ),
        maxDiskSize: v.optional(
          v.pipe(v.string(), v.description('The maximum disk size of the instance in bytes.')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the Cloud SQL instance. This does not include the project ID.'),
          ),
        ),
        onPremisesConfiguration: v.optional(OnPremisesConfigurationSchema),
        outOfDiskReport: v.optional(SqlOutOfDiskReportSchema),
        region: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The geographical region. Can be: * `us-central` (`FIRST_GEN` instances only) * `us-central1` (`SECOND_GEN` instances only) * `asia-east1` or `europe-west1`. Defaults to `us-central` or `us-central1` depending on the instance type. The region cannot be changed after instance creation.',
            ),
          ),
        ),
        replicaConfiguration: v.optional(ReplicaConfigurationSchema),
        replicaNames: v.optional(
          v.pipe(v.array(v.string()), v.description('The replicas of the instance.')),
        ),
        rootPassword: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Initial root password. Use only on creation. You must set root passwords before you can connect to PostgreSQL instances.',
            ),
          ),
        ),
        satisfiesPzs: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The status indicating if instance satisfiesPzs. Reserved for future use.',
            ),
          ),
        ),
        scheduledMaintenance: v.optional(SqlScheduledMaintenanceSchema),
        secondaryGceZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
            ),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('The URI of this resource.'))),
        serverCaCert: v.optional(SslCertSchema),
        serviceAccountEmailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The service account email address assigned to the instance. \\This property is read-only.',
            ),
          ),
        ),
        settings: v.optional(SettingsSchema),
        state: v.optional(
          v.pipe(
            v.picklist([
              'SQL_INSTANCE_STATE_UNSPECIFIED',
              'RUNNABLE',
              'SUSPENDED',
              'PENDING_DELETE',
              'PENDING_CREATE',
              'MAINTENANCE',
              'FAILED',
              'ONLINE_MAINTENANCE',
            ]),
            v.description('The current serving state of the Cloud SQL instance.'),
          ),
        ),
        suspensionReason: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'SQL_SUSPENSION_REASON_UNSPECIFIED',
                'BILLING_ISSUE',
                'LEGAL_ISSUE',
                'OPERATIONAL_ISSUE',
                'KMS_KEY_ISSUE',
              ]),
            ),
            v.description('If the instance state is SUSPENDED, the reason for the suspension.'),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getSqlV1beta4ProjectsProjectInstancesInstance: oc
    .route({
      method: 'GET',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}',
      tags: ['instances'],
      description: 'Retrieves a resource containing information about a Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(DatabaseInstanceSchema),
  putSqlV1beta4ProjectsProjectInstancesInstance: oc
    .route({
      method: 'PUT',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}',
      tags: ['instances'],
      description:
        'Updates settings of a Cloud SQL instance. Using this operation might cause your instance to restart.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        availableMaintenanceVersions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Output only. List all maintenance versions applicable on the instance'),
            v.metadata({ readOnly: true }),
          ),
        ),
        backendType: v.optional(
          v.pipe(
            v.picklist(['SQL_BACKEND_TYPE_UNSPECIFIED', 'FIRST_GEN', 'SECOND_GEN', 'EXTERNAL']),
            v.description(
              'The backend type. `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
            ),
          ),
        ),
        connectionName: v.optional(
          v.pipe(
            v.string(),
            v.description('Connection name of the Cloud SQL instance used in connection strings.'),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time when the instance was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        currentDiskSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The current disk usage of the instance in bytes. This property has been deprecated. Use the "cloudsql.googleapis.com/database/disk/bytes_used" metric in Cloud Monitoring API instead. Please see [this announcement](https://groups.google.com/d/msg/google-cloud-sql-announce/I_7-F9EBhT0/BtvFtdFeAgAJ) for details.',
            ),
          ),
        ),
        databaseInstalledVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Stores the current database version running on the instance including minor version such as `MYSQL_8_0_18`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        databaseVersion: v.optional(
          v.pipe(
            v.picklist([
              'SQL_DATABASE_VERSION_UNSPECIFIED',
              'MYSQL_5_1',
              'MYSQL_5_5',
              'MYSQL_5_6',
              'MYSQL_5_7',
              'SQLSERVER_2017_STANDARD',
              'SQLSERVER_2017_ENTERPRISE',
              'SQLSERVER_2017_EXPRESS',
              'SQLSERVER_2017_WEB',
              'POSTGRES_9_6',
              'POSTGRES_10',
              'POSTGRES_11',
              'POSTGRES_12',
              'POSTGRES_13',
              'POSTGRES_14',
              'MYSQL_8_0',
              'MYSQL_8_0_18',
              'MYSQL_8_0_26',
              'MYSQL_8_0_27',
              'MYSQL_8_0_28',
              'MYSQL_8_0_29',
              'MYSQL_8_0_30',
              'MYSQL_8_0_31',
              'MYSQL_8_0_32',
              'MYSQL_8_0_33',
              'MYSQL_8_0_34',
              'MYSQL_8_0_35',
              'MYSQL_8_0_36',
              'SQLSERVER_2019_STANDARD',
              'SQLSERVER_2019_ENTERPRISE',
              'SQLSERVER_2019_EXPRESS',
              'SQLSERVER_2019_WEB',
            ]),
            v.description(
              'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation.',
            ),
          ),
        ),
        diskEncryptionConfiguration: v.optional(DiskEncryptionConfigurationSchema),
        diskEncryptionStatus: v.optional(DiskEncryptionStatusSchema),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This field is deprecated and will be removed from a future version of the API. Use the `settings.settingsVersion` field instead.',
            ),
          ),
        ),
        failoverReplica: v.optional(
          v.pipe(
            v.partial(
              v.object({
                available: v.pipe(
                  v.boolean(),
                  v.description(
                    'The availability status of the failover replica. A false status indicates that the failover replica is out of sync. The primary instance can only failover to the failover replica when the status is true.',
                  ),
                ),
                name: v.pipe(
                  v.string(),
                  v.description(
                    "The name of the failover replica. If specified at instance creation, a failover replica is created for the instance. The name doesn't include the project ID.",
                  ),
                ),
              }),
            ),
            v.description('The name and status of the failover replica.'),
          ),
        ),
        gceZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Compute Engine zone that the instance is currently serving from. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary zone. WARNING: Changing this might restart the instance.',
            ),
          ),
        ),
        instanceType: v.optional(
          v.pipe(
            v.picklist([
              'SQL_INSTANCE_TYPE_UNSPECIFIED',
              'CLOUD_SQL_INSTANCE',
              'ON_PREMISES_INSTANCE',
              'READ_REPLICA_INSTANCE',
            ]),
            v.description('The instance type.'),
          ),
        ),
        ipAddresses: v.optional(
          v.pipe(
            v.array(IpMappingSchema),
            v.description('The assigned IP addresses for the instance.'),
          ),
        ),
        ipv6Address: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The IPv6 address assigned to the instance. (Deprecated) This property was applicable only to First Generation instances.',
            ),
          ),
        ),
        kind: v.optional(v.pipe(v.string(), v.description('This is always `sql#instance`.'))),
        maintenanceVersion: v.optional(
          v.pipe(v.string(), v.description('The current software version on the instance.')),
        ),
        masterInstanceName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the instance which will act as primary in the replication setup.',
            ),
          ),
        ),
        maxDiskSize: v.optional(
          v.pipe(v.string(), v.description('The maximum disk size of the instance in bytes.')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the Cloud SQL instance. This does not include the project ID.'),
          ),
        ),
        onPremisesConfiguration: v.optional(OnPremisesConfigurationSchema),
        outOfDiskReport: v.optional(SqlOutOfDiskReportSchema),
        region: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The geographical region. Can be: * `us-central` (`FIRST_GEN` instances only) * `us-central1` (`SECOND_GEN` instances only) * `asia-east1` or `europe-west1`. Defaults to `us-central` or `us-central1` depending on the instance type. The region cannot be changed after instance creation.',
            ),
          ),
        ),
        replicaConfiguration: v.optional(ReplicaConfigurationSchema),
        replicaNames: v.optional(
          v.pipe(v.array(v.string()), v.description('The replicas of the instance.')),
        ),
        rootPassword: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Initial root password. Use only on creation. You must set root passwords before you can connect to PostgreSQL instances.',
            ),
          ),
        ),
        satisfiesPzs: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The status indicating if instance satisfiesPzs. Reserved for future use.',
            ),
          ),
        ),
        scheduledMaintenance: v.optional(SqlScheduledMaintenanceSchema),
        secondaryGceZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
            ),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('The URI of this resource.'))),
        serverCaCert: v.optional(SslCertSchema),
        serviceAccountEmailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The service account email address assigned to the instance. \\This property is read-only.',
            ),
          ),
        ),
        settings: v.optional(SettingsSchema),
        state: v.optional(
          v.pipe(
            v.picklist([
              'SQL_INSTANCE_STATE_UNSPECIFIED',
              'RUNNABLE',
              'SUSPENDED',
              'PENDING_DELETE',
              'PENDING_CREATE',
              'MAINTENANCE',
              'FAILED',
              'ONLINE_MAINTENANCE',
            ]),
            v.description('The current serving state of the Cloud SQL instance.'),
          ),
        ),
        suspensionReason: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'SQL_SUSPENSION_REASON_UNSPECIFIED',
                'BILLING_ISSUE',
                'LEGAL_ISSUE',
                'OPERATIONAL_ISSUE',
                'KMS_KEY_ISSUE',
              ]),
            ),
            v.description('If the instance state is SUSPENDED, the reason for the suspension.'),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  deleteSqlV1beta4ProjectsProjectInstancesInstance: oc
    .route({
      method: 'DELETE',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}',
      tags: ['instances'],
      description: 'Deletes a Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  patchSqlV1beta4ProjectsProjectInstancesInstance: oc
    .route({
      method: 'PATCH',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}',
      tags: ['instances'],
      description:
        'Partially updates settings of a Cloud SQL instance by merging the request with the current configuration. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        availableMaintenanceVersions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Output only. List all maintenance versions applicable on the instance'),
            v.metadata({ readOnly: true }),
          ),
        ),
        backendType: v.optional(
          v.pipe(
            v.picklist(['SQL_BACKEND_TYPE_UNSPECIFIED', 'FIRST_GEN', 'SECOND_GEN', 'EXTERNAL']),
            v.description(
              'The backend type. `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
            ),
          ),
        ),
        connectionName: v.optional(
          v.pipe(
            v.string(),
            v.description('Connection name of the Cloud SQL instance used in connection strings.'),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time when the instance was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        currentDiskSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The current disk usage of the instance in bytes. This property has been deprecated. Use the "cloudsql.googleapis.com/database/disk/bytes_used" metric in Cloud Monitoring API instead. Please see [this announcement](https://groups.google.com/d/msg/google-cloud-sql-announce/I_7-F9EBhT0/BtvFtdFeAgAJ) for details.',
            ),
          ),
        ),
        databaseInstalledVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Stores the current database version running on the instance including minor version such as `MYSQL_8_0_18`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        databaseVersion: v.optional(
          v.pipe(
            v.picklist([
              'SQL_DATABASE_VERSION_UNSPECIFIED',
              'MYSQL_5_1',
              'MYSQL_5_5',
              'MYSQL_5_6',
              'MYSQL_5_7',
              'SQLSERVER_2017_STANDARD',
              'SQLSERVER_2017_ENTERPRISE',
              'SQLSERVER_2017_EXPRESS',
              'SQLSERVER_2017_WEB',
              'POSTGRES_9_6',
              'POSTGRES_10',
              'POSTGRES_11',
              'POSTGRES_12',
              'POSTGRES_13',
              'POSTGRES_14',
              'MYSQL_8_0',
              'MYSQL_8_0_18',
              'MYSQL_8_0_26',
              'MYSQL_8_0_27',
              'MYSQL_8_0_28',
              'MYSQL_8_0_29',
              'MYSQL_8_0_30',
              'MYSQL_8_0_31',
              'MYSQL_8_0_32',
              'MYSQL_8_0_33',
              'MYSQL_8_0_34',
              'MYSQL_8_0_35',
              'MYSQL_8_0_36',
              'SQLSERVER_2019_STANDARD',
              'SQLSERVER_2019_ENTERPRISE',
              'SQLSERVER_2019_EXPRESS',
              'SQLSERVER_2019_WEB',
            ]),
            v.description(
              'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation.',
            ),
          ),
        ),
        diskEncryptionConfiguration: v.optional(DiskEncryptionConfigurationSchema),
        diskEncryptionStatus: v.optional(DiskEncryptionStatusSchema),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This field is deprecated and will be removed from a future version of the API. Use the `settings.settingsVersion` field instead.',
            ),
          ),
        ),
        failoverReplica: v.optional(
          v.pipe(
            v.partial(
              v.object({
                available: v.pipe(
                  v.boolean(),
                  v.description(
                    'The availability status of the failover replica. A false status indicates that the failover replica is out of sync. The primary instance can only failover to the failover replica when the status is true.',
                  ),
                ),
                name: v.pipe(
                  v.string(),
                  v.description(
                    "The name of the failover replica. If specified at instance creation, a failover replica is created for the instance. The name doesn't include the project ID.",
                  ),
                ),
              }),
            ),
            v.description('The name and status of the failover replica.'),
          ),
        ),
        gceZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Compute Engine zone that the instance is currently serving from. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary zone. WARNING: Changing this might restart the instance.',
            ),
          ),
        ),
        instanceType: v.optional(
          v.pipe(
            v.picklist([
              'SQL_INSTANCE_TYPE_UNSPECIFIED',
              'CLOUD_SQL_INSTANCE',
              'ON_PREMISES_INSTANCE',
              'READ_REPLICA_INSTANCE',
            ]),
            v.description('The instance type.'),
          ),
        ),
        ipAddresses: v.optional(
          v.pipe(
            v.array(IpMappingSchema),
            v.description('The assigned IP addresses for the instance.'),
          ),
        ),
        ipv6Address: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The IPv6 address assigned to the instance. (Deprecated) This property was applicable only to First Generation instances.',
            ),
          ),
        ),
        kind: v.optional(v.pipe(v.string(), v.description('This is always `sql#instance`.'))),
        maintenanceVersion: v.optional(
          v.pipe(v.string(), v.description('The current software version on the instance.')),
        ),
        masterInstanceName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the instance which will act as primary in the replication setup.',
            ),
          ),
        ),
        maxDiskSize: v.optional(
          v.pipe(v.string(), v.description('The maximum disk size of the instance in bytes.')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the Cloud SQL instance. This does not include the project ID.'),
          ),
        ),
        onPremisesConfiguration: v.optional(OnPremisesConfigurationSchema),
        outOfDiskReport: v.optional(SqlOutOfDiskReportSchema),
        region: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The geographical region. Can be: * `us-central` (`FIRST_GEN` instances only) * `us-central1` (`SECOND_GEN` instances only) * `asia-east1` or `europe-west1`. Defaults to `us-central` or `us-central1` depending on the instance type. The region cannot be changed after instance creation.',
            ),
          ),
        ),
        replicaConfiguration: v.optional(ReplicaConfigurationSchema),
        replicaNames: v.optional(
          v.pipe(v.array(v.string()), v.description('The replicas of the instance.')),
        ),
        rootPassword: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Initial root password. Use only on creation. You must set root passwords before you can connect to PostgreSQL instances.',
            ),
          ),
        ),
        satisfiesPzs: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The status indicating if instance satisfiesPzs. Reserved for future use.',
            ),
          ),
        ),
        scheduledMaintenance: v.optional(SqlScheduledMaintenanceSchema),
        secondaryGceZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
            ),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('The URI of this resource.'))),
        serverCaCert: v.optional(SslCertSchema),
        serviceAccountEmailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The service account email address assigned to the instance. \\This property is read-only.',
            ),
          ),
        ),
        settings: v.optional(SettingsSchema),
        state: v.optional(
          v.pipe(
            v.picklist([
              'SQL_INSTANCE_STATE_UNSPECIFIED',
              'RUNNABLE',
              'SUSPENDED',
              'PENDING_DELETE',
              'PENDING_CREATE',
              'MAINTENANCE',
              'FAILED',
              'ONLINE_MAINTENANCE',
            ]),
            v.description('The current serving state of the Cloud SQL instance.'),
          ),
        ),
        suspensionReason: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'SQL_SUSPENSION_REASON_UNSPECIFIED',
                'BILLING_ISSUE',
                'LEGAL_ISSUE',
                'OPERATIONAL_ISSUE',
                'KMS_KEY_ISSUE',
              ]),
            ),
            v.description('If the instance state is SUSPENDED, the reason for the suspension.'),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  postSqlV1beta4ProjectsProjectInstancesInstanceAddServerCa: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/addServerCa',
      tags: ['instances'],
      description:
        'Add a new trusted Certificate Authority (CA) version for the specified instance. Required to prepare for a certificate rotation. If a CA version was previously added but never used in a certificate rotation, this operation replaces that version. There cannot be more than one CA version waiting to be rotated in.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  getSqlV1beta4ProjectsProjectInstancesInstanceBackupRuns: oc
    .route({
      method: 'GET',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/backupRuns',
      tags: ['backupRuns'],
      description:
        'Lists all backup runs associated with the project or a given instance and configuration in the reverse chronological order of the backup initiation time.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(BackupRunsListResponseSchema),
  postSqlV1beta4ProjectsProjectInstancesInstanceBackupRuns: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/backupRuns',
      tags: ['backupRuns'],
      description: 'Creates a new backup run on demand.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        backupKind: v.optional(
          v.pipe(
            v.picklist(['SQL_BACKUP_KIND_UNSPECIFIED', 'SNAPSHOT', 'PHYSICAL']),
            v.description('Specifies the kind of backup, PHYSICAL or DEFAULT_SNAPSHOT.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of this run, only applicable to on-demand backups.'),
          ),
        ),
        diskEncryptionConfiguration: v.optional(DiskEncryptionConfigurationSchema),
        diskEncryptionStatus: v.optional(DiskEncryptionStatusSchema),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time the backup operation completed in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
            ),
          ),
        ),
        enqueuedTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time the run was enqueued in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
            ),
          ),
        ),
        error: v.optional(OperationErrorSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identifier for this backup run. Unique only for a specific Cloud SQL instance.',
            ),
          ),
        ),
        kind: v.optional(v.pipe(v.string(), v.description('This is always `sql#backupRun`.'))),
        location: v.optional(v.pipe(v.string(), v.description('Location of the backups.'))),
        selfLink: v.optional(v.pipe(v.string(), v.description('The URI of this resource.'))),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time the backup operation actually started in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist([
              'SQL_BACKUP_RUN_STATUS_UNSPECIFIED',
              'ENQUEUED',
              'OVERDUE',
              'RUNNING',
              'FAILED',
              'SUCCESSFUL',
              'SKIPPED',
              'DELETION_PENDING',
              'DELETION_FAILED',
              'DELETED',
            ]),
            v.description('The status of this run.'),
          ),
        ),
        timeZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Backup time zone to prevent restores to an instance with a different time zone. Now relevant only for SQL Server.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['SQL_BACKUP_RUN_TYPE_UNSPECIFIED', 'AUTOMATED', 'ON_DEMAND']),
            v.description(
              'The type of this run; can be either "AUTOMATED" or "ON_DEMAND" or "FINAL". This field defaults to "ON_DEMAND" and is ignored, when specified for insert requests.',
            ),
          ),
        ),
        windowStartTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The start time of the backup window during which this the backup was attempted in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsId: oc
    .route({
      method: 'GET',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/backupRuns/{id}',
      tags: ['backupRuns'],
      description: 'Retrieves a resource containing information about a backup run.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        id: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(BackupRunSchema),
  deleteSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsId: oc
    .route({
      method: 'DELETE',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/backupRuns/{id}',
      tags: ['backupRuns'],
      description: 'Deletes the backup taken by a backup run.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        id: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  postSqlV1beta4ProjectsProjectInstancesInstanceClone: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/clone',
      tags: ['instances'],
      description:
        'Creates a Cloud SQL instance as a clone of the source instance. Using this operation might cause your instance to restart.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        cloneContext: v.optional(CloneContextSchema),
      }),
    )
    .output(OperationSchema),
  getSqlV1beta4ProjectsProjectInstancesInstanceConnectSettings: oc
    .route({
      method: 'GET',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/connectSettings',
      tags: ['connect'],
      description: 'Retrieves connect settings about a Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        readTime: v.optional(v.string()),
      }),
    )
    .output(ConnectSettingsSchema),
  postSqlV1beta4ProjectsProjectInstancesInstanceCreateEphemeral: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/createEphemeral',
      tags: ['sslCerts'],
      description:
        'Generates a short-lived X509 certificate containing the provided public key and signed by a private key specific to the target instance. Users may use the certificate to authenticate as themselves when connecting to the database.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        public_key: v.optional(
          v.pipe(
            v.string(),
            v.description('PEM encoded public key to include in the signed certificate.'),
          ),
        ),
      }),
    )
    .output(SslCertSchema),
  getSqlV1beta4ProjectsProjectInstancesInstanceDatabases: oc
    .route({
      method: 'GET',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/databases',
      tags: ['databases'],
      description: 'Lists databases in the specified Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(DatabasesListResponseSchema),
  postSqlV1beta4ProjectsProjectInstancesInstanceDatabases: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/databases',
      tags: ['databases'],
      description:
        'Inserts a resource containing information about a database inside a Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        charset: v.optional(v.pipe(v.string(), v.description('The Cloud SQL charset value.'))),
        collation: v.optional(v.pipe(v.string(), v.description('The Cloud SQL collation value.'))),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This field is deprecated and will be removed from a future version of the API.',
            ),
          ),
        ),
        kind: v.optional(v.pipe(v.string(), v.description('This is always `sql#database`.'))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.',
            ),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('The URI of this resource.'))),
        sqlserverDatabaseDetails: v.optional(SqlServerDatabaseDetailsSchema),
      }),
    )
    .output(OperationSchema),
  getSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabase: oc
    .route({
      method: 'GET',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/databases/{database}',
      tags: ['databases'],
      description:
        'Retrieves a resource containing information about a database inside a Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        database: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(DatabaseSchema),
  putSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabase: oc
    .route({
      method: 'PUT',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/databases/{database}',
      tags: ['databases'],
      description:
        'Updates a resource containing information about a database inside a Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        database: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        charset: v.optional(v.pipe(v.string(), v.description('The Cloud SQL charset value.'))),
        collation: v.optional(v.pipe(v.string(), v.description('The Cloud SQL collation value.'))),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This field is deprecated and will be removed from a future version of the API.',
            ),
          ),
        ),
        kind: v.optional(v.pipe(v.string(), v.description('This is always `sql#database`.'))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.',
            ),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('The URI of this resource.'))),
        sqlserverDatabaseDetails: v.optional(SqlServerDatabaseDetailsSchema),
      }),
    )
    .output(OperationSchema),
  deleteSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabase: oc
    .route({
      method: 'DELETE',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/databases/{database}',
      tags: ['databases'],
      description: 'Deletes a database from a Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        database: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  patchSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabase: oc
    .route({
      method: 'PATCH',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/databases/{database}',
      tags: ['databases'],
      description:
        'Partially updates a resource containing information about a database inside a Cloud SQL instance. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        database: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        charset: v.optional(v.pipe(v.string(), v.description('The Cloud SQL charset value.'))),
        collation: v.optional(v.pipe(v.string(), v.description('The Cloud SQL collation value.'))),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This field is deprecated and will be removed from a future version of the API.',
            ),
          ),
        ),
        kind: v.optional(v.pipe(v.string(), v.description('This is always `sql#database`.'))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.',
            ),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('The URI of this resource.'))),
        sqlserverDatabaseDetails: v.optional(SqlServerDatabaseDetailsSchema),
      }),
    )
    .output(OperationSchema),
  postSqlV1beta4ProjectsProjectInstancesInstanceDemoteMaster: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/demoteMaster',
      tags: ['instances'],
      description:
        'Demotes the stand-alone instance to be a Cloud SQL read replica for an external database server.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        demoteMasterContext: v.optional(DemoteMasterContextSchema),
      }),
    )
    .output(OperationSchema),
  postSqlV1beta4ProjectsProjectInstancesInstanceExport: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/export',
      tags: ['instances'],
      description:
        'Exports data from a Cloud SQL instance to a Cloud Storage bucket as a SQL dump or CSV file.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        exportContext: v.optional(ExportContextSchema),
      }),
    )
    .output(OperationSchema),
  postSqlV1beta4ProjectsProjectInstancesInstanceFailover: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/failover',
      tags: ['instances'],
      description:
        'Initiates a manual failover of a high availability (HA) primary instance to a standby instance, which becomes the primary instance. Users are then rerouted to the new primary. For more information, see the [Overview of high availability](https://cloud.google.com/sql/docs/mysql/high-availability) page in the Cloud SQL documentation. If using Legacy HA (MySQL only), this causes the instance to failover to its failover replica instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        failoverContext: v.optional(FailoverContextSchema),
      }),
    )
    .output(OperationSchema),
  getSqlV1beta4ProjectsProjectInstancesInstanceGetDiskShrinkConfig: oc
    .route({
      method: 'GET',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/getDiskShrinkConfig',
      tags: ['projects'],
      description: 'Get Disk Shrink Config for a given instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(SqlInstancesGetDiskShrinkConfigResponseSchema),
  postSqlV1beta4ProjectsProjectInstancesInstanceImport: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/import',
      tags: ['instances'],
      description:
        'Imports data into a Cloud SQL instance from a SQL dump or CSV file in Cloud Storage.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        importContext: v.optional(ImportContextSchema),
      }),
    )
    .output(OperationSchema),
  getSqlV1beta4ProjectsProjectInstancesInstanceListServerCas: oc
    .route({
      method: 'GET',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/listServerCas',
      tags: ['instances'],
      description:
        'Lists all of the trusted Certificate Authorities (CAs) for the specified instance. There can be up to three CAs listed: the CA that was used to sign the certificate that is currently in use, a CA that has been added but not yet used to sign a certificate, and a CA used to sign a certificate that has previously rotated out.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(InstancesListServerCasResponseSchema),
  postSqlV1beta4ProjectsProjectInstancesInstancePerformDiskShrink: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/performDiskShrink',
      tags: ['projects'],
      description: 'Perform Disk Shrink on primary instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        targetSizeGb: v.optional(
          v.pipe(v.string(), v.description('The target disk shrink size in GigaBytes.')),
        ),
      }),
    )
    .output(OperationSchema),
  postSqlV1beta4ProjectsProjectInstancesInstancePromoteReplica: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/promoteReplica',
      tags: ['instances'],
      description:
        'Promotes the read replica instance to be a stand-alone Cloud SQL instance. Using this operation might cause your instance to restart.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  postSqlV1beta4ProjectsProjectInstancesInstanceRescheduleMaintenance: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/rescheduleMaintenance',
      tags: ['projects'],
      description: 'Reschedules the maintenance on the given instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        reschedule: v.optional(RescheduleSchema),
      }),
    )
    .output(OperationSchema),
  postSqlV1beta4ProjectsProjectInstancesInstanceResetReplicaSize: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/resetReplicaSize',
      tags: ['projects'],
      description: 'Reset Replica Size to primary instance disk size.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  postSqlV1beta4ProjectsProjectInstancesInstanceResetSslConfig: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/resetSslConfig',
      tags: ['instances'],
      description:
        'Deletes all client certificates and generates a new server SSL certificate for the instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  postSqlV1beta4ProjectsProjectInstancesInstanceRestart: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/restart',
      tags: ['instances'],
      description: 'Restarts a Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  postSqlV1beta4ProjectsProjectInstancesInstanceRestoreBackup: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/restoreBackup',
      tags: ['instances'],
      description:
        'Restores a backup of a Cloud SQL instance. Using this operation might cause your instance to restart.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        restoreBackupContext: v.optional(RestoreBackupContextSchema),
      }),
    )
    .output(OperationSchema),
  postSqlV1beta4ProjectsProjectInstancesInstanceRotateServerCa: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/rotateServerCa',
      tags: ['instances'],
      description:
        'Rotates the server certificate to one signed by the Certificate Authority (CA) version previously added with the addServerCA method.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        rotateServerCaContext: v.optional(RotateServerCaContextSchema),
      }),
    )
    .output(OperationSchema),
  getSqlV1beta4ProjectsProjectInstancesInstanceSslCerts: oc
    .route({
      method: 'GET',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/sslCerts',
      tags: ['sslCerts'],
      description: 'Lists all of the current SSL certificates for the instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(SslCertsListResponseSchema),
  postSqlV1beta4ProjectsProjectInstancesInstanceSslCerts: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/sslCerts',
      tags: ['sslCerts'],
      description:
        'Creates an SSL certificate and returns it along with the private key and server certificate authority. The new certificate will not be usable until the instance is restarted.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        commonName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User supplied name. Must be a distinct name from the other certificates for this instance.',
            ),
          ),
        ),
      }),
    )
    .output(SslCertsInsertResponseSchema),
  getSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint: oc
    .route({
      method: 'GET',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/sslCerts/{sha1Fingerprint}',
      tags: ['sslCerts'],
      description:
        'Retrieves a particular SSL certificate. Does not include the private key (required for usage). The private key must be saved from the response to initial creation.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        sha1Fingerprint: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(SslCertSchema),
  deleteSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint: oc
    .route({
      method: 'DELETE',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/sslCerts/{sha1Fingerprint}',
      tags: ['sslCerts'],
      description:
        'Deletes the SSL certificate. For First Generation instances, the certificate remains valid until the instance is restarted.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        sha1Fingerprint: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  postSqlV1beta4ProjectsProjectInstancesInstanceStartExternalSync: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/startExternalSync',
      tags: ['projects'],
      description: 'Start External primary instance migration.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        mysqlSyncConfig: v.optional(MySqlSyncConfigSchema),
        skipVerification: v.optional(
          v.pipe(v.boolean(), v.description('Whether to skip the verification step (VESS).')),
        ),
        syncMode: v.optional(
          v.pipe(
            v.picklist(['EXTERNAL_SYNC_MODE_UNSPECIFIED', 'ONLINE', 'OFFLINE']),
            v.description('External sync mode.'),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  postSqlV1beta4ProjectsProjectInstancesInstanceStartReplica: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/startReplica',
      tags: ['instances'],
      description: 'Starts the replication in the read replica instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  postSqlV1beta4ProjectsProjectInstancesInstanceStopReplica: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/stopReplica',
      tags: ['instances'],
      description: 'Stops the replication in the read replica instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  postSqlV1beta4ProjectsProjectInstancesInstanceTruncateLog: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/truncateLog',
      tags: ['instances'],
      description: 'Truncate MySQL general and slow query log tables MySQL only.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        truncateLogContext: v.optional(TruncateLogContextSchema),
      }),
    )
    .output(OperationSchema),
  getSqlV1beta4ProjectsProjectInstancesInstanceUsers: oc
    .route({
      method: 'GET',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/users',
      tags: ['users'],
      description: 'Lists users in the specified Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(UsersListResponseSchema),
  postSqlV1beta4ProjectsProjectInstancesInstanceUsers: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/users',
      tags: ['users'],
      description: 'Creates a new user in a Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        dualPasswordType: v.optional(
          v.pipe(
            v.picklist([
              'DUAL_PASSWORD_TYPE_UNSPECIFIED',
              'NO_MODIFY_DUAL_PASSWORD',
              'NO_DUAL_PASSWORD',
              'DUAL_PASSWORD',
            ]),
            v.description('Dual password status for the user.'),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This field is deprecated and will be removed from a future version of the API.',
            ),
          ),
        ),
        host: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. The host from which the user can connect. For `insert` operations, host defaults to an empty string. For `update` operations, host is specified as part of the request URL. The host name cannot be updated after insertion. For a MySQL instance, it's required; for a PostgreSQL or SQL Server instance, it's optional.",
            ),
          ),
        ),
        kind: v.optional(v.pipe(v.string(), v.description('This is always `sql#user`.'))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the user in the Cloud SQL instance. Can be omitted for `update` because it is already specified in the URL.',
            ),
          ),
        ),
        password: v.optional(v.pipe(v.string(), v.description('The password for the user.'))),
        passwordPolicy: v.optional(UserPasswordValidationPolicySchema),
        sqlserverUserDetails: v.optional(SqlServerUserDetailsSchema),
        type: v.optional(
          v.pipe(
            v.picklist(['BUILT_IN', 'CLOUD_IAM_USER', 'CLOUD_IAM_SERVICE_ACCOUNT']),
            v.description(
              "The user type. It determines the method to authenticate the user during login. The default is the database's built-in user type.",
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  putSqlV1beta4ProjectsProjectInstancesInstanceUsers: oc
    .route({
      method: 'PUT',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/users',
      tags: ['users'],
      description: 'Updates an existing user in a Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        host: v.optional(v.string()),
        name: v.optional(v.string()),
        dualPasswordType: v.optional(
          v.pipe(
            v.picklist([
              'DUAL_PASSWORD_TYPE_UNSPECIFIED',
              'NO_MODIFY_DUAL_PASSWORD',
              'NO_DUAL_PASSWORD',
              'DUAL_PASSWORD',
            ]),
            v.description('Dual password status for the user.'),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This field is deprecated and will be removed from a future version of the API.',
            ),
          ),
        ),
        kind: v.optional(v.pipe(v.string(), v.description('This is always `sql#user`.'))),
        password: v.optional(v.pipe(v.string(), v.description('The password for the user.'))),
        passwordPolicy: v.optional(UserPasswordValidationPolicySchema),
        sqlserverUserDetails: v.optional(SqlServerUserDetailsSchema),
        type: v.optional(
          v.pipe(
            v.picklist(['BUILT_IN', 'CLOUD_IAM_USER', 'CLOUD_IAM_SERVICE_ACCOUNT']),
            v.description(
              "The user type. It determines the method to authenticate the user during login. The default is the database's built-in user type.",
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  deleteSqlV1beta4ProjectsProjectInstancesInstanceUsers: oc
    .route({
      method: 'DELETE',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/users',
      tags: ['users'],
      description: 'Deletes a user from a Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        host: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  getSqlV1beta4ProjectsProjectInstancesInstanceUsersName: oc
    .route({
      method: 'GET',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/users/{name}',
      tags: ['users'],
      description: 'Retrieves a resource containing information about a user.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        host: v.optional(v.string()),
      }),
    )
    .output(UserSchema),
  postSqlV1beta4ProjectsProjectInstancesInstanceVerifyExternalSyncSettings: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}/verifyExternalSyncSettings',
      tags: ['projects'],
      description: 'Verify External primary instance external sync settings.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        mysqlSyncConfig: v.optional(MySqlSyncConfigSchema),
        syncMode: v.optional(
          v.pipe(
            v.picklist(['EXTERNAL_SYNC_MODE_UNSPECIFIED', 'ONLINE', 'OFFLINE']),
            v.description('External sync mode'),
          ),
        ),
        verifyConnectionOnly: v.optional(
          v.pipe(v.boolean(), v.description('Flag to enable verifying connection only')),
        ),
        verifyReplicationOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Optional. Flag to verify settings required by replication setup only'),
          ),
        ),
      }),
    )
    .output(SqlInstancesVerifyExternalSyncSettingsResponseSchema),
  postSqlV1beta4ProjectsProjectInstancesInstanceGenerateEphemeralCert: oc
    .route({
      method: 'POST',
      path: '/sql/v1beta4/projects/{project}/instances/{instance}:generateEphemeralCert',
      tags: ['connect'],
      description:
        'Generates a short-lived X509 certificate containing the provided public key and signed by a private key specific to the target instance. Users may use the certificate to authenticate as themselves when connecting to the database.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        instance: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        public_key: v.optional(
          v.pipe(
            v.string(),
            v.description('PEM encoded public key to include in the signed certificate.'),
          ),
        ),
        readTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Optional snapshot read timestamp to trade freshness for performance.',
            ),
          ),
        ),
        validDuration: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. If set, it will contain the cert valid duration.'),
          ),
        ),
      }),
    )
    .output(GenerateEphemeralCertResponseSchema),
  getSqlV1beta4ProjectsProjectOperations: oc
    .route({
      method: 'GET',
      path: '/sql/v1beta4/projects/{project}/operations',
      tags: ['operations'],
      description:
        'Lists all instance operations that have been performed on the given Cloud SQL instance in the reverse chronological order of the start time.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        instance: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(OperationsListResponseSchema),
  getSqlV1beta4ProjectsProjectOperationsOperation: oc
    .route({
      method: 'GET',
      path: '/sql/v1beta4/projects/{project}/operations/{operation}',
      tags: ['operations'],
      description: 'Retrieves an instance operation that has been performed on an instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        operation: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  getSqlV1beta4ProjectsProjectTiers: oc
    .route({
      method: 'GET',
      path: '/sql/v1beta4/projects/{project}/tiers',
      tags: ['tiers'],
      description:
        'Lists all available machine types (tiers) for Cloud SQL, for example, `db-custom-1-3840`. For related information, see [Pricing](/sql/pricing).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(TiersListResponseSchema),
}
