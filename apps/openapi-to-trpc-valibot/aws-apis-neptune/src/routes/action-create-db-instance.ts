import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBInstanceRouter = t.router({
  getActionCreateDBInstance: t.procedure
    .input(
      v.object({
        DBName: v.optional(v.string()),
        DBInstanceIdentifier: v.string(),
        AllocatedStorage: v.optional(v.pipe(v.number(), v.integer())),
        DBInstanceClass: v.string(),
        Engine: v.string(),
        MasterUsername: v.optional(v.string()),
        MasterUserPassword: v.optional(v.string()),
        DBSecurityGroups: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        VpcSecurityGroupIds: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        AvailabilityZone: v.optional(v.string()),
        DBSubnetGroupName: v.optional(v.string()),
        PreferredMaintenanceWindow: v.optional(v.string()),
        DBParameterGroupName: v.optional(v.string()),
        BackupRetentionPeriod: v.optional(v.pipe(v.number(), v.integer())),
        PreferredBackupWindow: v.optional(v.string()),
        Port: v.optional(v.pipe(v.number(), v.integer())),
        MultiAZ: v.optional(v.boolean()),
        EngineVersion: v.optional(v.string()),
        AutoMinorVersionUpgrade: v.optional(v.boolean()),
        LicenseModel: v.optional(v.string()),
        Iops: v.optional(v.pipe(v.number(), v.integer())),
        OptionGroupName: v.optional(v.string()),
        CharacterSetName: v.optional(v.string()),
        PubliclyAccessible: v.optional(v.boolean()),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        DBClusterIdentifier: v.string(),
        StorageType: v.optional(v.string()),
        TdeCredentialArn: v.optional(v.string()),
        TdeCredentialPassword: v.optional(v.string()),
        StorageEncrypted: v.optional(v.boolean()),
        KmsKeyId: v.optional(v.string()),
        Domain: v.optional(v.string()),
        CopyTagsToSnapshot: v.optional(v.boolean()),
        MonitoringInterval: v.optional(v.pipe(v.number(), v.integer())),
        MonitoringRoleArn: v.optional(v.string()),
        DomainIAMRoleName: v.optional(v.string()),
        PromotionTier: v.optional(v.pipe(v.number(), v.integer())),
        Timezone: v.optional(v.string()),
        EnableIAMDatabaseAuthentication: v.optional(v.boolean()),
        EnablePerformanceInsights: v.optional(v.boolean()),
        PerformanceInsightsKMSKeyId: v.optional(v.string()),
        EnableCloudwatchLogsExports: v.optional(v.array(StringSchema)),
        DeletionProtection: v.optional(v.boolean()),
        Action: v.literal('CreateDBInstance'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBInstance: t.procedure
    .input(v.object({ Action: v.literal('CreateDBInstance'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
