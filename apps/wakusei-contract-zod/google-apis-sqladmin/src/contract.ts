import { oc } from '@orpc/contract'
import * as z from 'zod'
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
} from './components'

export const contract = {
  getV1Flags: oc
    .route({
      method: 'GET',
      path: '/v1/flags',
      tags: ['flags'],
      description: 'Lists all available database flags for Cloud SQL instances.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        databaseVersion: z.string().exactOptional(),
      }),
    )
    .output(FlagsListResponseSchema),
  getV1ProjectsProjectInstances: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/instances',
      tags: ['instances'],
      description: 'Lists instances under a given project.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(InstancesListResponseSchema),
  postV1ProjectsProjectInstances: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances',
      tags: ['instances'],
      description: 'Creates a new Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        availableMaintenanceVersions: z
          .array(z.string())
          .meta({
            description: 'Output only. List all maintenance versions applicable on the instance',
            readOnly: true,
          })
          .exactOptional(),
        backendType: z
          .enum(['SQL_BACKEND_TYPE_UNSPECIFIED', 'FIRST_GEN', 'SECOND_GEN', 'EXTERNAL'])
          .meta({
            description:
              'The backend type. `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
          })
          .exactOptional(),
        connectionName: z
          .string()
          .meta({
            description: 'Connection name of the Cloud SQL instance used in connection strings.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. The time when the instance was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
            readOnly: true,
          })
          .exactOptional(),
        currentDiskSize: z
          .string()
          .meta({
            description:
              'The current disk usage of the instance in bytes. This property has been deprecated. Use the "cloudsql.googleapis.com/database/disk/bytes_used" metric in Cloud Monitoring API instead. Please see [this announcement](https://groups.google.com/d/msg/google-cloud-sql-announce/I_7-F9EBhT0/BtvFtdFeAgAJ) for details.',
            deprecated: true,
          })
          .exactOptional(),
        databaseInstalledVersion: z
          .string()
          .meta({
            description:
              'Output only. Stores the current database version running on the instance including minor version such as `MYSQL_8_0_18`.',
            readOnly: true,
          })
          .exactOptional(),
        databaseVersion: z
          .enum([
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
          ])
          .meta({
            description:
              'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation.',
          })
          .exactOptional(),
        diskEncryptionConfiguration: DiskEncryptionConfigurationSchema.exactOptional(),
        diskEncryptionStatus: DiskEncryptionStatusSchema.exactOptional(),
        dnsName: z
          .string()
          .meta({ description: 'Output only. The dns name of the instance.', readOnly: true })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'This field is deprecated and will be removed from a future version of the API. Use the `settings.settingsVersion` field instead.',
          })
          .exactOptional(),
        failoverReplica: z
          .object({
            available: z
              .boolean()
              .meta({
                description:
                  'The availability status of the failover replica. A false status indicates that the failover replica is out of sync. The primary instance can only failover to the failover replica when the status is true.',
              })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  "The name of the failover replica. If specified at instance creation, a failover replica is created for the instance. The name doesn't include the project ID.",
              })
              .exactOptional(),
          })
          .meta({ description: 'The name and status of the failover replica.' })
          .exactOptional(),
        gceZone: z
          .string()
          .meta({
            description:
              'The Compute Engine zone that the instance is currently serving from. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary zone. WARNING: Changing this might restart the instance.',
          })
          .exactOptional(),
        instanceType: z
          .enum([
            'SQL_INSTANCE_TYPE_UNSPECIFIED',
            'CLOUD_SQL_INSTANCE',
            'ON_PREMISES_INSTANCE',
            'READ_REPLICA_INSTANCE',
          ])
          .meta({ description: 'The instance type.' })
          .exactOptional(),
        ipAddresses: z
          .array(IpMappingSchema)
          .meta({ description: 'The assigned IP addresses for the instance.' })
          .exactOptional(),
        ipv6Address: z
          .string()
          .meta({
            description:
              'The IPv6 address assigned to the instance. (Deprecated) This property was applicable only to First Generation instances.',
            deprecated: true,
          })
          .exactOptional(),
        kind: z.string().meta({ description: 'This is always `sql#instance`.' }).exactOptional(),
        maintenanceVersion: z
          .string()
          .meta({ description: 'The current software version on the instance.' })
          .exactOptional(),
        masterInstanceName: z
          .string()
          .meta({
            description:
              'The name of the instance which will act as primary in the replication setup.',
          })
          .exactOptional(),
        maxDiskSize: z
          .string()
          .meta({
            description: 'The maximum disk size of the instance in bytes.',
            deprecated: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Name of the Cloud SQL instance. This does not include the project ID.',
          })
          .exactOptional(),
        onPremisesConfiguration: OnPremisesConfigurationSchema.exactOptional(),
        outOfDiskReport: SqlOutOfDiskReportSchema.exactOptional(),
        primaryDnsName: z
          .string()
          .meta({
            description: 'Output only. DEPRECATED: please use write_endpoint instead.',
            deprecated: true,
            readOnly: true,
          })
          .exactOptional(),
        pscServiceAttachmentLink: z
          .string()
          .meta({
            description: 'Output only. The link to service attachment of PSC instance.',
            readOnly: true,
          })
          .exactOptional(),
        region: z
          .string()
          .meta({
            description:
              'The geographical region of the Cloud SQL instance. It can be one of the [regions](https://cloud.google.com/sql/docs/mysql/locations#location-r) where Cloud SQL operates: For example, `asia-east1`, `europe-west1`, and `us-central1`. The default value is `us-central1`.',
          })
          .exactOptional(),
        replicaConfiguration: ReplicaConfigurationSchema.exactOptional(),
        replicaNames: z
          .array(z.string())
          .meta({ description: 'The replicas of the instance.' })
          .exactOptional(),
        rootPassword: z
          .string()
          .meta({
            description:
              'Initial root password. Use only on creation. You must set root passwords before you can connect to PostgreSQL instances.',
          })
          .exactOptional(),
        satisfiesPzs: z
          .boolean()
          .meta({
            description: 'The status indicating if instance satisfiesPzs. Reserved for future use.',
          })
          .exactOptional(),
        scheduledMaintenance: SqlScheduledMaintenanceSchema.exactOptional(),
        secondaryGceZone: z
          .string()
          .meta({
            description:
              'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
          })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'The URI of this resource.' }).exactOptional(),
        serverCaCert: SslCertSchema.exactOptional(),
        serviceAccountEmailAddress: z
          .string()
          .meta({
            description:
              'The service account email address assigned to the instance.\\This property is read-only.',
          })
          .exactOptional(),
        settings: SettingsSchema.exactOptional(),
        sqlNetworkArchitecture: z
          .enum([
            'SQL_NETWORK_ARCHITECTURE_UNSPECIFIED',
            'NEW_NETWORK_ARCHITECTURE',
            'OLD_NETWORK_ARCHITECTURE',
          ])
          .exactOptional(),
        state: z
          .enum([
            'SQL_INSTANCE_STATE_UNSPECIFIED',
            'RUNNABLE',
            'SUSPENDED',
            'PENDING_DELETE',
            'PENDING_CREATE',
            'MAINTENANCE',
            'FAILED',
            'ONLINE_MAINTENANCE',
          ])
          .meta({ description: 'The current serving state of the Cloud SQL instance.' })
          .exactOptional(),
        suspensionReason: z
          .array(
            z.enum([
              'SQL_SUSPENSION_REASON_UNSPECIFIED',
              'BILLING_ISSUE',
              'LEGAL_ISSUE',
              'OPERATIONAL_ISSUE',
              'KMS_KEY_ISSUE',
            ]),
          )
          .meta({
            description: 'If the instance state is SUSPENDED, the reason for the suspension.',
          })
          .exactOptional(),
        writeEndpoint: z
          .string()
          .meta({
            description:
              'Output only. The dns name of the primary instance in a replication group.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1ProjectsProjectInstancesInstance: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/instances/{instance}',
      tags: ['instances'],
      description: 'Retrieves a resource containing information about a Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(DatabaseInstanceSchema),
  putV1ProjectsProjectInstancesInstance: oc
    .route({
      method: 'PUT',
      path: '/v1/projects/{project}/instances/{instance}',
      tags: ['instances'],
      description:
        'Updates settings of a Cloud SQL instance. Using this operation might cause your instance to restart.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        availableMaintenanceVersions: z
          .array(z.string())
          .meta({
            description: 'Output only. List all maintenance versions applicable on the instance',
            readOnly: true,
          })
          .exactOptional(),
        backendType: z
          .enum(['SQL_BACKEND_TYPE_UNSPECIFIED', 'FIRST_GEN', 'SECOND_GEN', 'EXTERNAL'])
          .meta({
            description:
              'The backend type. `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
          })
          .exactOptional(),
        connectionName: z
          .string()
          .meta({
            description: 'Connection name of the Cloud SQL instance used in connection strings.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. The time when the instance was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
            readOnly: true,
          })
          .exactOptional(),
        currentDiskSize: z
          .string()
          .meta({
            description:
              'The current disk usage of the instance in bytes. This property has been deprecated. Use the "cloudsql.googleapis.com/database/disk/bytes_used" metric in Cloud Monitoring API instead. Please see [this announcement](https://groups.google.com/d/msg/google-cloud-sql-announce/I_7-F9EBhT0/BtvFtdFeAgAJ) for details.',
            deprecated: true,
          })
          .exactOptional(),
        databaseInstalledVersion: z
          .string()
          .meta({
            description:
              'Output only. Stores the current database version running on the instance including minor version such as `MYSQL_8_0_18`.',
            readOnly: true,
          })
          .exactOptional(),
        databaseVersion: z
          .enum([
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
          ])
          .meta({
            description:
              'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation.',
          })
          .exactOptional(),
        diskEncryptionConfiguration: DiskEncryptionConfigurationSchema.exactOptional(),
        diskEncryptionStatus: DiskEncryptionStatusSchema.exactOptional(),
        dnsName: z
          .string()
          .meta({ description: 'Output only. The dns name of the instance.', readOnly: true })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'This field is deprecated and will be removed from a future version of the API. Use the `settings.settingsVersion` field instead.',
          })
          .exactOptional(),
        failoverReplica: z
          .object({
            available: z
              .boolean()
              .meta({
                description:
                  'The availability status of the failover replica. A false status indicates that the failover replica is out of sync. The primary instance can only failover to the failover replica when the status is true.',
              })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  "The name of the failover replica. If specified at instance creation, a failover replica is created for the instance. The name doesn't include the project ID.",
              })
              .exactOptional(),
          })
          .meta({ description: 'The name and status of the failover replica.' })
          .exactOptional(),
        gceZone: z
          .string()
          .meta({
            description:
              'The Compute Engine zone that the instance is currently serving from. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary zone. WARNING: Changing this might restart the instance.',
          })
          .exactOptional(),
        instanceType: z
          .enum([
            'SQL_INSTANCE_TYPE_UNSPECIFIED',
            'CLOUD_SQL_INSTANCE',
            'ON_PREMISES_INSTANCE',
            'READ_REPLICA_INSTANCE',
          ])
          .meta({ description: 'The instance type.' })
          .exactOptional(),
        ipAddresses: z
          .array(IpMappingSchema)
          .meta({ description: 'The assigned IP addresses for the instance.' })
          .exactOptional(),
        ipv6Address: z
          .string()
          .meta({
            description:
              'The IPv6 address assigned to the instance. (Deprecated) This property was applicable only to First Generation instances.',
            deprecated: true,
          })
          .exactOptional(),
        kind: z.string().meta({ description: 'This is always `sql#instance`.' }).exactOptional(),
        maintenanceVersion: z
          .string()
          .meta({ description: 'The current software version on the instance.' })
          .exactOptional(),
        masterInstanceName: z
          .string()
          .meta({
            description:
              'The name of the instance which will act as primary in the replication setup.',
          })
          .exactOptional(),
        maxDiskSize: z
          .string()
          .meta({
            description: 'The maximum disk size of the instance in bytes.',
            deprecated: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Name of the Cloud SQL instance. This does not include the project ID.',
          })
          .exactOptional(),
        onPremisesConfiguration: OnPremisesConfigurationSchema.exactOptional(),
        outOfDiskReport: SqlOutOfDiskReportSchema.exactOptional(),
        primaryDnsName: z
          .string()
          .meta({
            description: 'Output only. DEPRECATED: please use write_endpoint instead.',
            deprecated: true,
            readOnly: true,
          })
          .exactOptional(),
        pscServiceAttachmentLink: z
          .string()
          .meta({
            description: 'Output only. The link to service attachment of PSC instance.',
            readOnly: true,
          })
          .exactOptional(),
        region: z
          .string()
          .meta({
            description:
              'The geographical region of the Cloud SQL instance. It can be one of the [regions](https://cloud.google.com/sql/docs/mysql/locations#location-r) where Cloud SQL operates: For example, `asia-east1`, `europe-west1`, and `us-central1`. The default value is `us-central1`.',
          })
          .exactOptional(),
        replicaConfiguration: ReplicaConfigurationSchema.exactOptional(),
        replicaNames: z
          .array(z.string())
          .meta({ description: 'The replicas of the instance.' })
          .exactOptional(),
        rootPassword: z
          .string()
          .meta({
            description:
              'Initial root password. Use only on creation. You must set root passwords before you can connect to PostgreSQL instances.',
          })
          .exactOptional(),
        satisfiesPzs: z
          .boolean()
          .meta({
            description: 'The status indicating if instance satisfiesPzs. Reserved for future use.',
          })
          .exactOptional(),
        scheduledMaintenance: SqlScheduledMaintenanceSchema.exactOptional(),
        secondaryGceZone: z
          .string()
          .meta({
            description:
              'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
          })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'The URI of this resource.' }).exactOptional(),
        serverCaCert: SslCertSchema.exactOptional(),
        serviceAccountEmailAddress: z
          .string()
          .meta({
            description:
              'The service account email address assigned to the instance.\\This property is read-only.',
          })
          .exactOptional(),
        settings: SettingsSchema.exactOptional(),
        sqlNetworkArchitecture: z
          .enum([
            'SQL_NETWORK_ARCHITECTURE_UNSPECIFIED',
            'NEW_NETWORK_ARCHITECTURE',
            'OLD_NETWORK_ARCHITECTURE',
          ])
          .exactOptional(),
        state: z
          .enum([
            'SQL_INSTANCE_STATE_UNSPECIFIED',
            'RUNNABLE',
            'SUSPENDED',
            'PENDING_DELETE',
            'PENDING_CREATE',
            'MAINTENANCE',
            'FAILED',
            'ONLINE_MAINTENANCE',
          ])
          .meta({ description: 'The current serving state of the Cloud SQL instance.' })
          .exactOptional(),
        suspensionReason: z
          .array(
            z.enum([
              'SQL_SUSPENSION_REASON_UNSPECIFIED',
              'BILLING_ISSUE',
              'LEGAL_ISSUE',
              'OPERATIONAL_ISSUE',
              'KMS_KEY_ISSUE',
            ]),
          )
          .meta({
            description: 'If the instance state is SUSPENDED, the reason for the suspension.',
          })
          .exactOptional(),
        writeEndpoint: z
          .string()
          .meta({
            description:
              'Output only. The dns name of the primary instance in a replication group.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteV1ProjectsProjectInstancesInstance: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project}/instances/{instance}',
      tags: ['instances'],
      description: 'Deletes a Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema),
  patchV1ProjectsProjectInstancesInstance: oc
    .route({
      method: 'PATCH',
      path: '/v1/projects/{project}/instances/{instance}',
      tags: ['instances'],
      description:
        'Partially updates settings of a Cloud SQL instance by merging the request with the current configuration. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        availableMaintenanceVersions: z
          .array(z.string())
          .meta({
            description: 'Output only. List all maintenance versions applicable on the instance',
            readOnly: true,
          })
          .exactOptional(),
        backendType: z
          .enum(['SQL_BACKEND_TYPE_UNSPECIFIED', 'FIRST_GEN', 'SECOND_GEN', 'EXTERNAL'])
          .meta({
            description:
              'The backend type. `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
          })
          .exactOptional(),
        connectionName: z
          .string()
          .meta({
            description: 'Connection name of the Cloud SQL instance used in connection strings.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. The time when the instance was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
            readOnly: true,
          })
          .exactOptional(),
        currentDiskSize: z
          .string()
          .meta({
            description:
              'The current disk usage of the instance in bytes. This property has been deprecated. Use the "cloudsql.googleapis.com/database/disk/bytes_used" metric in Cloud Monitoring API instead. Please see [this announcement](https://groups.google.com/d/msg/google-cloud-sql-announce/I_7-F9EBhT0/BtvFtdFeAgAJ) for details.',
            deprecated: true,
          })
          .exactOptional(),
        databaseInstalledVersion: z
          .string()
          .meta({
            description:
              'Output only. Stores the current database version running on the instance including minor version such as `MYSQL_8_0_18`.',
            readOnly: true,
          })
          .exactOptional(),
        databaseVersion: z
          .enum([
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
          ])
          .meta({
            description:
              'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation.',
          })
          .exactOptional(),
        diskEncryptionConfiguration: DiskEncryptionConfigurationSchema.exactOptional(),
        diskEncryptionStatus: DiskEncryptionStatusSchema.exactOptional(),
        dnsName: z
          .string()
          .meta({ description: 'Output only. The dns name of the instance.', readOnly: true })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'This field is deprecated and will be removed from a future version of the API. Use the `settings.settingsVersion` field instead.',
          })
          .exactOptional(),
        failoverReplica: z
          .object({
            available: z
              .boolean()
              .meta({
                description:
                  'The availability status of the failover replica. A false status indicates that the failover replica is out of sync. The primary instance can only failover to the failover replica when the status is true.',
              })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  "The name of the failover replica. If specified at instance creation, a failover replica is created for the instance. The name doesn't include the project ID.",
              })
              .exactOptional(),
          })
          .meta({ description: 'The name and status of the failover replica.' })
          .exactOptional(),
        gceZone: z
          .string()
          .meta({
            description:
              'The Compute Engine zone that the instance is currently serving from. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary zone. WARNING: Changing this might restart the instance.',
          })
          .exactOptional(),
        instanceType: z
          .enum([
            'SQL_INSTANCE_TYPE_UNSPECIFIED',
            'CLOUD_SQL_INSTANCE',
            'ON_PREMISES_INSTANCE',
            'READ_REPLICA_INSTANCE',
          ])
          .meta({ description: 'The instance type.' })
          .exactOptional(),
        ipAddresses: z
          .array(IpMappingSchema)
          .meta({ description: 'The assigned IP addresses for the instance.' })
          .exactOptional(),
        ipv6Address: z
          .string()
          .meta({
            description:
              'The IPv6 address assigned to the instance. (Deprecated) This property was applicable only to First Generation instances.',
            deprecated: true,
          })
          .exactOptional(),
        kind: z.string().meta({ description: 'This is always `sql#instance`.' }).exactOptional(),
        maintenanceVersion: z
          .string()
          .meta({ description: 'The current software version on the instance.' })
          .exactOptional(),
        masterInstanceName: z
          .string()
          .meta({
            description:
              'The name of the instance which will act as primary in the replication setup.',
          })
          .exactOptional(),
        maxDiskSize: z
          .string()
          .meta({
            description: 'The maximum disk size of the instance in bytes.',
            deprecated: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Name of the Cloud SQL instance. This does not include the project ID.',
          })
          .exactOptional(),
        onPremisesConfiguration: OnPremisesConfigurationSchema.exactOptional(),
        outOfDiskReport: SqlOutOfDiskReportSchema.exactOptional(),
        primaryDnsName: z
          .string()
          .meta({
            description: 'Output only. DEPRECATED: please use write_endpoint instead.',
            deprecated: true,
            readOnly: true,
          })
          .exactOptional(),
        pscServiceAttachmentLink: z
          .string()
          .meta({
            description: 'Output only. The link to service attachment of PSC instance.',
            readOnly: true,
          })
          .exactOptional(),
        region: z
          .string()
          .meta({
            description:
              'The geographical region of the Cloud SQL instance. It can be one of the [regions](https://cloud.google.com/sql/docs/mysql/locations#location-r) where Cloud SQL operates: For example, `asia-east1`, `europe-west1`, and `us-central1`. The default value is `us-central1`.',
          })
          .exactOptional(),
        replicaConfiguration: ReplicaConfigurationSchema.exactOptional(),
        replicaNames: z
          .array(z.string())
          .meta({ description: 'The replicas of the instance.' })
          .exactOptional(),
        rootPassword: z
          .string()
          .meta({
            description:
              'Initial root password. Use only on creation. You must set root passwords before you can connect to PostgreSQL instances.',
          })
          .exactOptional(),
        satisfiesPzs: z
          .boolean()
          .meta({
            description: 'The status indicating if instance satisfiesPzs. Reserved for future use.',
          })
          .exactOptional(),
        scheduledMaintenance: SqlScheduledMaintenanceSchema.exactOptional(),
        secondaryGceZone: z
          .string()
          .meta({
            description:
              'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
          })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'The URI of this resource.' }).exactOptional(),
        serverCaCert: SslCertSchema.exactOptional(),
        serviceAccountEmailAddress: z
          .string()
          .meta({
            description:
              'The service account email address assigned to the instance.\\This property is read-only.',
          })
          .exactOptional(),
        settings: SettingsSchema.exactOptional(),
        sqlNetworkArchitecture: z
          .enum([
            'SQL_NETWORK_ARCHITECTURE_UNSPECIFIED',
            'NEW_NETWORK_ARCHITECTURE',
            'OLD_NETWORK_ARCHITECTURE',
          ])
          .exactOptional(),
        state: z
          .enum([
            'SQL_INSTANCE_STATE_UNSPECIFIED',
            'RUNNABLE',
            'SUSPENDED',
            'PENDING_DELETE',
            'PENDING_CREATE',
            'MAINTENANCE',
            'FAILED',
            'ONLINE_MAINTENANCE',
          ])
          .meta({ description: 'The current serving state of the Cloud SQL instance.' })
          .exactOptional(),
        suspensionReason: z
          .array(
            z.enum([
              'SQL_SUSPENSION_REASON_UNSPECIFIED',
              'BILLING_ISSUE',
              'LEGAL_ISSUE',
              'OPERATIONAL_ISSUE',
              'KMS_KEY_ISSUE',
            ]),
          )
          .meta({
            description: 'If the instance state is SUSPENDED, the reason for the suspension.',
          })
          .exactOptional(),
        writeEndpoint: z
          .string()
          .meta({
            description:
              'Output only. The dns name of the primary instance in a replication group.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1ProjectsProjectInstancesInstanceAddServerCa: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/addServerCa',
      tags: ['instances'],
      description:
        'Adds a new trusted Certificate Authority (CA) version for the specified instance. Required to prepare for a certificate rotation. If a CA version was previously added but never used in a certificate rotation, this operation replaces that version. There cannot be more than one CA version waiting to be rotated in.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1ProjectsProjectInstancesInstanceBackupRuns: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/instances/{instance}/backupRuns',
      tags: ['backupRuns'],
      description:
        'Lists all backup runs associated with the project or a given instance and configuration in the reverse chronological order of the backup initiation time.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(BackupRunsListResponseSchema),
  postV1ProjectsProjectInstancesInstanceBackupRuns: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/backupRuns',
      tags: ['backupRuns'],
      description: 'Creates a new backup run on demand.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        backupKind: z
          .enum(['SQL_BACKUP_KIND_UNSPECIFIED', 'SNAPSHOT', 'PHYSICAL'])
          .meta({ description: 'Specifies the kind of backup, PHYSICAL or DEFAULT_SNAPSHOT.' })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The description of this run, only applicable to on-demand backups.',
          })
          .exactOptional(),
        diskEncryptionConfiguration: DiskEncryptionConfigurationSchema.exactOptional(),
        diskEncryptionStatus: DiskEncryptionStatusSchema.exactOptional(),
        endTime: z
          .string()
          .meta({
            description:
              'The time the backup operation completed in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
          })
          .exactOptional(),
        enqueuedTime: z
          .string()
          .meta({
            description:
              'The time the run was enqueued in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
          })
          .exactOptional(),
        error: OperationErrorSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The identifier for this backup run. Unique only for a specific Cloud SQL instance.',
          })
          .exactOptional(),
        kind: z.string().meta({ description: 'This is always `sql#backupRun`.' }).exactOptional(),
        location: z.string().meta({ description: 'Location of the backups.' }).exactOptional(),
        selfLink: z.string().meta({ description: 'The URI of this resource.' }).exactOptional(),
        startTime: z
          .string()
          .meta({
            description:
              'The time the backup operation actually started in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
          })
          .exactOptional(),
        status: z
          .enum([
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
          ])
          .meta({ description: 'The status of this run.' })
          .exactOptional(),
        timeZone: z
          .string()
          .meta({
            description:
              'Backup time zone to prevent restores to an instance with a different time zone. Now relevant only for SQL Server.',
          })
          .exactOptional(),
        type: z
          .enum(['SQL_BACKUP_RUN_TYPE_UNSPECIFIED', 'AUTOMATED', 'ON_DEMAND'])
          .meta({
            description:
              'The type of this run; can be either "AUTOMATED" or "ON_DEMAND" or "FINAL". This field defaults to "ON_DEMAND" and is ignored, when specified for insert requests.',
          })
          .exactOptional(),
        windowStartTime: z
          .string()
          .meta({
            description:
              'The start time of the backup window during which this the backup was attempted in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1ProjectsProjectInstancesInstanceBackupRunsId: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/instances/{instance}/backupRuns/{id}',
      tags: ['backupRuns'],
      description: 'Retrieves a resource containing information about a backup run.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(BackupRunSchema),
  deleteV1ProjectsProjectInstancesInstanceBackupRunsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project}/instances/{instance}/backupRuns/{id}',
      tags: ['backupRuns'],
      description: 'Deletes the backup taken by a backup run.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1ProjectsProjectInstancesInstanceClone: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/clone',
      tags: ['instances'],
      description:
        'Creates a Cloud SQL instance as a clone of the source instance. Using this operation might cause your instance to restart.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        cloneContext: CloneContextSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1ProjectsProjectInstancesInstanceConnectSettings: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/instances/{instance}/connectSettings',
      tags: ['connect'],
      description: 'Retrieves connect settings about a Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        readTime: z.string().exactOptional(),
      }),
    )
    .output(ConnectSettingsSchema),
  postV1ProjectsProjectInstancesInstanceCreateEphemeral: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/createEphemeral',
      tags: ['sslCerts'],
      description:
        'Generates a short-lived X509 certificate containing the provided public key and signed by a private key specific to the target instance. Users may use the certificate to authenticate as themselves when connecting to the database.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        public_key: z
          .string()
          .meta({ description: 'PEM encoded public key to include in the signed certificate.' })
          .exactOptional(),
      }),
    )
    .output(SslCertSchema),
  getV1ProjectsProjectInstancesInstanceDatabases: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/instances/{instance}/databases',
      tags: ['databases'],
      description: 'Lists databases in the specified Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(DatabasesListResponseSchema),
  postV1ProjectsProjectInstancesInstanceDatabases: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/databases',
      tags: ['databases'],
      description:
        "Inserts a resource containing information about a database inside a Cloud SQL instance. **Note:** You can't modify the default character set and collation.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        charset: z.string().meta({ description: 'The Cloud SQL charset value.' }).exactOptional(),
        collation: z
          .string()
          .meta({ description: 'The Cloud SQL collation value.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'This field is deprecated and will be removed from a future version of the API.',
          })
          .exactOptional(),
        kind: z.string().meta({ description: 'This is always `sql#database`.' }).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.',
          })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'The URI of this resource.' }).exactOptional(),
        sqlserverDatabaseDetails: SqlServerDatabaseDetailsSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1ProjectsProjectInstancesInstanceDatabasesDatabase: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/instances/{instance}/databases/{database}',
      tags: ['databases'],
      description:
        'Retrieves a resource containing information about a database inside a Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        database: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(DatabaseSchema),
  putV1ProjectsProjectInstancesInstanceDatabasesDatabase: oc
    .route({
      method: 'PUT',
      path: '/v1/projects/{project}/instances/{instance}/databases/{database}',
      tags: ['databases'],
      description:
        'Updates a resource containing information about a database inside a Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        database: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        charset: z.string().meta({ description: 'The Cloud SQL charset value.' }).exactOptional(),
        collation: z
          .string()
          .meta({ description: 'The Cloud SQL collation value.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'This field is deprecated and will be removed from a future version of the API.',
          })
          .exactOptional(),
        kind: z.string().meta({ description: 'This is always `sql#database`.' }).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.',
          })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'The URI of this resource.' }).exactOptional(),
        sqlserverDatabaseDetails: SqlServerDatabaseDetailsSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteV1ProjectsProjectInstancesInstanceDatabasesDatabase: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project}/instances/{instance}/databases/{database}',
      tags: ['databases'],
      description: 'Deletes a database from a Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        database: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema),
  patchV1ProjectsProjectInstancesInstanceDatabasesDatabase: oc
    .route({
      method: 'PATCH',
      path: '/v1/projects/{project}/instances/{instance}/databases/{database}',
      tags: ['databases'],
      description:
        'Partially updates a resource containing information about a database inside a Cloud SQL instance. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        database: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        charset: z.string().meta({ description: 'The Cloud SQL charset value.' }).exactOptional(),
        collation: z
          .string()
          .meta({ description: 'The Cloud SQL collation value.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'This field is deprecated and will be removed from a future version of the API.',
          })
          .exactOptional(),
        kind: z.string().meta({ description: 'This is always `sql#database`.' }).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.',
          })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'The URI of this resource.' }).exactOptional(),
        sqlserverDatabaseDetails: SqlServerDatabaseDetailsSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1ProjectsProjectInstancesInstanceDemote: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/demote',
      tags: ['instances'],
      description:
        'Demotes an existing standalone instance to be a Cloud SQL read replica for an external database server.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        demoteContext: DemoteContextSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1ProjectsProjectInstancesInstanceDemoteMaster: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/demoteMaster',
      tags: ['instances'],
      description:
        'Demotes the stand-alone instance to be a Cloud SQL read replica for an external database server.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        demoteMasterContext: DemoteMasterContextSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1ProjectsProjectInstancesInstanceExport: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/export',
      tags: ['instances'],
      description:
        'Exports data from a Cloud SQL instance to a Cloud Storage bucket as a SQL dump or CSV file.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        exportContext: ExportContextSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1ProjectsProjectInstancesInstanceFailover: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/failover',
      tags: ['instances'],
      description:
        'Initiates a manual failover of a high availability (HA) primary instance to a standby instance, which becomes the primary instance. Users are then rerouted to the new primary. For more information, see the [Overview of high availability](https://cloud.google.com/sql/docs/mysql/high-availability) page in the Cloud SQL documentation. If using Legacy HA (MySQL only), this causes the instance to failover to its failover replica instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        failoverContext: FailoverContextSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1ProjectsProjectInstancesInstanceGetDiskShrinkConfig: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/instances/{instance}/getDiskShrinkConfig',
      tags: ['projects'],
      description: 'Get Disk Shrink Config for a given instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(SqlInstancesGetDiskShrinkConfigResponseSchema),
  getV1ProjectsProjectInstancesInstanceGetLatestRecoveryTime: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/instances/{instance}/getLatestRecoveryTime',
      tags: ['projects'],
      description: 'Get Latest Recovery Time for a given instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(SqlInstancesGetLatestRecoveryTimeResponseSchema),
  postV1ProjectsProjectInstancesInstanceImport: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/import',
      tags: ['instances'],
      description:
        'Imports data into a Cloud SQL instance from a SQL dump or CSV file in Cloud Storage.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        importContext: ImportContextSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1ProjectsProjectInstancesInstanceListServerCas: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/instances/{instance}/listServerCas',
      tags: ['instances'],
      description:
        'Lists all of the trusted Certificate Authorities (CAs) for the specified instance. There can be up to three CAs listed: the CA that was used to sign the certificate that is currently in use, a CA that has been added but not yet used to sign a certificate, and a CA used to sign a certificate that has previously rotated out.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(InstancesListServerCasResponseSchema),
  postV1ProjectsProjectInstancesInstancePerformDiskShrink: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/performDiskShrink',
      tags: ['projects'],
      description: 'Perform Disk Shrink on primary instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        targetSizeGb: z
          .string()
          .meta({ description: 'The target disk shrink size in GigaBytes.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1ProjectsProjectInstancesInstancePromoteReplica: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/promoteReplica',
      tags: ['instances'],
      description:
        'Promotes the read replica instance to be a stand-alone Cloud SQL instance. Using this operation might cause your instance to restart.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        failover: z.stringbool().exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1ProjectsProjectInstancesInstanceReencrypt: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/reencrypt',
      tags: ['instances'],
      description: 'Reencrypt CMEK instance with latest key version.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        backupReencryptionConfig: BackupReencryptionConfigSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1ProjectsProjectInstancesInstanceRescheduleMaintenance: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/rescheduleMaintenance',
      tags: ['projects'],
      description: 'Reschedules the maintenance on the given instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        reschedule: RescheduleSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1ProjectsProjectInstancesInstanceResetReplicaSize: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/resetReplicaSize',
      tags: ['projects'],
      description: 'Reset Replica Size to primary instance disk size.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1ProjectsProjectInstancesInstanceResetSslConfig: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/resetSslConfig',
      tags: ['instances'],
      description:
        'Deletes all client certificates and generates a new server SSL certificate for the instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1ProjectsProjectInstancesInstanceRestart: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/restart',
      tags: ['instances'],
      description: 'Restarts a Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1ProjectsProjectInstancesInstanceRestoreBackup: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/restoreBackup',
      tags: ['instances'],
      description:
        'Restores a backup of a Cloud SQL instance. Using this operation might cause your instance to restart.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        restoreBackupContext: RestoreBackupContextSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1ProjectsProjectInstancesInstanceRotateServerCa: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/rotateServerCa',
      tags: ['instances'],
      description:
        'Rotates the server certificate to one signed by the Certificate Authority (CA) version previously added with the addServerCA method.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        rotateServerCaContext: RotateServerCaContextSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1ProjectsProjectInstancesInstanceSslCerts: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/instances/{instance}/sslCerts',
      tags: ['sslCerts'],
      description: 'Lists all of the current SSL certificates for the instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(SslCertsListResponseSchema),
  postV1ProjectsProjectInstancesInstanceSslCerts: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/sslCerts',
      tags: ['sslCerts'],
      description:
        'Creates an SSL certificate and returns it along with the private key and server certificate authority. The new certificate will not be usable until the instance is restarted.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        commonName: z
          .string()
          .meta({
            description:
              'User supplied name. Must be a distinct name from the other certificates for this instance.',
          })
          .exactOptional(),
      }),
    )
    .output(SslCertsInsertResponseSchema),
  getV1ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/instances/{instance}/sslCerts/{sha1Fingerprint}',
      tags: ['sslCerts'],
      description:
        'Retrieves a particular SSL certificate. Does not include the private key (required for usage). The private key must be saved from the response to initial creation.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        sha1Fingerprint: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(SslCertSchema),
  deleteV1ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project}/instances/{instance}/sslCerts/{sha1Fingerprint}',
      tags: ['sslCerts'],
      description:
        'Deletes the SSL certificate. For First Generation instances, the certificate remains valid until the instance is restarted.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        sha1Fingerprint: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1ProjectsProjectInstancesInstanceStartExternalSync: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/startExternalSync',
      tags: ['projects'],
      description: 'Start External primary instance migration.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        mysqlSyncConfig: MySqlSyncConfigSchema.exactOptional(),
        skipVerification: z
          .boolean()
          .meta({ description: 'Whether to skip the verification step (VESS).' })
          .exactOptional(),
        syncMode: z
          .enum(['EXTERNAL_SYNC_MODE_UNSPECIFIED', 'ONLINE', 'OFFLINE'])
          .meta({ description: 'External sync mode.' })
          .exactOptional(),
        syncParallelLevel: z
          .enum(['EXTERNAL_SYNC_PARALLEL_LEVEL_UNSPECIFIED', 'MIN', 'OPTIMAL', 'MAX'])
          .meta({
            description:
              'Optional. Parallel level for initial data sync. Currently only applicable for MySQL.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1ProjectsProjectInstancesInstanceStartReplica: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/startReplica',
      tags: ['instances'],
      description: 'Starts the replication in the read replica instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1ProjectsProjectInstancesInstanceStopReplica: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/stopReplica',
      tags: ['instances'],
      description: 'Stops the replication in the read replica instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1ProjectsProjectInstancesInstanceSwitchover: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/switchover',
      tags: ['instances'],
      description: 'Switches over from the primary instance to the replica instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dbTimeout: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1ProjectsProjectInstancesInstanceTruncateLog: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/truncateLog',
      tags: ['instances'],
      description: 'Truncate MySQL general and slow query log tables MySQL only.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        truncateLogContext: TruncateLogContextSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1ProjectsProjectInstancesInstanceUsers: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/instances/{instance}/users',
      tags: ['users'],
      description: 'Lists users in the specified Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(UsersListResponseSchema),
  postV1ProjectsProjectInstancesInstanceUsers: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/users',
      tags: ['users'],
      description: 'Creates a new user in a Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dualPasswordType: z
          .enum([
            'DUAL_PASSWORD_TYPE_UNSPECIFIED',
            'NO_MODIFY_DUAL_PASSWORD',
            'NO_DUAL_PASSWORD',
            'DUAL_PASSWORD',
          ])
          .meta({ description: 'Dual password status for the user.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'This field is deprecated and will be removed from a future version of the API.',
          })
          .exactOptional(),
        host: z
          .string()
          .meta({
            description:
              "Optional. The host from which the user can connect. For `insert` operations, host defaults to an empty string. For `update` operations, host is specified as part of the request URL. The host name cannot be updated after insertion. For a MySQL instance, it's required; for a PostgreSQL or SQL Server instance, it's optional.",
          })
          .exactOptional(),
        kind: z.string().meta({ description: 'This is always `sql#user`.' }).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the user in the Cloud SQL instance. Can be omitted for `update` because it is already specified in the URL.',
          })
          .exactOptional(),
        password: z.string().meta({ description: 'The password for the user.' }).exactOptional(),
        passwordPolicy: UserPasswordValidationPolicySchema.exactOptional(),
        sqlserverUserDetails: SqlServerUserDetailsSchema.exactOptional(),
        type: z
          .enum([
            'BUILT_IN',
            'CLOUD_IAM_USER',
            'CLOUD_IAM_SERVICE_ACCOUNT',
            'CLOUD_IAM_GROUP',
            'CLOUD_IAM_GROUP_USER',
            'CLOUD_IAM_GROUP_SERVICE_ACCOUNT',
          ])
          .meta({
            description:
              "The user type. It determines the method to authenticate the user during login. The default is the database's built-in user type.",
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  putV1ProjectsProjectInstancesInstanceUsers: oc
    .route({
      method: 'PUT',
      path: '/v1/projects/{project}/instances/{instance}/users',
      tags: ['users'],
      description: 'Updates an existing user in a Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        host: z.string().exactOptional(),
        name: z.string().exactOptional(),
        dualPasswordType: z
          .enum([
            'DUAL_PASSWORD_TYPE_UNSPECIFIED',
            'NO_MODIFY_DUAL_PASSWORD',
            'NO_DUAL_PASSWORD',
            'DUAL_PASSWORD',
          ])
          .meta({ description: 'Dual password status for the user.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'This field is deprecated and will be removed from a future version of the API.',
          })
          .exactOptional(),
        kind: z.string().meta({ description: 'This is always `sql#user`.' }).exactOptional(),
        password: z.string().meta({ description: 'The password for the user.' }).exactOptional(),
        passwordPolicy: UserPasswordValidationPolicySchema.exactOptional(),
        sqlserverUserDetails: SqlServerUserDetailsSchema.exactOptional(),
        type: z
          .enum([
            'BUILT_IN',
            'CLOUD_IAM_USER',
            'CLOUD_IAM_SERVICE_ACCOUNT',
            'CLOUD_IAM_GROUP',
            'CLOUD_IAM_GROUP_USER',
            'CLOUD_IAM_GROUP_SERVICE_ACCOUNT',
          ])
          .meta({
            description:
              "The user type. It determines the method to authenticate the user during login. The default is the database's built-in user type.",
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteV1ProjectsProjectInstancesInstanceUsers: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project}/instances/{instance}/users',
      tags: ['users'],
      description: 'Deletes a user from a Cloud SQL instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        host: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1ProjectsProjectInstancesInstanceUsersName: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/instances/{instance}/users/{name}',
      tags: ['users'],
      description: 'Retrieves a resource containing information about a user.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        host: z.string().exactOptional(),
      }),
    )
    .output(UserSchema),
  postV1ProjectsProjectInstancesInstanceVerifyExternalSyncSettings: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}/verifyExternalSyncSettings',
      tags: ['projects'],
      description: 'Verify External primary instance external sync settings.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        mysqlSyncConfig: MySqlSyncConfigSchema.exactOptional(),
        syncMode: z
          .enum(['EXTERNAL_SYNC_MODE_UNSPECIFIED', 'ONLINE', 'OFFLINE'])
          .meta({ description: 'External sync mode' })
          .exactOptional(),
        verifyConnectionOnly: z
          .boolean()
          .meta({ description: 'Flag to enable verifying connection only' })
          .exactOptional(),
        verifyReplicationOnly: z
          .boolean()
          .meta({
            description: 'Optional. Flag to verify settings required by replication setup only',
          })
          .exactOptional(),
      }),
    )
    .output(SqlInstancesVerifyExternalSyncSettingsResponseSchema),
  postV1ProjectsProjectInstancesInstanceGenerateEphemeralCert: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/instances/{instance}:generateEphemeralCert',
      tags: ['connect'],
      description:
        'Generates a short-lived X509 certificate containing the provided public key and signed by a private key specific to the target instance. Users may use the certificate to authenticate as themselves when connecting to the database.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        instance: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        public_key: z
          .string()
          .meta({ description: 'PEM encoded public key to include in the signed certificate.' })
          .exactOptional(),
        readTime: z
          .string()
          .meta({
            description:
              'Optional. Optional snapshot read timestamp to trade freshness for performance.',
          })
          .exactOptional(),
        validDuration: z
          .string()
          .meta({ description: 'Optional. If set, it will contain the cert valid duration.' })
          .exactOptional(),
      }),
    )
    .output(GenerateEphemeralCertResponseSchema),
  getV1ProjectsProjectOperations: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/operations',
      tags: ['operations'],
      description:
        'Lists all instance operations that have been performed on the given Cloud SQL instance in the reverse chronological order of the start time.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        instance: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(OperationsListResponseSchema),
  getV1ProjectsProjectOperationsOperation: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/operations/{operation}',
      tags: ['operations'],
      description: 'Retrieves an instance operation that has been performed on an instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        operation: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1ProjectsProjectOperationsOperationCancel: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project}/operations/{operation}/cancel',
      tags: ['operations'],
      description: 'Cancels an instance operation that has been performed on an instance.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        operation: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  getV1ProjectsProjectTiers: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project}/tiers',
      tags: ['tiers'],
      description:
        'Lists all available machine types (tiers) for Cloud SQL, for example, `db-custom-1-3840`. For more information, see https://cloud.google.com/sql/pricing.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        project: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(TiersListResponseSchema),
}
