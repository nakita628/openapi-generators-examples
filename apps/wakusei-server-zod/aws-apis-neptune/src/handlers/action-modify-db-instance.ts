import { os } from '@orpc/server'
import * as z from 'zod'
import { LogTypeListSchema, StringSchema } from '../components'

export const getActionModifyDBInstance = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyDBInstance',
    description:
      'Modifies settings for a DB instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. To learn what modifications you can make to your DB instance, call <a>DescribeValidDBInstanceModifications</a> before you call <a>ModifyDBInstance</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBInstanceIdentifier: z.string(),
      AllocatedStorage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      DBInstanceClass: z.string().exactOptional(),
      DBSubnetGroupName: z.string().exactOptional(),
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
      ApplyImmediately: z.stringbool().exactOptional(),
      MasterUserPassword: z.string().exactOptional(),
      DBParameterGroupName: z.string().exactOptional(),
      BackupRetentionPeriod: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      PreferredBackupWindow: z.string().exactOptional(),
      PreferredMaintenanceWindow: z.string().exactOptional(),
      MultiAZ: z.stringbool().exactOptional(),
      EngineVersion: z.string().exactOptional(),
      AllowMajorVersionUpgrade: z.stringbool().exactOptional(),
      AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
      LicenseModel: z.string().exactOptional(),
      Iops: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      OptionGroupName: z.string().exactOptional(),
      NewDBInstanceIdentifier: z.string().exactOptional(),
      StorageType: z.string().exactOptional(),
      TdeCredentialArn: z.string().exactOptional(),
      TdeCredentialPassword: z.string().exactOptional(),
      CACertificateIdentifier: z.string().exactOptional(),
      Domain: z.string().exactOptional(),
      CopyTagsToSnapshot: z.stringbool().exactOptional(),
      MonitoringInterval: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      DBPortNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      PubliclyAccessible: z.stringbool().exactOptional(),
      MonitoringRoleArn: z.string().exactOptional(),
      DomainIAMRoleName: z.string().exactOptional(),
      PromotionTier: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
      EnablePerformanceInsights: z.stringbool().exactOptional(),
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
      DeletionProtection: z.stringbool().exactOptional(),
      Action: z.literal('ModifyDBInstance'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyDBInstance = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyDBInstance',
    description:
      'Modifies settings for a DB instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. To learn what modifications you can make to your DB instance, call <a>DescribeValidDBInstanceModifications</a> before you call <a>ModifyDBInstance</a>.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ModifyDBInstance'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
