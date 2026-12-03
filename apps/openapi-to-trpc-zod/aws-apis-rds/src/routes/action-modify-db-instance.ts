import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LogTypeListSchema, ProcessorFeatureSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBInstanceRouter = t.router({
  getActionModifyDBInstance: t.procedure
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        AllocatedStorage: z.int().exactOptional(),
        DBInstanceClass: z.string().exactOptional(),
        DBSubnetGroupName: z.string().exactOptional(),
        DBSecurityGroups: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        VpcSecurityGroupIds: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        ApplyImmediately: z.boolean().exactOptional(),
        MasterUserPassword: z.string().exactOptional(),
        DBParameterGroupName: z.string().exactOptional(),
        BackupRetentionPeriod: z.int().exactOptional(),
        PreferredBackupWindow: z.string().exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        MultiAZ: z.boolean().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        AllowMajorVersionUpgrade: z.boolean().exactOptional(),
        AutoMinorVersionUpgrade: z.boolean().exactOptional(),
        LicenseModel: z.string().exactOptional(),
        Iops: z.int().exactOptional(),
        OptionGroupName: z.string().exactOptional(),
        NewDBInstanceIdentifier: z.string().exactOptional(),
        StorageType: z.string().exactOptional(),
        TdeCredentialArn: z.string().exactOptional(),
        TdeCredentialPassword: z.string().exactOptional(),
        CACertificateIdentifier: z.string().exactOptional(),
        Domain: z.string().exactOptional(),
        DomainFqdn: z.string().exactOptional(),
        DomainOu: z.string().exactOptional(),
        DomainAuthSecretArn: z.string().exactOptional(),
        DomainDnsIps: z.array(StringSchema).exactOptional(),
        CopyTagsToSnapshot: z.boolean().exactOptional(),
        MonitoringInterval: z.int().exactOptional(),
        DBPortNumber: z.int().exactOptional(),
        PubliclyAccessible: z.boolean().exactOptional(),
        MonitoringRoleArn: z.string().exactOptional(),
        DomainIAMRoleName: z.string().exactOptional(),
        DisableDomain: z.boolean().exactOptional(),
        PromotionTier: z.int().exactOptional(),
        EnableIAMDatabaseAuthentication: z.boolean().exactOptional(),
        EnablePerformanceInsights: z.boolean().exactOptional(),
        PerformanceInsightsKMSKeyId: z.string().exactOptional(),
        PerformanceInsightsRetentionPeriod: z.int().exactOptional(),
        CloudwatchLogsExportConfiguration: z
          .object({
            EnableLogTypes: z
              .intersection(
                LogTypeListSchema,
                z.any().meta({ description: 'The list of log types to enable.' }),
              )
              .exactOptional(),
            DisableLogTypes: z
              .intersection(
                LogTypeListSchema,
                z.any().meta({ description: 'The list of log types to disable.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the DB engine being used.</p> <p>For more information about exporting CloudWatch Logs for Amazon RDS DB instances, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs </a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about exporting CloudWatch Logs for Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          })
          .exactOptional(),
        ProcessorFeatures: z.array(z.intersection(ProcessorFeatureSchema, z.any())).exactOptional(),
        UseDefaultProcessorFeatures: z.boolean().exactOptional(),
        DeletionProtection: z.boolean().exactOptional(),
        MaxAllocatedStorage: z.int().exactOptional(),
        CertificateRotationRestart: z.boolean().exactOptional(),
        ReplicaMode: z.enum(['open-read-only', 'mounted']).exactOptional(),
        EnableCustomerOwnedIp: z.boolean().exactOptional(),
        AwsBackupRecoveryPointArn: z
          .string()
          .regex(
            /^arn:aws[a-z-]*:backup:[-a-z0-9]+:[0-9]{12}:[-a-z]+:([a-z0-9\-]+:)?[a-z][a-z0-9\-]{0,255}$/,
          )
          .min(43)
          .max(350)
          .exactOptional(),
        AutomationMode: z.enum(['full', 'all-paused']).exactOptional(),
        ResumeFullAutomationModeMinutes: z.int().exactOptional(),
        NetworkType: z.string().exactOptional(),
        StorageThroughput: z.int().exactOptional(),
        ManageMasterUserPassword: z.boolean().exactOptional(),
        RotateMasterUserPassword: z.boolean().exactOptional(),
        MasterUserSecretKmsKeyId: z.string().exactOptional(),
        Engine: z.string().exactOptional(),
        Action: z.literal('ModifyDBInstance'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBInstance: t.procedure
    .input(z.object({ Action: z.literal('ModifyDBInstance'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
