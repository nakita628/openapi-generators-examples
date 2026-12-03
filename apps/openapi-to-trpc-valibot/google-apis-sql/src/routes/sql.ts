import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const sqlRouter = t.router({
  getSqlV1beta4Flags: t.procedure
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
          databaseVersion: v.string(),
        }),
      ),
    )
    .output(FlagsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSqlV1beta4ProjectsProjectInstances: t.procedure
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
        project: v.string(),
        filter: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(InstancesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstances: t.procedure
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
        project: v.string(),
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
        diskEncryptionConfiguration: v.optional(
          v.pipe(
            DiskEncryptionConfigurationSchema,
            v.description('Disk encryption configuration specific to an instance.'),
          ),
        ),
        diskEncryptionStatus: v.optional(
          v.pipe(
            DiskEncryptionStatusSchema,
            v.description('Disk encryption status specific to an instance.'),
          ),
        ),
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
        onPremisesConfiguration: v.optional(
          v.pipe(
            OnPremisesConfigurationSchema,
            v.description('Configuration specific to on-premises instances.'),
          ),
        ),
        outOfDiskReport: v.optional(
          v.pipe(
            SqlOutOfDiskReportSchema,
            v.description(
              'This field represents the report generated by the proactive database wellness job for OutOfDisk issues. * Writers: * the proactive database wellness job for OOD. * Readers: * the proactive database wellness job',
            ),
          ),
        ),
        region: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The geographical region. Can be: * `us-central` (`FIRST_GEN` instances only) * `us-central1` (`SECOND_GEN` instances only) * `asia-east1` or `europe-west1`. Defaults to `us-central` or `us-central1` depending on the instance type. The region cannot be changed after instance creation.',
            ),
          ),
        ),
        replicaConfiguration: v.optional(
          v.pipe(
            ReplicaConfigurationSchema,
            v.description('Configuration specific to failover replicas and read replicas.'),
          ),
        ),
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
        scheduledMaintenance: v.optional(
          v.pipe(
            SqlScheduledMaintenanceSchema,
            v.description(
              'The start time of any upcoming scheduled maintenance for this instance.',
            ),
          ),
        ),
        secondaryGceZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
            ),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('The URI of this resource.'))),
        serverCaCert: v.optional(v.pipe(SslCertSchema, v.description('SSL configuration.'))),
        serviceAccountEmailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The service account email address assigned to the instance. \\This property is read-only.',
            ),
          ),
        ),
        settings: v.optional(v.pipe(SettingsSchema, v.description('The user settings.'))),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSqlV1beta4ProjectsProjectInstancesInstance: t.procedure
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
        project: v.string(),
        instance: v.string(),
      }),
    )
    .output(DatabaseInstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSqlV1beta4ProjectsProjectInstancesInstance: t.procedure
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
        project: v.string(),
        instance: v.string(),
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
        diskEncryptionConfiguration: v.optional(
          v.pipe(
            DiskEncryptionConfigurationSchema,
            v.description('Disk encryption configuration specific to an instance.'),
          ),
        ),
        diskEncryptionStatus: v.optional(
          v.pipe(
            DiskEncryptionStatusSchema,
            v.description('Disk encryption status specific to an instance.'),
          ),
        ),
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
        onPremisesConfiguration: v.optional(
          v.pipe(
            OnPremisesConfigurationSchema,
            v.description('Configuration specific to on-premises instances.'),
          ),
        ),
        outOfDiskReport: v.optional(
          v.pipe(
            SqlOutOfDiskReportSchema,
            v.description(
              'This field represents the report generated by the proactive database wellness job for OutOfDisk issues. * Writers: * the proactive database wellness job for OOD. * Readers: * the proactive database wellness job',
            ),
          ),
        ),
        region: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The geographical region. Can be: * `us-central` (`FIRST_GEN` instances only) * `us-central1` (`SECOND_GEN` instances only) * `asia-east1` or `europe-west1`. Defaults to `us-central` or `us-central1` depending on the instance type. The region cannot be changed after instance creation.',
            ),
          ),
        ),
        replicaConfiguration: v.optional(
          v.pipe(
            ReplicaConfigurationSchema,
            v.description('Configuration specific to failover replicas and read replicas.'),
          ),
        ),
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
        scheduledMaintenance: v.optional(
          v.pipe(
            SqlScheduledMaintenanceSchema,
            v.description(
              'The start time of any upcoming scheduled maintenance for this instance.',
            ),
          ),
        ),
        secondaryGceZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
            ),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('The URI of this resource.'))),
        serverCaCert: v.optional(v.pipe(SslCertSchema, v.description('SSL configuration.'))),
        serviceAccountEmailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The service account email address assigned to the instance. \\This property is read-only.',
            ),
          ),
        ),
        settings: v.optional(v.pipe(SettingsSchema, v.description('The user settings.'))),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSqlV1beta4ProjectsProjectInstancesInstance: t.procedure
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
        project: v.string(),
        instance: v.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSqlV1beta4ProjectsProjectInstancesInstance: t.procedure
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
        project: v.string(),
        instance: v.string(),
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
        diskEncryptionConfiguration: v.optional(
          v.pipe(
            DiskEncryptionConfigurationSchema,
            v.description('Disk encryption configuration specific to an instance.'),
          ),
        ),
        diskEncryptionStatus: v.optional(
          v.pipe(
            DiskEncryptionStatusSchema,
            v.description('Disk encryption status specific to an instance.'),
          ),
        ),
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
        onPremisesConfiguration: v.optional(
          v.pipe(
            OnPremisesConfigurationSchema,
            v.description('Configuration specific to on-premises instances.'),
          ),
        ),
        outOfDiskReport: v.optional(
          v.pipe(
            SqlOutOfDiskReportSchema,
            v.description(
              'This field represents the report generated by the proactive database wellness job for OutOfDisk issues. * Writers: * the proactive database wellness job for OOD. * Readers: * the proactive database wellness job',
            ),
          ),
        ),
        region: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The geographical region. Can be: * `us-central` (`FIRST_GEN` instances only) * `us-central1` (`SECOND_GEN` instances only) * `asia-east1` or `europe-west1`. Defaults to `us-central` or `us-central1` depending on the instance type. The region cannot be changed after instance creation.',
            ),
          ),
        ),
        replicaConfiguration: v.optional(
          v.pipe(
            ReplicaConfigurationSchema,
            v.description('Configuration specific to failover replicas and read replicas.'),
          ),
        ),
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
        scheduledMaintenance: v.optional(
          v.pipe(
            SqlScheduledMaintenanceSchema,
            v.description(
              'The start time of any upcoming scheduled maintenance for this instance.',
            ),
          ),
        ),
        secondaryGceZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
            ),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('The URI of this resource.'))),
        serverCaCert: v.optional(v.pipe(SslCertSchema, v.description('SSL configuration.'))),
        serviceAccountEmailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The service account email address assigned to the instance. \\This property is read-only.',
            ),
          ),
        ),
        settings: v.optional(v.pipe(SettingsSchema, v.description('The user settings.'))),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstanceAddServerCa: t.procedure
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
        project: v.string(),
        instance: v.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSqlV1beta4ProjectsProjectInstancesInstanceBackupRuns: t.procedure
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
        project: v.string(),
        instance: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(BackupRunsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstanceBackupRuns: t.procedure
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
        project: v.string(),
        instance: v.string(),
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
        diskEncryptionConfiguration: v.optional(
          v.pipe(
            DiskEncryptionConfigurationSchema,
            v.description('Encryption configuration specific to a backup.'),
          ),
        ),
        diskEncryptionStatus: v.optional(
          v.pipe(
            DiskEncryptionStatusSchema,
            v.description('Encryption status specific to a backup.'),
          ),
        ),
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
        error: v.optional(
          v.pipe(
            OperationErrorSchema,
            v.description(
              'Information about why the backup operation failed. This is only present if the run has the FAILED status.',
            ),
          ),
        ),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsId: t.procedure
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
        project: v.string(),
        instance: v.string(),
        id: v.string(),
      }),
    )
    .output(BackupRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsId: t.procedure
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
        project: v.string(),
        instance: v.string(),
        id: v.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstanceClone: t.procedure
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
        project: v.string(),
        instance: v.string(),
        cloneContext: v.optional(
          v.pipe(CloneContextSchema, v.description('Contains details about the clone operation.')),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSqlV1beta4ProjectsProjectInstancesInstanceConnectSettings: t.procedure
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
        project: v.string(),
        instance: v.string(),
        readTime: v.optional(v.string()),
      }),
    )
    .output(ConnectSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstanceCreateEphemeral: t.procedure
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
        project: v.string(),
        instance: v.string(),
        public_key: v.optional(
          v.pipe(
            v.string(),
            v.description('PEM encoded public key to include in the signed certificate.'),
          ),
        ),
      }),
    )
    .output(SslCertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSqlV1beta4ProjectsProjectInstancesInstanceDatabases: t.procedure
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
        project: v.string(),
        instance: v.string(),
      }),
    )
    .output(DatabasesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstanceDatabases: t.procedure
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
        project: v.string(),
        instance: v.string(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabase: t.procedure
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
        project: v.string(),
        instance: v.string(),
        database: v.string(),
      }),
    )
    .output(DatabaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabase: t.procedure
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
        project: v.string(),
        instance: v.string(),
        database: v.string(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabase: t.procedure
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
        project: v.string(),
        instance: v.string(),
        database: v.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabase: t.procedure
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
        project: v.string(),
        instance: v.string(),
        database: v.string(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstanceDemoteMaster: t.procedure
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
        project: v.string(),
        instance: v.string(),
        demoteMasterContext: v.optional(
          v.pipe(
            DemoteMasterContextSchema,
            v.description('Contains details about the demoteMaster operation.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstanceExport: t.procedure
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
        project: v.string(),
        instance: v.string(),
        exportContext: v.optional(
          v.pipe(
            ExportContextSchema,
            v.description('Contains details about the export operation.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstanceFailover: t.procedure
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
        project: v.string(),
        instance: v.string(),
        failoverContext: v.optional(
          v.pipe(FailoverContextSchema, v.description('Failover Context.')),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSqlV1beta4ProjectsProjectInstancesInstanceGetDiskShrinkConfig: t.procedure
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
        project: v.string(),
        instance: v.string(),
      }),
    )
    .output(SqlInstancesGetDiskShrinkConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstanceImport: t.procedure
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
        project: v.string(),
        instance: v.string(),
        importContext: v.optional(
          v.pipe(
            ImportContextSchema,
            v.description('Contains details about the import operation.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSqlV1beta4ProjectsProjectInstancesInstanceListServerCas: t.procedure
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
        project: v.string(),
        instance: v.string(),
      }),
    )
    .output(InstancesListServerCasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstancePerformDiskShrink: t.procedure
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
        project: v.string(),
        instance: v.string(),
        targetSizeGb: v.optional(
          v.pipe(v.string(), v.description('The target disk shrink size in GigaBytes.')),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstancePromoteReplica: t.procedure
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
        project: v.string(),
        instance: v.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstanceRescheduleMaintenance: t.procedure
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
        project: v.string(),
        instance: v.string(),
        reschedule: v.optional(
          v.pipe(
            RescheduleSchema,
            v.description('Required. The type of the reschedule the user wants.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstanceResetReplicaSize: t.procedure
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
        project: v.string(),
        instance: v.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstanceResetSslConfig: t.procedure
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
        project: v.string(),
        instance: v.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstanceRestart: t.procedure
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
        project: v.string(),
        instance: v.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstanceRestoreBackup: t.procedure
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
        project: v.string(),
        instance: v.string(),
        restoreBackupContext: v.optional(
          v.pipe(
            RestoreBackupContextSchema,
            v.description('Parameters required to perform the restore backup operation.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstanceRotateServerCa: t.procedure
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
        project: v.string(),
        instance: v.string(),
        rotateServerCaContext: v.optional(
          v.pipe(
            RotateServerCaContextSchema,
            v.description('Contains details about the rotate server CA operation.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSqlV1beta4ProjectsProjectInstancesInstanceSslCerts: t.procedure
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
        project: v.string(),
        instance: v.string(),
      }),
    )
    .output(SslCertsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstanceSslCerts: t.procedure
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
        project: v.string(),
        instance: v.string(),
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
    .output(SslCertsInsertResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint: t.procedure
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
        project: v.string(),
        instance: v.string(),
        sha1Fingerprint: v.string(),
      }),
    )
    .output(SslCertSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint: t.procedure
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
        project: v.string(),
        instance: v.string(),
        sha1Fingerprint: v.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstanceStartExternalSync: t.procedure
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
        project: v.string(),
        instance: v.string(),
        mysqlSyncConfig: v.optional(
          v.pipe(
            MySqlSyncConfigSchema,
            v.description('MySQL-specific settings for start external sync.'),
          ),
        ),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstanceStartReplica: t.procedure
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
        project: v.string(),
        instance: v.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstanceStopReplica: t.procedure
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
        project: v.string(),
        instance: v.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstanceTruncateLog: t.procedure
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
        project: v.string(),
        instance: v.string(),
        truncateLogContext: v.optional(
          v.pipe(
            TruncateLogContextSchema,
            v.description('Contains details about the truncate log operation.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSqlV1beta4ProjectsProjectInstancesInstanceUsers: t.procedure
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
        project: v.string(),
        instance: v.string(),
      }),
    )
    .output(UsersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSqlV1beta4ProjectsProjectInstancesInstanceUsers: t.procedure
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
        project: v.string(),
        instance: v.string(),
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
        passwordPolicy: v.optional(
          v.pipe(
            UserPasswordValidationPolicySchema,
            v.description('User level password validation policy.'),
          ),
        ),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstanceUsers: t.procedure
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
        project: v.string(),
        instance: v.string(),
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
        passwordPolicy: v.optional(
          v.pipe(
            UserPasswordValidationPolicySchema,
            v.description('User level password validation policy.'),
          ),
        ),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSqlV1beta4ProjectsProjectInstancesInstanceUsers: t.procedure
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
        project: v.string(),
        instance: v.string(),
        host: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSqlV1beta4ProjectsProjectInstancesInstanceUsersName: t.procedure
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
        project: v.string(),
        instance: v.string(),
        name: v.string(),
        host: v.optional(v.string()),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstanceVerifyExternalSyncSettings: t.procedure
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
        project: v.string(),
        instance: v.string(),
        mysqlSyncConfig: v.optional(
          v.pipe(
            MySqlSyncConfigSchema,
            v.description('Optional. MySQL-specific settings for start external sync.'),
          ),
        ),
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
    .output(SqlInstancesVerifyExternalSyncSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSqlV1beta4ProjectsProjectInstancesInstanceGenerateEphemeralCert: t.procedure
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
        project: v.string(),
        instance: v.string(),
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
    .output(GenerateEphemeralCertResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSqlV1beta4ProjectsProjectOperations: t.procedure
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
        project: v.string(),
        instance: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(OperationsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSqlV1beta4ProjectsProjectOperationsOperation: t.procedure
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
        project: v.string(),
        operation: v.string(),
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSqlV1beta4ProjectsProjectTiers: t.procedure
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
        project: v.string(),
      }),
    )
    .output(TiersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
