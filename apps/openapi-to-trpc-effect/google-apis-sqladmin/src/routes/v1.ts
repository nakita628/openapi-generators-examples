import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          databaseVersion: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlagsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InstancesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          availableMaintenanceVersions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Output only. List all maintenance versions applicable on the instance',
              readOnly: true,
            }),
          ),
          backendType: Schema.optionalKey(
            Schema.Literals([
              'SQL_BACKEND_TYPE_UNSPECIFIED',
              'FIRST_GEN',
              'SECOND_GEN',
              'EXTERNAL',
            ]).annotate({
              description:
                'The backend type. `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
            }),
          ),
          connectionName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Connection name of the Cloud SQL instance used in connection strings.',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The time when the instance was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
              readOnly: true,
            }),
          ),
          currentDiskSize: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The current disk usage of the instance in bytes. This property has been deprecated. Use the "cloudsql.googleapis.com/database/disk/bytes_used" metric in Cloud Monitoring API instead. Please see [this announcement](https://groups.google.com/d/msg/google-cloud-sql-announce/I_7-F9EBhT0/BtvFtdFeAgAJ) for details.',
              jsonSchemaDeprecated: true,
            }),
          ),
          databaseInstalledVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Stores the current database version running on the instance including minor version such as `MYSQL_8_0_18`.',
              readOnly: true,
            }),
          ),
          databaseVersion: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation.',
            }),
          ),
          diskEncryptionConfiguration: Schema.optionalKey(
            DiskEncryptionConfigurationSchema.annotate({
              description: 'Disk encryption configuration specific to an instance.',
            }),
          ),
          diskEncryptionStatus: Schema.optionalKey(
            DiskEncryptionStatusSchema.annotate({
              description: 'Disk encryption status specific to an instance.',
            }),
          ),
          dnsName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The dns name of the instance.',
              readOnly: true,
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This field is deprecated and will be removed from a future version of the API. Use the `settings.settingsVersion` field instead.',
            }),
          ),
          failoverReplica: Schema.optionalKey(
            Schema.Struct({
              available: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'The availability status of the failover replica. A false status indicates that the failover replica is out of sync. The primary instance can only failover to the failover replica when the status is true.',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The name of the failover replica. If specified at instance creation, a failover replica is created for the instance. The name doesn't include the project ID.",
                }),
              ),
            }).annotate({ description: 'The name and status of the failover replica.' }),
          ),
          gceZone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Compute Engine zone that the instance is currently serving from. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary zone. WARNING: Changing this might restart the instance.',
            }),
          ),
          instanceType: Schema.optionalKey(
            Schema.Literals([
              'SQL_INSTANCE_TYPE_UNSPECIFIED',
              'CLOUD_SQL_INSTANCE',
              'ON_PREMISES_INSTANCE',
              'READ_REPLICA_INSTANCE',
            ]).annotate({ description: 'The instance type.' }),
          ),
          ipAddresses: Schema.optionalKey(
            Schema.Array(IpMappingSchema).annotate({
              description: 'The assigned IP addresses for the instance.',
            }),
          ),
          ipv6Address: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The IPv6 address assigned to the instance. (Deprecated) This property was applicable only to First Generation instances.',
              jsonSchemaDeprecated: true,
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({ description: 'This is always `sql#instance`.' }),
          ),
          maintenanceVersion: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The current software version on the instance.',
            }),
          ),
          masterInstanceName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the instance which will act as primary in the replication setup.',
            }),
          ),
          maxDiskSize: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The maximum disk size of the instance in bytes.',
              jsonSchemaDeprecated: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the Cloud SQL instance. This does not include the project ID.',
            }),
          ),
          onPremisesConfiguration: Schema.optionalKey(
            OnPremisesConfigurationSchema.annotate({
              description: 'Configuration specific to on-premises instances.',
            }),
          ),
          outOfDiskReport: Schema.optionalKey(
            SqlOutOfDiskReportSchema.annotate({
              description:
                'This field represents the report generated by the proactive database wellness job for OutOfDisk issues. * Writers: * the proactive database wellness job for OOD. * Readers: * the proactive database wellness job',
            }),
          ),
          primaryDnsName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. DEPRECATED: please use write_endpoint instead.',
              jsonSchemaDeprecated: true,
              readOnly: true,
            }),
          ),
          pscServiceAttachmentLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The link to service attachment of PSC instance.',
              readOnly: true,
            }),
          ),
          region: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The geographical region of the Cloud SQL instance. It can be one of the [regions](https://cloud.google.com/sql/docs/mysql/locations#location-r) where Cloud SQL operates: For example, `asia-east1`, `europe-west1`, and `us-central1`. The default value is `us-central1`.',
            }),
          ),
          replicaConfiguration: Schema.optionalKey(
            ReplicaConfigurationSchema.annotate({
              description: 'Configuration specific to failover replicas and read replicas.',
            }),
          ),
          replicaNames: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'The replicas of the instance.' }),
          ),
          rootPassword: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Initial root password. Use only on creation. You must set root passwords before you can connect to PostgreSQL instances.',
            }),
          ),
          satisfiesPzs: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'The status indicating if instance satisfiesPzs. Reserved for future use.',
            }),
          ),
          scheduledMaintenance: Schema.optionalKey(
            SqlScheduledMaintenanceSchema.annotate({
              description:
                'The start time of any upcoming scheduled maintenance for this instance.',
            }),
          ),
          secondaryGceZone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URI of this resource.' }),
          ),
          serverCaCert: Schema.optionalKey(
            SslCertSchema.annotate({ description: 'SSL configuration.' }),
          ),
          serviceAccountEmailAddress: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The service account email address assigned to the instance.\\This property is read-only.',
            }),
          ),
          settings: Schema.optionalKey(
            SettingsSchema.annotate({ description: 'The user settings.' }),
          ),
          sqlNetworkArchitecture: Schema.optionalKey(
            Schema.Literals([
              'SQL_NETWORK_ARCHITECTURE_UNSPECIFIED',
              'NEW_NETWORK_ARCHITECTURE',
              'OLD_NETWORK_ARCHITECTURE',
            ]),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'SQL_INSTANCE_STATE_UNSPECIFIED',
              'RUNNABLE',
              'SUSPENDED',
              'PENDING_DELETE',
              'PENDING_CREATE',
              'MAINTENANCE',
              'FAILED',
              'ONLINE_MAINTENANCE',
            ]).annotate({ description: 'The current serving state of the Cloud SQL instance.' }),
          ),
          suspensionReason: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'SQL_SUSPENSION_REASON_UNSPECIFIED',
                'BILLING_ISSUE',
                'LEGAL_ISSUE',
                'OPERATIONAL_ISSUE',
                'KMS_KEY_ISSUE',
              ]),
            ).annotate({
              description: 'If the instance state is SUSPENDED, the reason for the suspension.',
            }),
          ),
          writeEndpoint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The dns name of the primary instance in a replication group.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatabaseInstanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectInstancesInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          availableMaintenanceVersions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Output only. List all maintenance versions applicable on the instance',
              readOnly: true,
            }),
          ),
          backendType: Schema.optionalKey(
            Schema.Literals([
              'SQL_BACKEND_TYPE_UNSPECIFIED',
              'FIRST_GEN',
              'SECOND_GEN',
              'EXTERNAL',
            ]).annotate({
              description:
                'The backend type. `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
            }),
          ),
          connectionName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Connection name of the Cloud SQL instance used in connection strings.',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The time when the instance was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
              readOnly: true,
            }),
          ),
          currentDiskSize: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The current disk usage of the instance in bytes. This property has been deprecated. Use the "cloudsql.googleapis.com/database/disk/bytes_used" metric in Cloud Monitoring API instead. Please see [this announcement](https://groups.google.com/d/msg/google-cloud-sql-announce/I_7-F9EBhT0/BtvFtdFeAgAJ) for details.',
              jsonSchemaDeprecated: true,
            }),
          ),
          databaseInstalledVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Stores the current database version running on the instance including minor version such as `MYSQL_8_0_18`.',
              readOnly: true,
            }),
          ),
          databaseVersion: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation.',
            }),
          ),
          diskEncryptionConfiguration: Schema.optionalKey(
            DiskEncryptionConfigurationSchema.annotate({
              description: 'Disk encryption configuration specific to an instance.',
            }),
          ),
          diskEncryptionStatus: Schema.optionalKey(
            DiskEncryptionStatusSchema.annotate({
              description: 'Disk encryption status specific to an instance.',
            }),
          ),
          dnsName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The dns name of the instance.',
              readOnly: true,
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This field is deprecated and will be removed from a future version of the API. Use the `settings.settingsVersion` field instead.',
            }),
          ),
          failoverReplica: Schema.optionalKey(
            Schema.Struct({
              available: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'The availability status of the failover replica. A false status indicates that the failover replica is out of sync. The primary instance can only failover to the failover replica when the status is true.',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The name of the failover replica. If specified at instance creation, a failover replica is created for the instance. The name doesn't include the project ID.",
                }),
              ),
            }).annotate({ description: 'The name and status of the failover replica.' }),
          ),
          gceZone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Compute Engine zone that the instance is currently serving from. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary zone. WARNING: Changing this might restart the instance.',
            }),
          ),
          instanceType: Schema.optionalKey(
            Schema.Literals([
              'SQL_INSTANCE_TYPE_UNSPECIFIED',
              'CLOUD_SQL_INSTANCE',
              'ON_PREMISES_INSTANCE',
              'READ_REPLICA_INSTANCE',
            ]).annotate({ description: 'The instance type.' }),
          ),
          ipAddresses: Schema.optionalKey(
            Schema.Array(IpMappingSchema).annotate({
              description: 'The assigned IP addresses for the instance.',
            }),
          ),
          ipv6Address: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The IPv6 address assigned to the instance. (Deprecated) This property was applicable only to First Generation instances.',
              jsonSchemaDeprecated: true,
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({ description: 'This is always `sql#instance`.' }),
          ),
          maintenanceVersion: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The current software version on the instance.',
            }),
          ),
          masterInstanceName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the instance which will act as primary in the replication setup.',
            }),
          ),
          maxDiskSize: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The maximum disk size of the instance in bytes.',
              jsonSchemaDeprecated: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the Cloud SQL instance. This does not include the project ID.',
            }),
          ),
          onPremisesConfiguration: Schema.optionalKey(
            OnPremisesConfigurationSchema.annotate({
              description: 'Configuration specific to on-premises instances.',
            }),
          ),
          outOfDiskReport: Schema.optionalKey(
            SqlOutOfDiskReportSchema.annotate({
              description:
                'This field represents the report generated by the proactive database wellness job for OutOfDisk issues. * Writers: * the proactive database wellness job for OOD. * Readers: * the proactive database wellness job',
            }),
          ),
          primaryDnsName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. DEPRECATED: please use write_endpoint instead.',
              jsonSchemaDeprecated: true,
              readOnly: true,
            }),
          ),
          pscServiceAttachmentLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The link to service attachment of PSC instance.',
              readOnly: true,
            }),
          ),
          region: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The geographical region of the Cloud SQL instance. It can be one of the [regions](https://cloud.google.com/sql/docs/mysql/locations#location-r) where Cloud SQL operates: For example, `asia-east1`, `europe-west1`, and `us-central1`. The default value is `us-central1`.',
            }),
          ),
          replicaConfiguration: Schema.optionalKey(
            ReplicaConfigurationSchema.annotate({
              description: 'Configuration specific to failover replicas and read replicas.',
            }),
          ),
          replicaNames: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'The replicas of the instance.' }),
          ),
          rootPassword: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Initial root password. Use only on creation. You must set root passwords before you can connect to PostgreSQL instances.',
            }),
          ),
          satisfiesPzs: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'The status indicating if instance satisfiesPzs. Reserved for future use.',
            }),
          ),
          scheduledMaintenance: Schema.optionalKey(
            SqlScheduledMaintenanceSchema.annotate({
              description:
                'The start time of any upcoming scheduled maintenance for this instance.',
            }),
          ),
          secondaryGceZone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URI of this resource.' }),
          ),
          serverCaCert: Schema.optionalKey(
            SslCertSchema.annotate({ description: 'SSL configuration.' }),
          ),
          serviceAccountEmailAddress: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The service account email address assigned to the instance.\\This property is read-only.',
            }),
          ),
          settings: Schema.optionalKey(
            SettingsSchema.annotate({ description: 'The user settings.' }),
          ),
          sqlNetworkArchitecture: Schema.optionalKey(
            Schema.Literals([
              'SQL_NETWORK_ARCHITECTURE_UNSPECIFIED',
              'NEW_NETWORK_ARCHITECTURE',
              'OLD_NETWORK_ARCHITECTURE',
            ]),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'SQL_INSTANCE_STATE_UNSPECIFIED',
              'RUNNABLE',
              'SUSPENDED',
              'PENDING_DELETE',
              'PENDING_CREATE',
              'MAINTENANCE',
              'FAILED',
              'ONLINE_MAINTENANCE',
            ]).annotate({ description: 'The current serving state of the Cloud SQL instance.' }),
          ),
          suspensionReason: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'SQL_SUSPENSION_REASON_UNSPECIFIED',
                'BILLING_ISSUE',
                'LEGAL_ISSUE',
                'OPERATIONAL_ISSUE',
                'KMS_KEY_ISSUE',
              ]),
            ).annotate({
              description: 'If the instance state is SUSPENDED, the reason for the suspension.',
            }),
          ),
          writeEndpoint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The dns name of the primary instance in a replication group.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectInstancesInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectInstancesInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          availableMaintenanceVersions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Output only. List all maintenance versions applicable on the instance',
              readOnly: true,
            }),
          ),
          backendType: Schema.optionalKey(
            Schema.Literals([
              'SQL_BACKEND_TYPE_UNSPECIFIED',
              'FIRST_GEN',
              'SECOND_GEN',
              'EXTERNAL',
            ]).annotate({
              description:
                'The backend type. `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
            }),
          ),
          connectionName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Connection name of the Cloud SQL instance used in connection strings.',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The time when the instance was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
              readOnly: true,
            }),
          ),
          currentDiskSize: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The current disk usage of the instance in bytes. This property has been deprecated. Use the "cloudsql.googleapis.com/database/disk/bytes_used" metric in Cloud Monitoring API instead. Please see [this announcement](https://groups.google.com/d/msg/google-cloud-sql-announce/I_7-F9EBhT0/BtvFtdFeAgAJ) for details.',
              jsonSchemaDeprecated: true,
            }),
          ),
          databaseInstalledVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Stores the current database version running on the instance including minor version such as `MYSQL_8_0_18`.',
              readOnly: true,
            }),
          ),
          databaseVersion: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation.',
            }),
          ),
          diskEncryptionConfiguration: Schema.optionalKey(
            DiskEncryptionConfigurationSchema.annotate({
              description: 'Disk encryption configuration specific to an instance.',
            }),
          ),
          diskEncryptionStatus: Schema.optionalKey(
            DiskEncryptionStatusSchema.annotate({
              description: 'Disk encryption status specific to an instance.',
            }),
          ),
          dnsName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The dns name of the instance.',
              readOnly: true,
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This field is deprecated and will be removed from a future version of the API. Use the `settings.settingsVersion` field instead.',
            }),
          ),
          failoverReplica: Schema.optionalKey(
            Schema.Struct({
              available: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'The availability status of the failover replica. A false status indicates that the failover replica is out of sync. The primary instance can only failover to the failover replica when the status is true.',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The name of the failover replica. If specified at instance creation, a failover replica is created for the instance. The name doesn't include the project ID.",
                }),
              ),
            }).annotate({ description: 'The name and status of the failover replica.' }),
          ),
          gceZone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Compute Engine zone that the instance is currently serving from. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary zone. WARNING: Changing this might restart the instance.',
            }),
          ),
          instanceType: Schema.optionalKey(
            Schema.Literals([
              'SQL_INSTANCE_TYPE_UNSPECIFIED',
              'CLOUD_SQL_INSTANCE',
              'ON_PREMISES_INSTANCE',
              'READ_REPLICA_INSTANCE',
            ]).annotate({ description: 'The instance type.' }),
          ),
          ipAddresses: Schema.optionalKey(
            Schema.Array(IpMappingSchema).annotate({
              description: 'The assigned IP addresses for the instance.',
            }),
          ),
          ipv6Address: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The IPv6 address assigned to the instance. (Deprecated) This property was applicable only to First Generation instances.',
              jsonSchemaDeprecated: true,
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({ description: 'This is always `sql#instance`.' }),
          ),
          maintenanceVersion: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The current software version on the instance.',
            }),
          ),
          masterInstanceName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the instance which will act as primary in the replication setup.',
            }),
          ),
          maxDiskSize: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The maximum disk size of the instance in bytes.',
              jsonSchemaDeprecated: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the Cloud SQL instance. This does not include the project ID.',
            }),
          ),
          onPremisesConfiguration: Schema.optionalKey(
            OnPremisesConfigurationSchema.annotate({
              description: 'Configuration specific to on-premises instances.',
            }),
          ),
          outOfDiskReport: Schema.optionalKey(
            SqlOutOfDiskReportSchema.annotate({
              description:
                'This field represents the report generated by the proactive database wellness job for OutOfDisk issues. * Writers: * the proactive database wellness job for OOD. * Readers: * the proactive database wellness job',
            }),
          ),
          primaryDnsName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. DEPRECATED: please use write_endpoint instead.',
              jsonSchemaDeprecated: true,
              readOnly: true,
            }),
          ),
          pscServiceAttachmentLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The link to service attachment of PSC instance.',
              readOnly: true,
            }),
          ),
          region: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The geographical region of the Cloud SQL instance. It can be one of the [regions](https://cloud.google.com/sql/docs/mysql/locations#location-r) where Cloud SQL operates: For example, `asia-east1`, `europe-west1`, and `us-central1`. The default value is `us-central1`.',
            }),
          ),
          replicaConfiguration: Schema.optionalKey(
            ReplicaConfigurationSchema.annotate({
              description: 'Configuration specific to failover replicas and read replicas.',
            }),
          ),
          replicaNames: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'The replicas of the instance.' }),
          ),
          rootPassword: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Initial root password. Use only on creation. You must set root passwords before you can connect to PostgreSQL instances.',
            }),
          ),
          satisfiesPzs: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'The status indicating if instance satisfiesPzs. Reserved for future use.',
            }),
          ),
          scheduledMaintenance: Schema.optionalKey(
            SqlScheduledMaintenanceSchema.annotate({
              description:
                'The start time of any upcoming scheduled maintenance for this instance.',
            }),
          ),
          secondaryGceZone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URI of this resource.' }),
          ),
          serverCaCert: Schema.optionalKey(
            SslCertSchema.annotate({ description: 'SSL configuration.' }),
          ),
          serviceAccountEmailAddress: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The service account email address assigned to the instance.\\This property is read-only.',
            }),
          ),
          settings: Schema.optionalKey(
            SettingsSchema.annotate({ description: 'The user settings.' }),
          ),
          sqlNetworkArchitecture: Schema.optionalKey(
            Schema.Literals([
              'SQL_NETWORK_ARCHITECTURE_UNSPECIFIED',
              'NEW_NETWORK_ARCHITECTURE',
              'OLD_NETWORK_ARCHITECTURE',
            ]),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'SQL_INSTANCE_STATE_UNSPECIFIED',
              'RUNNABLE',
              'SUSPENDED',
              'PENDING_DELETE',
              'PENDING_CREATE',
              'MAINTENANCE',
              'FAILED',
              'ONLINE_MAINTENANCE',
            ]).annotate({ description: 'The current serving state of the Cloud SQL instance.' }),
          ),
          suspensionReason: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'SQL_SUSPENSION_REASON_UNSPECIFIED',
                'BILLING_ISSUE',
                'LEGAL_ISSUE',
                'OPERATIONAL_ISSUE',
                'KMS_KEY_ISSUE',
              ]),
            ).annotate({
              description: 'If the instance state is SUSPENDED, the reason for the suspension.',
            }),
          ),
          writeEndpoint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The dns name of the primary instance in a replication group.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceAddServerCa: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceBackupRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BackupRunsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceBackupRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          backupKind: Schema.optionalKey(
            Schema.Literals(['SQL_BACKUP_KIND_UNSPECIFIED', 'SNAPSHOT', 'PHYSICAL']).annotate({
              description: 'Specifies the kind of backup, PHYSICAL or DEFAULT_SNAPSHOT.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of this run, only applicable to on-demand backups.',
            }),
          ),
          diskEncryptionConfiguration: Schema.optionalKey(
            DiskEncryptionConfigurationSchema.annotate({
              description: 'Encryption configuration specific to a backup.',
            }),
          ),
          diskEncryptionStatus: Schema.optionalKey(
            DiskEncryptionStatusSchema.annotate({
              description: 'Encryption status specific to a backup.',
            }),
          ),
          endTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time the backup operation completed in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
            }),
          ),
          enqueuedTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time the run was enqueued in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
            }),
          ),
          error: Schema.optionalKey(
            OperationErrorSchema.annotate({
              description:
                'Information about why the backup operation failed. This is only present if the run has the FAILED status.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The identifier for this backup run. Unique only for a specific Cloud SQL instance.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({ description: 'This is always `sql#backupRun`.' }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({ description: 'Location of the backups.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URI of this resource.' }),
          ),
          startTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time the backup operation actually started in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'The status of this run.' }),
          ),
          timeZone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Backup time zone to prevent restores to an instance with a different time zone. Now relevant only for SQL Server.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['SQL_BACKUP_RUN_TYPE_UNSPECIFIED', 'AUTOMATED', 'ON_DEMAND']).annotate(
              {
                description:
                  'The type of this run; can be either "AUTOMATED" or "ON_DEMAND" or "FINAL". This field defaults to "ON_DEMAND" and is ignored, when specified for insert requests.',
              },
            ),
          ),
          windowStartTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The start time of the backup window during which this the backup was attempted in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceBackupRunsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BackupRunSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectInstancesInstanceBackupRunsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceClone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          cloneContext: Schema.optionalKey(
            CloneContextSchema.annotate({
              description: 'Contains details about the clone operation.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceConnectSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          readTime: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceCreateEphemeral: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          public_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'PEM encoded public key to include in the signed certificate.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SslCertSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceDatabases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatabasesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceDatabases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          charset: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Cloud SQL charset value.' }),
          ),
          collation: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Cloud SQL collation value.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This field is deprecated and will be removed from a future version of the API.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({ description: 'This is always `sql#database`.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.',
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URI of this resource.' }),
          ),
          sqlserverDatabaseDetails: Schema.optionalKey(SqlServerDatabaseDetailsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceDatabasesDatabase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          database: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatabaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectInstancesInstanceDatabasesDatabase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          database: Schema.String,
          charset: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Cloud SQL charset value.' }),
          ),
          collation: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Cloud SQL collation value.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This field is deprecated and will be removed from a future version of the API.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({ description: 'This is always `sql#database`.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.',
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URI of this resource.' }),
          ),
          sqlserverDatabaseDetails: Schema.optionalKey(SqlServerDatabaseDetailsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectInstancesInstanceDatabasesDatabase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          database: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectInstancesInstanceDatabasesDatabase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          database: Schema.String,
          charset: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Cloud SQL charset value.' }),
          ),
          collation: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Cloud SQL collation value.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This field is deprecated and will be removed from a future version of the API.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({ description: 'This is always `sql#database`.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.',
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URI of this resource.' }),
          ),
          sqlserverDatabaseDetails: Schema.optionalKey(SqlServerDatabaseDetailsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceDemote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          demoteContext: Schema.optionalKey(
            DemoteContextSchema.annotate({
              description: 'Required. Contains details about the demote operation.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceDemoteMaster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          demoteMasterContext: Schema.optionalKey(
            DemoteMasterContextSchema.annotate({
              description: 'Contains details about the demoteMaster operation.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          exportContext: Schema.optionalKey(
            ExportContextSchema.annotate({
              description: 'Contains details about the export operation.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceFailover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          failoverContext: Schema.optionalKey(
            FailoverContextSchema.annotate({ description: 'Failover Context.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceGetDiskShrinkConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SqlInstancesGetDiskShrinkConfigResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceGetLatestRecoveryTime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SqlInstancesGetLatestRecoveryTimeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          importContext: Schema.optionalKey(
            ImportContextSchema.annotate({
              description: 'Contains details about the import operation.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceListServerCas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InstancesListServerCasResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstancePerformDiskShrink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          targetSizeGb: Schema.optionalKey(
            Schema.String.annotate({ description: 'The target disk shrink size in GigaBytes.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstancePromoteReplica: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          failover: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceReencrypt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          backupReencryptionConfig: Schema.optionalKey(
            BackupReencryptionConfigSchema.annotate({
              description: 'Configuration specific to backup re-encryption',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceRescheduleMaintenance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          reschedule: Schema.optionalKey(
            RescheduleSchema.annotate({
              description: 'Required. The type of the reschedule the user wants.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceResetReplicaSize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceResetSslConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceRestart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceRestoreBackup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          restoreBackupContext: Schema.optionalKey(
            RestoreBackupContextSchema.annotate({
              description: 'Parameters required to perform the restore backup operation.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceRotateServerCa: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          rotateServerCaContext: Schema.optionalKey(
            RotateServerCaContextSchema.annotate({
              description: 'Contains details about the rotate server CA operation.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceSslCerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SslCertsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceSslCerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          commonName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User supplied name. Must be a distinct name from the other certificates for this instance.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SslCertsInsertResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          sha1Fingerprint: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SslCertSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          sha1Fingerprint: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceStartExternalSync: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          mysqlSyncConfig: Schema.optionalKey(
            MySqlSyncConfigSchema.annotate({
              description: 'MySQL-specific settings for start external sync.',
            }),
          ),
          skipVerification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to skip the verification step (VESS).',
            }),
          ),
          syncMode: Schema.optionalKey(
            Schema.Literals(['EXTERNAL_SYNC_MODE_UNSPECIFIED', 'ONLINE', 'OFFLINE']).annotate({
              description: 'External sync mode.',
            }),
          ),
          syncParallelLevel: Schema.optionalKey(
            Schema.Literals([
              'EXTERNAL_SYNC_PARALLEL_LEVEL_UNSPECIFIED',
              'MIN',
              'OPTIMAL',
              'MAX',
            ]).annotate({
              description:
                'Optional. Parallel level for initial data sync. Currently only applicable for MySQL.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceStartReplica: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceStopReplica: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceSwitchover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          dbTimeout: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceTruncateLog: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          truncateLogContext: Schema.optionalKey(
            TruncateLogContextSchema.annotate({
              description: 'Contains details about the truncate log operation.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectInstancesInstanceUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          host: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          dualPasswordType: Schema.optionalKey(
            Schema.Literals([
              'DUAL_PASSWORD_TYPE_UNSPECIFIED',
              'NO_MODIFY_DUAL_PASSWORD',
              'NO_DUAL_PASSWORD',
              'DUAL_PASSWORD',
            ]).annotate({ description: 'Dual password status for the user.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This field is deprecated and will be removed from a future version of the API.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({ description: 'This is always `sql#user`.' }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({ description: 'The password for the user.' }),
          ),
          passwordPolicy: Schema.optionalKey(
            UserPasswordValidationPolicySchema.annotate({
              description: 'User level password validation policy.',
            }),
          ),
          sqlserverUserDetails: Schema.optionalKey(SqlServerUserDetailsSchema),
          type: Schema.optionalKey(
            Schema.Literals([
              'BUILT_IN',
              'CLOUD_IAM_USER',
              'CLOUD_IAM_SERVICE_ACCOUNT',
              'CLOUD_IAM_GROUP',
              'CLOUD_IAM_GROUP_USER',
              'CLOUD_IAM_GROUP_SERVICE_ACCOUNT',
            ]).annotate({
              description:
                "The user type. It determines the method to authenticate the user during login. The default is the database's built-in user type.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          dualPasswordType: Schema.optionalKey(
            Schema.Literals([
              'DUAL_PASSWORD_TYPE_UNSPECIFIED',
              'NO_MODIFY_DUAL_PASSWORD',
              'NO_DUAL_PASSWORD',
              'DUAL_PASSWORD',
            ]).annotate({ description: 'Dual password status for the user.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This field is deprecated and will be removed from a future version of the API.',
            }),
          ),
          host: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Optional. The host from which the user can connect. For `insert` operations, host defaults to an empty string. For `update` operations, host is specified as part of the request URL. The host name cannot be updated after insertion. For a MySQL instance, it's required; for a PostgreSQL or SQL Server instance, it's optional.",
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({ description: 'This is always `sql#user`.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the user in the Cloud SQL instance. Can be omitted for `update` because it is already specified in the URL.',
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({ description: 'The password for the user.' }),
          ),
          passwordPolicy: Schema.optionalKey(
            UserPasswordValidationPolicySchema.annotate({
              description: 'User level password validation policy.',
            }),
          ),
          sqlserverUserDetails: Schema.optionalKey(SqlServerUserDetailsSchema),
          type: Schema.optionalKey(
            Schema.Literals([
              'BUILT_IN',
              'CLOUD_IAM_USER',
              'CLOUD_IAM_SERVICE_ACCOUNT',
              'CLOUD_IAM_GROUP',
              'CLOUD_IAM_GROUP_USER',
              'CLOUD_IAM_GROUP_SERVICE_ACCOUNT',
            ]).annotate({
              description:
                "The user type. It determines the method to authenticate the user during login. The default is the database's built-in user type.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectInstancesInstanceUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          host: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceUsersName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          name: Schema.String,
          host: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceVerifyExternalSyncSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          mysqlSyncConfig: Schema.optionalKey(
            MySqlSyncConfigSchema.annotate({
              description: 'Optional. MySQL-specific settings for start external sync.',
            }),
          ),
          syncMode: Schema.optionalKey(
            Schema.Literals(['EXTERNAL_SYNC_MODE_UNSPECIFIED', 'ONLINE', 'OFFLINE']).annotate({
              description: 'External sync mode',
            }),
          ),
          verifyConnectionOnly: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Flag to enable verifying connection only' }),
          ),
          verifyReplicationOnly: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Optional. Flag to verify settings required by replication setup only',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SqlInstancesVerifyExternalSyncSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceGenerateEphemeralCert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.String,
          public_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'PEM encoded public key to include in the signed certificate.',
            }),
          ),
          readTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. Optional snapshot read timestamp to trade freshness for performance.',
            }),
          ),
          validDuration: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional. If set, it will contain the cert valid duration.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenerateEphemeralCertResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          instance: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectOperationsOperation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          operation: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectOperationsOperationCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
          operation: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectTiers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          project: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TiersListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
