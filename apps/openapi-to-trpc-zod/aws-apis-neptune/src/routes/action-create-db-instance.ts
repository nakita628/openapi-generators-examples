import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBInstanceRouter = t.router({
  getActionCreateDBInstance: t.procedure
    .input(
      z.object({
        DBName: z.string().exactOptional(),
        DBInstanceIdentifier: z.string(),
        AllocatedStorage: z.int().exactOptional(),
        DBInstanceClass: z.string(),
        Engine: z.string(),
        MasterUsername: z.string().exactOptional(),
        MasterUserPassword: z.string().exactOptional(),
        DBSecurityGroups: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        VpcSecurityGroupIds: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        AvailabilityZone: z.string().exactOptional(),
        DBSubnetGroupName: z.string().exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        DBParameterGroupName: z.string().exactOptional(),
        BackupRetentionPeriod: z.int().exactOptional(),
        PreferredBackupWindow: z.string().exactOptional(),
        Port: z.int().exactOptional(),
        MultiAZ: z.boolean().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        AutoMinorVersionUpgrade: z.boolean().exactOptional(),
        LicenseModel: z.string().exactOptional(),
        Iops: z.int().exactOptional(),
        OptionGroupName: z.string().exactOptional(),
        CharacterSetName: z.string().exactOptional(),
        PubliclyAccessible: z.boolean().exactOptional(),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        DBClusterIdentifier: z.string(),
        StorageType: z.string().exactOptional(),
        TdeCredentialArn: z.string().exactOptional(),
        TdeCredentialPassword: z.string().exactOptional(),
        StorageEncrypted: z.boolean().exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        Domain: z.string().exactOptional(),
        CopyTagsToSnapshot: z.boolean().exactOptional(),
        MonitoringInterval: z.int().exactOptional(),
        MonitoringRoleArn: z.string().exactOptional(),
        DomainIAMRoleName: z.string().exactOptional(),
        PromotionTier: z.int().exactOptional(),
        Timezone: z.string().exactOptional(),
        EnableIAMDatabaseAuthentication: z.boolean().exactOptional(),
        EnablePerformanceInsights: z.boolean().exactOptional(),
        PerformanceInsightsKMSKeyId: z.string().exactOptional(),
        EnableCloudwatchLogsExports: z.array(StringSchema).exactOptional(),
        DeletionProtection: z.boolean().exactOptional(),
        Action: z.literal('CreateDBInstance'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBInstance: t.procedure
    .input(z.object({ Action: z.literal('CreateDBInstance'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
