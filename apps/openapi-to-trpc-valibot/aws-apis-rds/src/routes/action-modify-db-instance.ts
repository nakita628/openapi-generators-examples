import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LogTypeListSchema, ProcessorFeatureSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBInstanceRouter = t.router({
  getActionModifyDBInstance: t.procedure
    .input(
      v.object({
        DBInstanceIdentifier: v.string(),
        AllocatedStorage: v.optional(v.pipe(v.number(), v.integer())),
        DBInstanceClass: v.optional(v.string()),
        DBSubnetGroupName: v.optional(v.string()),
        DBSecurityGroups: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        VpcSecurityGroupIds: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        ApplyImmediately: v.optional(v.boolean()),
        MasterUserPassword: v.optional(v.string()),
        DBParameterGroupName: v.optional(v.string()),
        BackupRetentionPeriod: v.optional(v.pipe(v.number(), v.integer())),
        PreferredBackupWindow: v.optional(v.string()),
        PreferredMaintenanceWindow: v.optional(v.string()),
        MultiAZ: v.optional(v.boolean()),
        EngineVersion: v.optional(v.string()),
        AllowMajorVersionUpgrade: v.optional(v.boolean()),
        AutoMinorVersionUpgrade: v.optional(v.boolean()),
        LicenseModel: v.optional(v.string()),
        Iops: v.optional(v.pipe(v.number(), v.integer())),
        OptionGroupName: v.optional(v.string()),
        NewDBInstanceIdentifier: v.optional(v.string()),
        StorageType: v.optional(v.string()),
        TdeCredentialArn: v.optional(v.string()),
        TdeCredentialPassword: v.optional(v.string()),
        CACertificateIdentifier: v.optional(v.string()),
        Domain: v.optional(v.string()),
        DomainFqdn: v.optional(v.string()),
        DomainOu: v.optional(v.string()),
        DomainAuthSecretArn: v.optional(v.string()),
        DomainDnsIps: v.optional(v.array(StringSchema)),
        CopyTagsToSnapshot: v.optional(v.boolean()),
        MonitoringInterval: v.optional(v.pipe(v.number(), v.integer())),
        DBPortNumber: v.optional(v.pipe(v.number(), v.integer())),
        PubliclyAccessible: v.optional(v.boolean()),
        MonitoringRoleArn: v.optional(v.string()),
        DomainIAMRoleName: v.optional(v.string()),
        DisableDomain: v.optional(v.boolean()),
        PromotionTier: v.optional(v.pipe(v.number(), v.integer())),
        EnableIAMDatabaseAuthentication: v.optional(v.boolean()),
        EnablePerformanceInsights: v.optional(v.boolean()),
        PerformanceInsightsKMSKeyId: v.optional(v.string()),
        PerformanceInsightsRetentionPeriod: v.optional(v.pipe(v.number(), v.integer())),
        CloudwatchLogsExportConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                EnableLogTypes: v.intersect([
                  LogTypeListSchema,
                  v.pipe(v.any(), v.description('The list of log types to enable.')),
                ]),
                DisableLogTypes: v.intersect([
                  LogTypeListSchema,
                  v.pipe(v.any(), v.description('The list of log types to disable.')),
                ]),
              }),
            ),
            v.description(
              '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the DB engine being used.</p> <p>For more information about exporting CloudWatch Logs for Amazon RDS DB instances, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs </a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about exporting CloudWatch Logs for Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon Aurora User Guide</i>.</p>',
            ),
          ),
        ),
        ProcessorFeatures: v.optional(v.array(v.intersect([ProcessorFeatureSchema, v.any()]))),
        UseDefaultProcessorFeatures: v.optional(v.boolean()),
        DeletionProtection: v.optional(v.boolean()),
        MaxAllocatedStorage: v.optional(v.pipe(v.number(), v.integer())),
        CertificateRotationRestart: v.optional(v.boolean()),
        ReplicaMode: v.optional(v.picklist(['open-read-only', 'mounted'])),
        EnableCustomerOwnedIp: v.optional(v.boolean()),
        AwsBackupRecoveryPointArn: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[a-z-]*:backup:[-a-z0-9]+:[0-9]{12}:[-a-z]+:([a-z0-9\-]+:)?[a-z][a-z0-9\-]{0,255}$/,
            ),
            v.minCodePoints(43),
            v.maxCodePoints(350),
          ),
        ),
        AutomationMode: v.optional(v.picklist(['full', 'all-paused'])),
        ResumeFullAutomationModeMinutes: v.optional(v.pipe(v.number(), v.integer())),
        NetworkType: v.optional(v.string()),
        StorageThroughput: v.optional(v.pipe(v.number(), v.integer())),
        ManageMasterUserPassword: v.optional(v.boolean()),
        RotateMasterUserPassword: v.optional(v.boolean()),
        MasterUserSecretKmsKeyId: v.optional(v.string()),
        Engine: v.optional(v.string()),
        Action: v.literal('ModifyDBInstance'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBInstance: t.procedure
    .input(v.object({ Action: v.literal('ModifyDBInstance'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
