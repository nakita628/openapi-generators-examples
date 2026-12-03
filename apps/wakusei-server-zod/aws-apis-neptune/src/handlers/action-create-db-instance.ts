import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema, TagSchema } from '../components'

export const getActionCreateDBInstance = os
  .route({
    method: 'GET',
    path: '/#Action=CreateDBInstance',
    description: 'Creates a new DB instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBName: z.string().exactOptional(),
      DBInstanceIdentifier: z.string(),
      AllocatedStorage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      DBInstanceClass: z.string(),
      Engine: z.string(),
      MasterUsername: z.string().exactOptional(),
      MasterUserPassword: z.string().exactOptional(),
      DBSecurityGroups: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      VpcSecurityGroupIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      AvailabilityZone: z.string().exactOptional(),
      DBSubnetGroupName: z.string().exactOptional(),
      PreferredMaintenanceWindow: z.string().exactOptional(),
      DBParameterGroupName: z.string().exactOptional(),
      BackupRetentionPeriod: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      PreferredBackupWindow: z.string().exactOptional(),
      Port: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      MultiAZ: z.stringbool().exactOptional(),
      EngineVersion: z.string().exactOptional(),
      AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
      LicenseModel: z.string().exactOptional(),
      Iops: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      OptionGroupName: z.string().exactOptional(),
      CharacterSetName: z.string().exactOptional(),
      PubliclyAccessible: z.stringbool().exactOptional(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSchema, z.any())),
        )
        .exactOptional(),
      DBClusterIdentifier: z.string(),
      StorageType: z.string().exactOptional(),
      TdeCredentialArn: z.string().exactOptional(),
      TdeCredentialPassword: z.string().exactOptional(),
      StorageEncrypted: z.stringbool().exactOptional(),
      KmsKeyId: z.string().exactOptional(),
      Domain: z.string().exactOptional(),
      CopyTagsToSnapshot: z.stringbool().exactOptional(),
      MonitoringInterval: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      MonitoringRoleArn: z.string().exactOptional(),
      DomainIAMRoleName: z.string().exactOptional(),
      PromotionTier: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Timezone: z.string().exactOptional(),
      EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
      EnablePerformanceInsights: z.stringbool().exactOptional(),
      PerformanceInsightsKMSKeyId: z.string().exactOptional(),
      EnableCloudwatchLogsExports: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        )
        .exactOptional(),
      DeletionProtection: z.stringbool().exactOptional(),
      Action: z.literal('CreateDBInstance'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateDBInstance = os
  .route({
    method: 'POST',
    path: '/#Action=CreateDBInstance',
    description: 'Creates a new DB instance.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateDBInstance'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
