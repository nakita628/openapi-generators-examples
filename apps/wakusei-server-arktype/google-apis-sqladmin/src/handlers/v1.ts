import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BackupReencryptionConfigSchema,
  BackupRunSchema,
  BackupRunsListResponseSchema,
  CloneContextSchema,
  ConnectSettingsSchema,
  DatabaseInstanceSchema,
  DatabaseSchema,
  DatabasesListResponseSchema,
  DemoteContextSchema,
  DemoteMasterContextSchema,
  DiskEncryptionConfigurationSchema,
  DiskEncryptionStatusSchema,
  EmptySchema,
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
  SqlInstancesGetLatestRecoveryTimeResponseSchema,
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
} from '../components'

export const getV1Flags = os
  .route({
    method: 'GET',
    path: '/v1/flags',
    tags: ['flags'],
    description: 'Lists all available database flags for Cloud SQL instances.',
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
      'databaseVersion?': type('string'),
    }),
  )
  .output(FlagsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectInstances = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/instances',
    tags: ['instances'],
    description: 'Lists instances under a given project.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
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
    }),
  )
  .output(InstancesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstances = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances',
    tags: ['instances'],
    description: 'Creates a new Cloud SQL instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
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
      'availableMaintenanceVersions?': type('string[]').describe(
        'Output only. List all maintenance versions applicable on the instance',
      ),
      'backendType?': type(
        "'SQL_BACKEND_TYPE_UNSPECIFIED' | 'FIRST_GEN' | 'SECOND_GEN' | 'EXTERNAL'",
      ).describe(
        'The backend type. `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
      ),
      'connectionName?': type('string').describe(
        'Connection name of the Cloud SQL instance used in connection strings.',
      ),
      'createTime?': type('string').describe(
        'Output only. The time when the instance was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      ),
      'currentDiskSize?': type('string').describe(
        'The current disk usage of the instance in bytes. This property has been deprecated. Use the "cloudsql.googleapis.com/database/disk/bytes_used" metric in Cloud Monitoring API instead. Please see [this announcement](https://groups.google.com/d/msg/google-cloud-sql-announce/I_7-F9EBhT0/BtvFtdFeAgAJ) for details.',
      ),
      'databaseInstalledVersion?': type('string').describe(
        'Output only. Stores the current database version running on the instance including minor version such as `MYSQL_8_0_18`.',
      ),
      'databaseVersion?': type
        .enumerated(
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
          'POSTGRES_15',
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
          'SQLSERVER_2022_STANDARD',
          'SQLSERVER_2022_ENTERPRISE',
          'SQLSERVER_2022_EXPRESS',
          'SQLSERVER_2022_WEB',
        )
        .describe(
          'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation.',
        ),
      'diskEncryptionConfiguration?': DiskEncryptionConfigurationSchema,
      'diskEncryptionStatus?': DiskEncryptionStatusSchema,
      'dnsName?': type('string').describe('Output only. The dns name of the instance.'),
      'etag?': type('string').describe(
        'This field is deprecated and will be removed from a future version of the API. Use the `settings.settingsVersion` field instead.',
      ),
      'failoverReplica?': type({
        'available?': type('boolean').describe(
          'The availability status of the failover replica. A false status indicates that the failover replica is out of sync. The primary instance can only failover to the failover replica when the status is true.',
        ),
        'name?': type('string').describe(
          "The name of the failover replica. If specified at instance creation, a failover replica is created for the instance. The name doesn't include the project ID.",
        ),
      }).describe('The name and status of the failover replica.'),
      'gceZone?': type('string').describe(
        'The Compute Engine zone that the instance is currently serving from. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary zone. WARNING: Changing this might restart the instance.',
      ),
      'instanceType?': type(
        "'SQL_INSTANCE_TYPE_UNSPECIFIED' | 'CLOUD_SQL_INSTANCE' | 'ON_PREMISES_INSTANCE' | 'READ_REPLICA_INSTANCE'",
      ).describe('The instance type.'),
      'ipAddresses?': type(IpMappingSchema)
        .array()
        .describe('The assigned IP addresses for the instance.'),
      'ipv6Address?': type('string').describe(
        'The IPv6 address assigned to the instance. (Deprecated) This property was applicable only to First Generation instances.',
      ),
      'kind?': type('string').describe('This is always `sql#instance`.'),
      'maintenanceVersion?': type('string').describe(
        'The current software version on the instance.',
      ),
      'masterInstanceName?': type('string').describe(
        'The name of the instance which will act as primary in the replication setup.',
      ),
      'maxDiskSize?': type('string').describe('The maximum disk size of the instance in bytes.'),
      'name?': type('string').describe(
        'Name of the Cloud SQL instance. This does not include the project ID.',
      ),
      'onPremisesConfiguration?': OnPremisesConfigurationSchema,
      'outOfDiskReport?': SqlOutOfDiskReportSchema,
      'primaryDnsName?': type('string').describe(
        'Output only. DEPRECATED: please use write_endpoint instead.',
      ),
      'pscServiceAttachmentLink?': type('string').describe(
        'Output only. The link to service attachment of PSC instance.',
      ),
      'region?': type('string').describe(
        'The geographical region of the Cloud SQL instance. It can be one of the [regions](https://cloud.google.com/sql/docs/mysql/locations#location-r) where Cloud SQL operates: For example, `asia-east1`, `europe-west1`, and `us-central1`. The default value is `us-central1`.',
      ),
      'replicaConfiguration?': ReplicaConfigurationSchema,
      'replicaNames?': type('string[]').describe('The replicas of the instance.'),
      'rootPassword?': type('string').describe(
        'Initial root password. Use only on creation. You must set root passwords before you can connect to PostgreSQL instances.',
      ),
      'satisfiesPzs?': type('boolean').describe(
        'The status indicating if instance satisfiesPzs. Reserved for future use.',
      ),
      'scheduledMaintenance?': SqlScheduledMaintenanceSchema,
      'secondaryGceZone?': type('string').describe(
        'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
      ),
      'selfLink?': type('string').describe('The URI of this resource.'),
      'serverCaCert?': SslCertSchema,
      'serviceAccountEmailAddress?': type('string').describe(
        'The service account email address assigned to the instance.\\This property is read-only.',
      ),
      'settings?': SettingsSchema,
      'sqlNetworkArchitecture?': type(
        "'SQL_NETWORK_ARCHITECTURE_UNSPECIFIED' | 'NEW_NETWORK_ARCHITECTURE' | 'OLD_NETWORK_ARCHITECTURE'",
      ),
      'state?': type(
        "'SQL_INSTANCE_STATE_UNSPECIFIED' | 'RUNNABLE' | 'SUSPENDED' | 'PENDING_DELETE' | 'PENDING_CREATE' | 'MAINTENANCE' | 'FAILED' | 'ONLINE_MAINTENANCE'",
      ).describe('The current serving state of the Cloud SQL instance.'),
      'suspensionReason?': type(
        "'SQL_SUSPENSION_REASON_UNSPECIFIED' | 'BILLING_ISSUE' | 'LEGAL_ISSUE' | 'OPERATIONAL_ISSUE' | 'KMS_KEY_ISSUE'",
      )
        .array()
        .describe('If the instance state is SUSPENDED, the reason for the suspension.'),
      'writeEndpoint?': type('string').describe(
        'Output only. The dns name of the primary instance in a replication group.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectInstancesInstance = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/instances/{instance}',
    tags: ['instances'],
    description: 'Retrieves a resource containing information about a Cloud SQL instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
  .output(DatabaseInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProjectsProjectInstancesInstance = os
  .route({
    method: 'PUT',
    path: '/v1/projects/{project}/instances/{instance}',
    tags: ['instances'],
    description:
      'Updates settings of a Cloud SQL instance. Using this operation might cause your instance to restart.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'availableMaintenanceVersions?': type('string[]').describe(
        'Output only. List all maintenance versions applicable on the instance',
      ),
      'backendType?': type(
        "'SQL_BACKEND_TYPE_UNSPECIFIED' | 'FIRST_GEN' | 'SECOND_GEN' | 'EXTERNAL'",
      ).describe(
        'The backend type. `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
      ),
      'connectionName?': type('string').describe(
        'Connection name of the Cloud SQL instance used in connection strings.',
      ),
      'createTime?': type('string').describe(
        'Output only. The time when the instance was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      ),
      'currentDiskSize?': type('string').describe(
        'The current disk usage of the instance in bytes. This property has been deprecated. Use the "cloudsql.googleapis.com/database/disk/bytes_used" metric in Cloud Monitoring API instead. Please see [this announcement](https://groups.google.com/d/msg/google-cloud-sql-announce/I_7-F9EBhT0/BtvFtdFeAgAJ) for details.',
      ),
      'databaseInstalledVersion?': type('string').describe(
        'Output only. Stores the current database version running on the instance including minor version such as `MYSQL_8_0_18`.',
      ),
      'databaseVersion?': type
        .enumerated(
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
          'POSTGRES_15',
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
          'SQLSERVER_2022_STANDARD',
          'SQLSERVER_2022_ENTERPRISE',
          'SQLSERVER_2022_EXPRESS',
          'SQLSERVER_2022_WEB',
        )
        .describe(
          'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation.',
        ),
      'diskEncryptionConfiguration?': DiskEncryptionConfigurationSchema,
      'diskEncryptionStatus?': DiskEncryptionStatusSchema,
      'dnsName?': type('string').describe('Output only. The dns name of the instance.'),
      'etag?': type('string').describe(
        'This field is deprecated and will be removed from a future version of the API. Use the `settings.settingsVersion` field instead.',
      ),
      'failoverReplica?': type({
        'available?': type('boolean').describe(
          'The availability status of the failover replica. A false status indicates that the failover replica is out of sync. The primary instance can only failover to the failover replica when the status is true.',
        ),
        'name?': type('string').describe(
          "The name of the failover replica. If specified at instance creation, a failover replica is created for the instance. The name doesn't include the project ID.",
        ),
      }).describe('The name and status of the failover replica.'),
      'gceZone?': type('string').describe(
        'The Compute Engine zone that the instance is currently serving from. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary zone. WARNING: Changing this might restart the instance.',
      ),
      'instanceType?': type(
        "'SQL_INSTANCE_TYPE_UNSPECIFIED' | 'CLOUD_SQL_INSTANCE' | 'ON_PREMISES_INSTANCE' | 'READ_REPLICA_INSTANCE'",
      ).describe('The instance type.'),
      'ipAddresses?': type(IpMappingSchema)
        .array()
        .describe('The assigned IP addresses for the instance.'),
      'ipv6Address?': type('string').describe(
        'The IPv6 address assigned to the instance. (Deprecated) This property was applicable only to First Generation instances.',
      ),
      'kind?': type('string').describe('This is always `sql#instance`.'),
      'maintenanceVersion?': type('string').describe(
        'The current software version on the instance.',
      ),
      'masterInstanceName?': type('string').describe(
        'The name of the instance which will act as primary in the replication setup.',
      ),
      'maxDiskSize?': type('string').describe('The maximum disk size of the instance in bytes.'),
      'name?': type('string').describe(
        'Name of the Cloud SQL instance. This does not include the project ID.',
      ),
      'onPremisesConfiguration?': OnPremisesConfigurationSchema,
      'outOfDiskReport?': SqlOutOfDiskReportSchema,
      'primaryDnsName?': type('string').describe(
        'Output only. DEPRECATED: please use write_endpoint instead.',
      ),
      'pscServiceAttachmentLink?': type('string').describe(
        'Output only. The link to service attachment of PSC instance.',
      ),
      'region?': type('string').describe(
        'The geographical region of the Cloud SQL instance. It can be one of the [regions](https://cloud.google.com/sql/docs/mysql/locations#location-r) where Cloud SQL operates: For example, `asia-east1`, `europe-west1`, and `us-central1`. The default value is `us-central1`.',
      ),
      'replicaConfiguration?': ReplicaConfigurationSchema,
      'replicaNames?': type('string[]').describe('The replicas of the instance.'),
      'rootPassword?': type('string').describe(
        'Initial root password. Use only on creation. You must set root passwords before you can connect to PostgreSQL instances.',
      ),
      'satisfiesPzs?': type('boolean').describe(
        'The status indicating if instance satisfiesPzs. Reserved for future use.',
      ),
      'scheduledMaintenance?': SqlScheduledMaintenanceSchema,
      'secondaryGceZone?': type('string').describe(
        'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
      ),
      'selfLink?': type('string').describe('The URI of this resource.'),
      'serverCaCert?': SslCertSchema,
      'serviceAccountEmailAddress?': type('string').describe(
        'The service account email address assigned to the instance.\\This property is read-only.',
      ),
      'settings?': SettingsSchema,
      'sqlNetworkArchitecture?': type(
        "'SQL_NETWORK_ARCHITECTURE_UNSPECIFIED' | 'NEW_NETWORK_ARCHITECTURE' | 'OLD_NETWORK_ARCHITECTURE'",
      ),
      'state?': type(
        "'SQL_INSTANCE_STATE_UNSPECIFIED' | 'RUNNABLE' | 'SUSPENDED' | 'PENDING_DELETE' | 'PENDING_CREATE' | 'MAINTENANCE' | 'FAILED' | 'ONLINE_MAINTENANCE'",
      ).describe('The current serving state of the Cloud SQL instance.'),
      'suspensionReason?': type(
        "'SQL_SUSPENSION_REASON_UNSPECIFIED' | 'BILLING_ISSUE' | 'LEGAL_ISSUE' | 'OPERATIONAL_ISSUE' | 'KMS_KEY_ISSUE'",
      )
        .array()
        .describe('If the instance state is SUSPENDED, the reason for the suspension.'),
      'writeEndpoint?': type('string').describe(
        'Output only. The dns name of the primary instance in a replication group.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsProjectInstancesInstance = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{project}/instances/{instance}',
    tags: ['instances'],
    description: 'Deletes a Cloud SQL instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProjectsProjectInstancesInstance = os
  .route({
    method: 'PATCH',
    path: '/v1/projects/{project}/instances/{instance}',
    tags: ['instances'],
    description:
      'Partially updates settings of a Cloud SQL instance by merging the request with the current configuration. This method supports patch semantics.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'availableMaintenanceVersions?': type('string[]').describe(
        'Output only. List all maintenance versions applicable on the instance',
      ),
      'backendType?': type(
        "'SQL_BACKEND_TYPE_UNSPECIFIED' | 'FIRST_GEN' | 'SECOND_GEN' | 'EXTERNAL'",
      ).describe(
        'The backend type. `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
      ),
      'connectionName?': type('string').describe(
        'Connection name of the Cloud SQL instance used in connection strings.',
      ),
      'createTime?': type('string').describe(
        'Output only. The time when the instance was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      ),
      'currentDiskSize?': type('string').describe(
        'The current disk usage of the instance in bytes. This property has been deprecated. Use the "cloudsql.googleapis.com/database/disk/bytes_used" metric in Cloud Monitoring API instead. Please see [this announcement](https://groups.google.com/d/msg/google-cloud-sql-announce/I_7-F9EBhT0/BtvFtdFeAgAJ) for details.',
      ),
      'databaseInstalledVersion?': type('string').describe(
        'Output only. Stores the current database version running on the instance including minor version such as `MYSQL_8_0_18`.',
      ),
      'databaseVersion?': type
        .enumerated(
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
          'POSTGRES_15',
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
          'SQLSERVER_2022_STANDARD',
          'SQLSERVER_2022_ENTERPRISE',
          'SQLSERVER_2022_EXPRESS',
          'SQLSERVER_2022_WEB',
        )
        .describe(
          'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation.',
        ),
      'diskEncryptionConfiguration?': DiskEncryptionConfigurationSchema,
      'diskEncryptionStatus?': DiskEncryptionStatusSchema,
      'dnsName?': type('string').describe('Output only. The dns name of the instance.'),
      'etag?': type('string').describe(
        'This field is deprecated and will be removed from a future version of the API. Use the `settings.settingsVersion` field instead.',
      ),
      'failoverReplica?': type({
        'available?': type('boolean').describe(
          'The availability status of the failover replica. A false status indicates that the failover replica is out of sync. The primary instance can only failover to the failover replica when the status is true.',
        ),
        'name?': type('string').describe(
          "The name of the failover replica. If specified at instance creation, a failover replica is created for the instance. The name doesn't include the project ID.",
        ),
      }).describe('The name and status of the failover replica.'),
      'gceZone?': type('string').describe(
        'The Compute Engine zone that the instance is currently serving from. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary zone. WARNING: Changing this might restart the instance.',
      ),
      'instanceType?': type(
        "'SQL_INSTANCE_TYPE_UNSPECIFIED' | 'CLOUD_SQL_INSTANCE' | 'ON_PREMISES_INSTANCE' | 'READ_REPLICA_INSTANCE'",
      ).describe('The instance type.'),
      'ipAddresses?': type(IpMappingSchema)
        .array()
        .describe('The assigned IP addresses for the instance.'),
      'ipv6Address?': type('string').describe(
        'The IPv6 address assigned to the instance. (Deprecated) This property was applicable only to First Generation instances.',
      ),
      'kind?': type('string').describe('This is always `sql#instance`.'),
      'maintenanceVersion?': type('string').describe(
        'The current software version on the instance.',
      ),
      'masterInstanceName?': type('string').describe(
        'The name of the instance which will act as primary in the replication setup.',
      ),
      'maxDiskSize?': type('string').describe('The maximum disk size of the instance in bytes.'),
      'name?': type('string').describe(
        'Name of the Cloud SQL instance. This does not include the project ID.',
      ),
      'onPremisesConfiguration?': OnPremisesConfigurationSchema,
      'outOfDiskReport?': SqlOutOfDiskReportSchema,
      'primaryDnsName?': type('string').describe(
        'Output only. DEPRECATED: please use write_endpoint instead.',
      ),
      'pscServiceAttachmentLink?': type('string').describe(
        'Output only. The link to service attachment of PSC instance.',
      ),
      'region?': type('string').describe(
        'The geographical region of the Cloud SQL instance. It can be one of the [regions](https://cloud.google.com/sql/docs/mysql/locations#location-r) where Cloud SQL operates: For example, `asia-east1`, `europe-west1`, and `us-central1`. The default value is `us-central1`.',
      ),
      'replicaConfiguration?': ReplicaConfigurationSchema,
      'replicaNames?': type('string[]').describe('The replicas of the instance.'),
      'rootPassword?': type('string').describe(
        'Initial root password. Use only on creation. You must set root passwords before you can connect to PostgreSQL instances.',
      ),
      'satisfiesPzs?': type('boolean').describe(
        'The status indicating if instance satisfiesPzs. Reserved for future use.',
      ),
      'scheduledMaintenance?': SqlScheduledMaintenanceSchema,
      'secondaryGceZone?': type('string').describe(
        'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
      ),
      'selfLink?': type('string').describe('The URI of this resource.'),
      'serverCaCert?': SslCertSchema,
      'serviceAccountEmailAddress?': type('string').describe(
        'The service account email address assigned to the instance.\\This property is read-only.',
      ),
      'settings?': SettingsSchema,
      'sqlNetworkArchitecture?': type(
        "'SQL_NETWORK_ARCHITECTURE_UNSPECIFIED' | 'NEW_NETWORK_ARCHITECTURE' | 'OLD_NETWORK_ARCHITECTURE'",
      ),
      'state?': type(
        "'SQL_INSTANCE_STATE_UNSPECIFIED' | 'RUNNABLE' | 'SUSPENDED' | 'PENDING_DELETE' | 'PENDING_CREATE' | 'MAINTENANCE' | 'FAILED' | 'ONLINE_MAINTENANCE'",
      ).describe('The current serving state of the Cloud SQL instance.'),
      'suspensionReason?': type(
        "'SQL_SUSPENSION_REASON_UNSPECIFIED' | 'BILLING_ISSUE' | 'LEGAL_ISSUE' | 'OPERATIONAL_ISSUE' | 'KMS_KEY_ISSUE'",
      )
        .array()
        .describe('If the instance state is SUSPENDED, the reason for the suspension.'),
      'writeEndpoint?': type('string').describe(
        'Output only. The dns name of the primary instance in a replication group.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceAddServerCa = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/addServerCa',
    tags: ['instances'],
    description:
      'Adds a new trusted Certificate Authority (CA) version for the specified instance. Required to prepare for a certificate rotation. If a CA version was previously added but never used in a certificate rotation, this operation replaces that version. There cannot be more than one CA version waiting to be rotated in.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectInstancesInstanceBackupRuns = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/instances/{instance}/backupRuns',
    tags: ['backupRuns'],
    description:
      'Lists all backup runs associated with the project or a given instance and configuration in the reverse chronological order of the backup initiation time.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
  .output(BackupRunsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceBackupRuns = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/backupRuns',
    tags: ['backupRuns'],
    description: 'Creates a new backup run on demand.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'backupKind?': type("'SQL_BACKUP_KIND_UNSPECIFIED' | 'SNAPSHOT' | 'PHYSICAL'").describe(
        'Specifies the kind of backup, PHYSICAL or DEFAULT_SNAPSHOT.',
      ),
      'description?': type('string').describe(
        'The description of this run, only applicable to on-demand backups.',
      ),
      'diskEncryptionConfiguration?': DiskEncryptionConfigurationSchema,
      'diskEncryptionStatus?': DiskEncryptionStatusSchema,
      'endTime?': type('string').describe(
        'The time the backup operation completed in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      ),
      'enqueuedTime?': type('string').describe(
        'The time the run was enqueued in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      ),
      'error?': OperationErrorSchema,
      'id?': type('string').describe(
        'The identifier for this backup run. Unique only for a specific Cloud SQL instance.',
      ),
      'kind?': type('string').describe('This is always `sql#backupRun`.'),
      'location?': type('string').describe('Location of the backups.'),
      'selfLink?': type('string').describe('The URI of this resource.'),
      'startTime?': type('string').describe(
        'The time the backup operation actually started in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      ),
      'status?': type(
        "'SQL_BACKUP_RUN_STATUS_UNSPECIFIED' | 'ENQUEUED' | 'OVERDUE' | 'RUNNING' | 'FAILED' | 'SUCCESSFUL' | 'SKIPPED' | 'DELETION_PENDING' | 'DELETION_FAILED' | 'DELETED'",
      ).describe('The status of this run.'),
      'timeZone?': type('string').describe(
        'Backup time zone to prevent restores to an instance with a different time zone. Now relevant only for SQL Server.',
      ),
      'type?': type("'SQL_BACKUP_RUN_TYPE_UNSPECIFIED' | 'AUTOMATED' | 'ON_DEMAND'").describe(
        'The type of this run; can be either "AUTOMATED" or "ON_DEMAND" or "FINAL". This field defaults to "ON_DEMAND" and is ignored, when specified for insert requests.',
      ),
      'windowStartTime?': type('string').describe(
        'The start time of the backup window during which this the backup was attempted in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectInstancesInstanceBackupRunsId = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/instances/{instance}/backupRuns/{id}',
    tags: ['backupRuns'],
    description: 'Retrieves a resource containing information about a backup run.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
      id: type('string'),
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
  .output(BackupRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsProjectInstancesInstanceBackupRunsId = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{project}/instances/{instance}/backupRuns/{id}',
    tags: ['backupRuns'],
    description: 'Deletes the backup taken by a backup run.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
      id: type('string'),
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceClone = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/clone',
    tags: ['instances'],
    description:
      'Creates a Cloud SQL instance as a clone of the source instance. Using this operation might cause your instance to restart.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'cloneContext?': CloneContextSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectInstancesInstanceConnectSettings = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/instances/{instance}/connectSettings',
    tags: ['connect'],
    description: 'Retrieves connect settings about a Cloud SQL instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'readTime?': type('string'),
    }),
  )
  .output(ConnectSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceCreateEphemeral = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/createEphemeral',
    tags: ['sslCerts'],
    description:
      'Generates a short-lived X509 certificate containing the provided public key and signed by a private key specific to the target instance. Users may use the certificate to authenticate as themselves when connecting to the database.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'public_key?': type('string').describe(
        'PEM encoded public key to include in the signed certificate.',
      ),
    }),
  )
  .output(SslCertSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectInstancesInstanceDatabases = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/instances/{instance}/databases',
    tags: ['databases'],
    description: 'Lists databases in the specified Cloud SQL instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
  .output(DatabasesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceDatabases = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/databases',
    tags: ['databases'],
    description:
      "Inserts a resource containing information about a database inside a Cloud SQL instance. **Note:** You can't modify the default character set and collation.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'charset?': type('string').describe('The Cloud SQL charset value.'),
      'collation?': type('string').describe('The Cloud SQL collation value.'),
      'etag?': type('string').describe(
        'This field is deprecated and will be removed from a future version of the API.',
      ),
      'kind?': type('string').describe('This is always `sql#database`.'),
      'name?': type('string').describe(
        'The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.',
      ),
      'selfLink?': type('string').describe('The URI of this resource.'),
      'sqlserverDatabaseDetails?': SqlServerDatabaseDetailsSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectInstancesInstanceDatabasesDatabase = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/instances/{instance}/databases/{database}',
    tags: ['databases'],
    description:
      'Retrieves a resource containing information about a database inside a Cloud SQL instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
      database: type('string'),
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
  .output(DatabaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProjectsProjectInstancesInstanceDatabasesDatabase = os
  .route({
    method: 'PUT',
    path: '/v1/projects/{project}/instances/{instance}/databases/{database}',
    tags: ['databases'],
    description:
      'Updates a resource containing information about a database inside a Cloud SQL instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
      database: type('string'),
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
      'charset?': type('string').describe('The Cloud SQL charset value.'),
      'collation?': type('string').describe('The Cloud SQL collation value.'),
      'etag?': type('string').describe(
        'This field is deprecated and will be removed from a future version of the API.',
      ),
      'kind?': type('string').describe('This is always `sql#database`.'),
      'name?': type('string').describe(
        'The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.',
      ),
      'selfLink?': type('string').describe('The URI of this resource.'),
      'sqlserverDatabaseDetails?': SqlServerDatabaseDetailsSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsProjectInstancesInstanceDatabasesDatabase = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{project}/instances/{instance}/databases/{database}',
    tags: ['databases'],
    description: 'Deletes a database from a Cloud SQL instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
      database: type('string'),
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProjectsProjectInstancesInstanceDatabasesDatabase = os
  .route({
    method: 'PATCH',
    path: '/v1/projects/{project}/instances/{instance}/databases/{database}',
    tags: ['databases'],
    description:
      'Partially updates a resource containing information about a database inside a Cloud SQL instance. This method supports patch semantics.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
      database: type('string'),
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
      'charset?': type('string').describe('The Cloud SQL charset value.'),
      'collation?': type('string').describe('The Cloud SQL collation value.'),
      'etag?': type('string').describe(
        'This field is deprecated and will be removed from a future version of the API.',
      ),
      'kind?': type('string').describe('This is always `sql#database`.'),
      'name?': type('string').describe(
        'The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.',
      ),
      'selfLink?': type('string').describe('The URI of this resource.'),
      'sqlserverDatabaseDetails?': SqlServerDatabaseDetailsSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceDemote = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/demote',
    tags: ['instances'],
    description:
      'Demotes an existing standalone instance to be a Cloud SQL read replica for an external database server.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'demoteContext?': DemoteContextSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceDemoteMaster = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/demoteMaster',
    tags: ['instances'],
    description:
      'Demotes the stand-alone instance to be a Cloud SQL read replica for an external database server.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'demoteMasterContext?': DemoteMasterContextSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceExport = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/export',
    tags: ['instances'],
    description:
      'Exports data from a Cloud SQL instance to a Cloud Storage bucket as a SQL dump or CSV file.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'exportContext?': ExportContextSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceFailover = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/failover',
    tags: ['instances'],
    description:
      'Initiates a manual failover of a high availability (HA) primary instance to a standby instance, which becomes the primary instance. Users are then rerouted to the new primary. For more information, see the [Overview of high availability](https://cloud.google.com/sql/docs/mysql/high-availability) page in the Cloud SQL documentation. If using Legacy HA (MySQL only), this causes the instance to failover to its failover replica instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'failoverContext?': FailoverContextSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectInstancesInstanceGetDiskShrinkConfig = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/instances/{instance}/getDiskShrinkConfig',
    tags: ['projects'],
    description: 'Get Disk Shrink Config for a given instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
  .output(SqlInstancesGetDiskShrinkConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectInstancesInstanceGetLatestRecoveryTime = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/instances/{instance}/getLatestRecoveryTime',
    tags: ['projects'],
    description: 'Get Latest Recovery Time for a given instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
  .output(SqlInstancesGetLatestRecoveryTimeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceImport = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/import',
    tags: ['instances'],
    description:
      'Imports data into a Cloud SQL instance from a SQL dump or CSV file in Cloud Storage.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'importContext?': ImportContextSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectInstancesInstanceListServerCas = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/instances/{instance}/listServerCas',
    tags: ['instances'],
    description:
      'Lists all of the trusted Certificate Authorities (CAs) for the specified instance. There can be up to three CAs listed: the CA that was used to sign the certificate that is currently in use, a CA that has been added but not yet used to sign a certificate, and a CA used to sign a certificate that has previously rotated out.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
  .output(InstancesListServerCasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstancePerformDiskShrink = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/performDiskShrink',
    tags: ['projects'],
    description: 'Perform Disk Shrink on primary instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'targetSizeGb?': type('string').describe('The target disk shrink size in GigaBytes.'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstancePromoteReplica = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/promoteReplica',
    tags: ['instances'],
    description:
      'Promotes the read replica instance to be a stand-alone Cloud SQL instance. Using this operation might cause your instance to restart.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'failover?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceReencrypt = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/reencrypt',
    tags: ['instances'],
    description: 'Reencrypt CMEK instance with latest key version.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'backupReencryptionConfig?': BackupReencryptionConfigSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceRescheduleMaintenance = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/rescheduleMaintenance',
    tags: ['projects'],
    description: 'Reschedules the maintenance on the given instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'reschedule?': RescheduleSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceResetReplicaSize = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/resetReplicaSize',
    tags: ['projects'],
    description: 'Reset Replica Size to primary instance disk size.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceResetSslConfig = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/resetSslConfig',
    tags: ['instances'],
    description:
      'Deletes all client certificates and generates a new server SSL certificate for the instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceRestart = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/restart',
    tags: ['instances'],
    description: 'Restarts a Cloud SQL instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceRestoreBackup = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/restoreBackup',
    tags: ['instances'],
    description:
      'Restores a backup of a Cloud SQL instance. Using this operation might cause your instance to restart.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'restoreBackupContext?': RestoreBackupContextSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceRotateServerCa = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/rotateServerCa',
    tags: ['instances'],
    description:
      'Rotates the server certificate to one signed by the Certificate Authority (CA) version previously added with the addServerCA method.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'rotateServerCaContext?': RotateServerCaContextSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectInstancesInstanceSslCerts = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/instances/{instance}/sslCerts',
    tags: ['sslCerts'],
    description: 'Lists all of the current SSL certificates for the instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
  .output(SslCertsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceSslCerts = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/sslCerts',
    tags: ['sslCerts'],
    description:
      'Creates an SSL certificate and returns it along with the private key and server certificate authority. The new certificate will not be usable until the instance is restarted.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'commonName?': type('string').describe(
        'User supplied name. Must be a distinct name from the other certificates for this instance.',
      ),
    }),
  )
  .output(SslCertsInsertResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/instances/{instance}/sslCerts/{sha1Fingerprint}',
    tags: ['sslCerts'],
    description:
      'Retrieves a particular SSL certificate. Does not include the private key (required for usage). The private key must be saved from the response to initial creation.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
      sha1Fingerprint: type('string'),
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
  .output(SslCertSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{project}/instances/{instance}/sslCerts/{sha1Fingerprint}',
    tags: ['sslCerts'],
    description:
      'Deletes the SSL certificate. For First Generation instances, the certificate remains valid until the instance is restarted.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
      sha1Fingerprint: type('string'),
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceStartExternalSync = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/startExternalSync',
    tags: ['projects'],
    description: 'Start External primary instance migration.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'mysqlSyncConfig?': MySqlSyncConfigSchema,
      'skipVerification?': type('boolean').describe(
        'Whether to skip the verification step (VESS).',
      ),
      'syncMode?': type("'EXTERNAL_SYNC_MODE_UNSPECIFIED' | 'ONLINE' | 'OFFLINE'").describe(
        'External sync mode.',
      ),
      'syncParallelLevel?': type(
        "'EXTERNAL_SYNC_PARALLEL_LEVEL_UNSPECIFIED' | 'MIN' | 'OPTIMAL' | 'MAX'",
      ).describe(
        'Optional. Parallel level for initial data sync. Currently only applicable for MySQL.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceStartReplica = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/startReplica',
    tags: ['instances'],
    description: 'Starts the replication in the read replica instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceStopReplica = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/stopReplica',
    tags: ['instances'],
    description: 'Stops the replication in the read replica instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceSwitchover = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/switchover',
    tags: ['instances'],
    description: 'Switches over from the primary instance to the replica instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'dbTimeout?': type('string'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceTruncateLog = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/truncateLog',
    tags: ['instances'],
    description: 'Truncate MySQL general and slow query log tables MySQL only.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'truncateLogContext?': TruncateLogContextSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectInstancesInstanceUsers = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/instances/{instance}/users',
    tags: ['users'],
    description: 'Lists users in the specified Cloud SQL instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
  .output(UsersListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceUsers = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/users',
    tags: ['users'],
    description: 'Creates a new user in a Cloud SQL instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'dualPasswordType?': type(
        "'DUAL_PASSWORD_TYPE_UNSPECIFIED' | 'NO_MODIFY_DUAL_PASSWORD' | 'NO_DUAL_PASSWORD' | 'DUAL_PASSWORD'",
      ).describe('Dual password status for the user.'),
      'etag?': type('string').describe(
        'This field is deprecated and will be removed from a future version of the API.',
      ),
      'host?': type('string').describe(
        "Optional. The host from which the user can connect. For `insert` operations, host defaults to an empty string. For `update` operations, host is specified as part of the request URL. The host name cannot be updated after insertion. For a MySQL instance, it's required; for a PostgreSQL or SQL Server instance, it's optional.",
      ),
      'kind?': type('string').describe('This is always `sql#user`.'),
      'name?': type('string').describe(
        'The name of the user in the Cloud SQL instance. Can be omitted for `update` because it is already specified in the URL.',
      ),
      'password?': type('string').describe('The password for the user.'),
      'passwordPolicy?': UserPasswordValidationPolicySchema,
      'sqlserverUserDetails?': SqlServerUserDetailsSchema,
      'type?': type(
        "'BUILT_IN' | 'CLOUD_IAM_USER' | 'CLOUD_IAM_SERVICE_ACCOUNT' | 'CLOUD_IAM_GROUP' | 'CLOUD_IAM_GROUP_USER' | 'CLOUD_IAM_GROUP_SERVICE_ACCOUNT'",
      ).describe(
        "The user type. It determines the method to authenticate the user during login. The default is the database's built-in user type.",
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProjectsProjectInstancesInstanceUsers = os
  .route({
    method: 'PUT',
    path: '/v1/projects/{project}/instances/{instance}/users',
    tags: ['users'],
    description: 'Updates an existing user in a Cloud SQL instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'host?': type('string'),
      'name?': type('string'),
      'dualPasswordType?': type(
        "'DUAL_PASSWORD_TYPE_UNSPECIFIED' | 'NO_MODIFY_DUAL_PASSWORD' | 'NO_DUAL_PASSWORD' | 'DUAL_PASSWORD'",
      ).describe('Dual password status for the user.'),
      'etag?': type('string').describe(
        'This field is deprecated and will be removed from a future version of the API.',
      ),
      'kind?': type('string').describe('This is always `sql#user`.'),
      'password?': type('string').describe('The password for the user.'),
      'passwordPolicy?': UserPasswordValidationPolicySchema,
      'sqlserverUserDetails?': SqlServerUserDetailsSchema,
      'type?': type(
        "'BUILT_IN' | 'CLOUD_IAM_USER' | 'CLOUD_IAM_SERVICE_ACCOUNT' | 'CLOUD_IAM_GROUP' | 'CLOUD_IAM_GROUP_USER' | 'CLOUD_IAM_GROUP_SERVICE_ACCOUNT'",
      ).describe(
        "The user type. It determines the method to authenticate the user during login. The default is the database's built-in user type.",
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsProjectInstancesInstanceUsers = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{project}/instances/{instance}/users',
    tags: ['users'],
    description: 'Deletes a user from a Cloud SQL instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'host?': type('string'),
      'name?': type('string'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectInstancesInstanceUsersName = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/instances/{instance}/users/{name}',
    tags: ['users'],
    description: 'Retrieves a resource containing information about a user.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
      name: type('string'),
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
      'host?': type('string'),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceVerifyExternalSyncSettings = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}/verifyExternalSyncSettings',
    tags: ['projects'],
    description: 'Verify External primary instance external sync settings.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'mysqlSyncConfig?': MySqlSyncConfigSchema,
      'syncMode?': type("'EXTERNAL_SYNC_MODE_UNSPECIFIED' | 'ONLINE' | 'OFFLINE'").describe(
        'External sync mode',
      ),
      'verifyConnectionOnly?': type('boolean').describe('Flag to enable verifying connection only'),
      'verifyReplicationOnly?': type('boolean').describe(
        'Optional. Flag to verify settings required by replication setup only',
      ),
    }),
  )
  .output(SqlInstancesVerifyExternalSyncSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectInstancesInstanceGenerateEphemeralCert = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/instances/{instance}:generateEphemeralCert',
    tags: ['connect'],
    description:
      'Generates a short-lived X509 certificate containing the provided public key and signed by a private key specific to the target instance. Users may use the certificate to authenticate as themselves when connecting to the database.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      instance: type('string'),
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
      'public_key?': type('string').describe(
        'PEM encoded public key to include in the signed certificate.',
      ),
      'readTime?': type('string').describe(
        'Optional. Optional snapshot read timestamp to trade freshness for performance.',
      ),
      'validDuration?': type('string').describe(
        'Optional. If set, it will contain the cert valid duration.',
      ),
    }),
  )
  .output(GenerateEphemeralCertResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectOperations = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/operations',
    tags: ['operations'],
    description:
      'Lists all instance operations that have been performed on the given Cloud SQL instance in the reverse chronological order of the start time.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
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
      'instance?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(OperationsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectOperationsOperation = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/operations/{operation}',
    tags: ['operations'],
    description: 'Retrieves an instance operation that has been performed on an instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      operation: type('string'),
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsProjectOperationsOperationCancel = os
  .route({
    method: 'POST',
    path: '/v1/projects/{project}/operations/{operation}/cancel',
    tags: ['operations'],
    description: 'Cancels an instance operation that has been performed on an instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      operation: type('string'),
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
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectTiers = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project}/tiers',
    tags: ['tiers'],
    description:
      'Lists all available machine types (tiers) for Cloud SQL, for example, `db-custom-1-3840`. For more information, see https://cloud.google.com/sql/pricing.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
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
  .output(TiersListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
