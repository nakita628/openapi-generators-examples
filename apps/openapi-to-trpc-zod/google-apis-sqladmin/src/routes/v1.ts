import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Flags: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        databaseVersion: z.string().exactOptional(),
      }),
    )
    .output(FlagsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstances: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        filter: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(InstancesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstances: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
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
        diskEncryptionConfiguration: DiskEncryptionConfigurationSchema.meta({
          description: 'Disk encryption configuration specific to an instance.',
        }).exactOptional(),
        diskEncryptionStatus: DiskEncryptionStatusSchema.meta({
          description: 'Disk encryption status specific to an instance.',
        }).exactOptional(),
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
        onPremisesConfiguration: OnPremisesConfigurationSchema.meta({
          description: 'Configuration specific to on-premises instances.',
        }).exactOptional(),
        outOfDiskReport: SqlOutOfDiskReportSchema.meta({
          description:
            'This field represents the report generated by the proactive database wellness job for OutOfDisk issues. * Writers: * the proactive database wellness job for OOD. * Readers: * the proactive database wellness job',
        }).exactOptional(),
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
        replicaConfiguration: ReplicaConfigurationSchema.meta({
          description: 'Configuration specific to failover replicas and read replicas.',
        }).exactOptional(),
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
        scheduledMaintenance: SqlScheduledMaintenanceSchema.meta({
          description: 'The start time of any upcoming scheduled maintenance for this instance.',
        }).exactOptional(),
        secondaryGceZone: z
          .string()
          .meta({
            description:
              'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
          })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'The URI of this resource.' }).exactOptional(),
        serverCaCert: SslCertSchema.meta({ description: 'SSL configuration.' }).exactOptional(),
        serviceAccountEmailAddress: z
          .string()
          .meta({
            description:
              'The service account email address assigned to the instance.\\This property is read-only.',
          })
          .exactOptional(),
        settings: SettingsSchema.meta({ description: 'The user settings.' }).exactOptional(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstance: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
      }),
    )
    .output(DatabaseInstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectInstancesInstance: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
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
        diskEncryptionConfiguration: DiskEncryptionConfigurationSchema.meta({
          description: 'Disk encryption configuration specific to an instance.',
        }).exactOptional(),
        diskEncryptionStatus: DiskEncryptionStatusSchema.meta({
          description: 'Disk encryption status specific to an instance.',
        }).exactOptional(),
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
        onPremisesConfiguration: OnPremisesConfigurationSchema.meta({
          description: 'Configuration specific to on-premises instances.',
        }).exactOptional(),
        outOfDiskReport: SqlOutOfDiskReportSchema.meta({
          description:
            'This field represents the report generated by the proactive database wellness job for OutOfDisk issues. * Writers: * the proactive database wellness job for OOD. * Readers: * the proactive database wellness job',
        }).exactOptional(),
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
        replicaConfiguration: ReplicaConfigurationSchema.meta({
          description: 'Configuration specific to failover replicas and read replicas.',
        }).exactOptional(),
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
        scheduledMaintenance: SqlScheduledMaintenanceSchema.meta({
          description: 'The start time of any upcoming scheduled maintenance for this instance.',
        }).exactOptional(),
        secondaryGceZone: z
          .string()
          .meta({
            description:
              'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
          })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'The URI of this resource.' }).exactOptional(),
        serverCaCert: SslCertSchema.meta({ description: 'SSL configuration.' }).exactOptional(),
        serviceAccountEmailAddress: z
          .string()
          .meta({
            description:
              'The service account email address assigned to the instance.\\This property is read-only.',
          })
          .exactOptional(),
        settings: SettingsSchema.meta({ description: 'The user settings.' }).exactOptional(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectInstancesInstance: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectInstancesInstance: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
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
        diskEncryptionConfiguration: DiskEncryptionConfigurationSchema.meta({
          description: 'Disk encryption configuration specific to an instance.',
        }).exactOptional(),
        diskEncryptionStatus: DiskEncryptionStatusSchema.meta({
          description: 'Disk encryption status specific to an instance.',
        }).exactOptional(),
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
        onPremisesConfiguration: OnPremisesConfigurationSchema.meta({
          description: 'Configuration specific to on-premises instances.',
        }).exactOptional(),
        outOfDiskReport: SqlOutOfDiskReportSchema.meta({
          description:
            'This field represents the report generated by the proactive database wellness job for OutOfDisk issues. * Writers: * the proactive database wellness job for OOD. * Readers: * the proactive database wellness job',
        }).exactOptional(),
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
        replicaConfiguration: ReplicaConfigurationSchema.meta({
          description: 'Configuration specific to failover replicas and read replicas.',
        }).exactOptional(),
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
        scheduledMaintenance: SqlScheduledMaintenanceSchema.meta({
          description: 'The start time of any upcoming scheduled maintenance for this instance.',
        }).exactOptional(),
        secondaryGceZone: z
          .string()
          .meta({
            description:
              'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
          })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'The URI of this resource.' }).exactOptional(),
        serverCaCert: SslCertSchema.meta({ description: 'SSL configuration.' }).exactOptional(),
        serviceAccountEmailAddress: z
          .string()
          .meta({
            description:
              'The service account email address assigned to the instance.\\This property is read-only.',
          })
          .exactOptional(),
        settings: SettingsSchema.meta({ description: 'The user settings.' }).exactOptional(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceAddServerCa: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceBackupRuns: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(BackupRunsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceBackupRuns: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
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
        diskEncryptionConfiguration: DiskEncryptionConfigurationSchema.meta({
          description: 'Encryption configuration specific to a backup.',
        }).exactOptional(),
        diskEncryptionStatus: DiskEncryptionStatusSchema.meta({
          description: 'Encryption status specific to a backup.',
        }).exactOptional(),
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
        error: OperationErrorSchema.meta({
          description:
            'Information about why the backup operation failed. This is only present if the run has the FAILED status.',
        }).exactOptional(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceBackupRunsId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        id: z.string(),
      }),
    )
    .output(BackupRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectInstancesInstanceBackupRunsId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        id: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceClone: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        cloneContext: CloneContextSchema.meta({
          description: 'Contains details about the clone operation.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceConnectSettings: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        readTime: z.string().exactOptional(),
      }),
    )
    .output(ConnectSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceCreateEphemeral: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        public_key: z
          .string()
          .meta({ description: 'PEM encoded public key to include in the signed certificate.' })
          .exactOptional(),
      }),
    )
    .output(SslCertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceDatabases: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
      }),
    )
    .output(DatabasesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceDatabases: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceDatabasesDatabase: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        database: z.string(),
      }),
    )
    .output(DatabaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectInstancesInstanceDatabasesDatabase: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        database: z.string(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectInstancesInstanceDatabasesDatabase: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        database: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectInstancesInstanceDatabasesDatabase: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        database: z.string(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceDemote: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        demoteContext: DemoteContextSchema.meta({
          description: 'Required. Contains details about the demote operation.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceDemoteMaster: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        demoteMasterContext: DemoteMasterContextSchema.meta({
          description: 'Contains details about the demoteMaster operation.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceExport: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        exportContext: ExportContextSchema.meta({
          description: 'Contains details about the export operation.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceFailover: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        failoverContext: FailoverContextSchema.meta({
          description: 'Failover Context.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceGetDiskShrinkConfig: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
      }),
    )
    .output(SqlInstancesGetDiskShrinkConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceGetLatestRecoveryTime: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
      }),
    )
    .output(SqlInstancesGetLatestRecoveryTimeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceImport: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        importContext: ImportContextSchema.meta({
          description: 'Contains details about the import operation.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceListServerCas: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
      }),
    )
    .output(InstancesListServerCasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstancePerformDiskShrink: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        targetSizeGb: z
          .string()
          .meta({ description: 'The target disk shrink size in GigaBytes.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstancePromoteReplica: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        failover: z.boolean().exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceReencrypt: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        backupReencryptionConfig: BackupReencryptionConfigSchema.meta({
          description: 'Configuration specific to backup re-encryption',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceRescheduleMaintenance: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        reschedule: RescheduleSchema.meta({
          description: 'Required. The type of the reschedule the user wants.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceResetReplicaSize: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceResetSslConfig: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceRestart: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceRestoreBackup: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        restoreBackupContext: RestoreBackupContextSchema.meta({
          description: 'Parameters required to perform the restore backup operation.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceRotateServerCa: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        rotateServerCaContext: RotateServerCaContextSchema.meta({
          description: 'Contains details about the rotate server CA operation.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceSslCerts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
      }),
    )
    .output(SslCertsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceSslCerts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        commonName: z
          .string()
          .meta({
            description:
              'User supplied name. Must be a distinct name from the other certificates for this instance.',
          })
          .exactOptional(),
      }),
    )
    .output(SslCertsInsertResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        sha1Fingerprint: z.string(),
      }),
    )
    .output(SslCertSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        sha1Fingerprint: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceStartExternalSync: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        mysqlSyncConfig: MySqlSyncConfigSchema.meta({
          description: 'MySQL-specific settings for start external sync.',
        }).exactOptional(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceStartReplica: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceStopReplica: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceSwitchover: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        dbTimeout: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceTruncateLog: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        truncateLogContext: TruncateLogContextSchema.meta({
          description: 'Contains details about the truncate log operation.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceUsers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
      }),
    )
    .output(UsersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectInstancesInstanceUsers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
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
        passwordPolicy: UserPasswordValidationPolicySchema.meta({
          description: 'User level password validation policy.',
        }).exactOptional(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceUsers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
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
        passwordPolicy: UserPasswordValidationPolicySchema.meta({
          description: 'User level password validation policy.',
        }).exactOptional(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectInstancesInstanceUsers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        host: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceUsersName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        name: z.string(),
        host: z.string().exactOptional(),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceVerifyExternalSyncSettings: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
        mysqlSyncConfig: MySqlSyncConfigSchema.meta({
          description: 'Optional. MySQL-specific settings for start external sync.',
        }).exactOptional(),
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
    .output(SqlInstancesVerifyExternalSyncSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceGenerateEphemeralCert: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string(),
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
    .output(GenerateEphemeralCertResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectOperations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        instance: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(OperationsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectOperationsOperation: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        operation: z.string(),
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectOperationsOperationCancel: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        operation: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectTiers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
      }),
    )
    .output(TiersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
