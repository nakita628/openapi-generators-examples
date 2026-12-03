import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LogTypeListSchema, StringSchema } from '../components'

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
        CopyTagsToSnapshot: v.optional(v.boolean()),
        MonitoringInterval: v.optional(v.pipe(v.number(), v.integer())),
        DBPortNumber: v.optional(v.pipe(v.number(), v.integer())),
        PubliclyAccessible: v.optional(v.boolean()),
        MonitoringRoleArn: v.optional(v.string()),
        DomainIAMRoleName: v.optional(v.string()),
        PromotionTier: v.optional(v.pipe(v.number(), v.integer())),
        EnableIAMDatabaseAuthentication: v.optional(v.boolean()),
        EnablePerformanceInsights: v.optional(v.boolean()),
        PerformanceInsightsKMSKeyId: v.optional(v.string()),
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
              '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs.</p>',
            ),
          ),
        ),
        DeletionProtection: v.optional(v.boolean()),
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
