import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LogTypeListSchema, StringSchema } from '../components'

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
        CopyTagsToSnapshot: z.boolean().exactOptional(),
        MonitoringInterval: z.int().exactOptional(),
        DBPortNumber: z.int().exactOptional(),
        PubliclyAccessible: z.boolean().exactOptional(),
        MonitoringRoleArn: z.string().exactOptional(),
        DomainIAMRoleName: z.string().exactOptional(),
        PromotionTier: z.int().exactOptional(),
        EnableIAMDatabaseAuthentication: z.boolean().exactOptional(),
        EnablePerformanceInsights: z.boolean().exactOptional(),
        PerformanceInsightsKMSKeyId: z.string().exactOptional(),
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
              '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs.</p>',
          })
          .exactOptional(),
        DeletionProtection: z.boolean().exactOptional(),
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
