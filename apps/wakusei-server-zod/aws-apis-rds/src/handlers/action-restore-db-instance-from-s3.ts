import { os } from '@orpc/server'
import * as z from 'zod'
import { ProcessorFeatureSchema, StringSchema, TagSchema } from '../components'

export const getActionRestoreDBInstanceFromS3 = os
  .route({
    method: 'GET',
    path: '/#Action=RestoreDBInstanceFromS3',
    description:
      '<p>Amazon Relational Database Service (Amazon RDS) supports importing MySQL databases by using backup files. You can create a backup of your on-premises database, store it on Amazon Simple Storage Service (Amazon S3), and then restore the backup file onto a new Amazon RDS DB instance running MySQL. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/MySQL.Procedural.Importing.html">Importing Data into an Amazon RDS MySQL DB Instance</a> in the <i>Amazon RDS User Guide.</i> </p> <p>This command doesn\'t apply to RDS Custom.</p>',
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
      PubliclyAccessible: z.stringbool().exactOptional(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSchema, z.any())),
        )
        .meta({
          description:
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
        })
        .exactOptional(),
      StorageType: z.string().exactOptional(),
      StorageEncrypted: z.stringbool().exactOptional(),
      KmsKeyId: z.string().exactOptional(),
      CopyTagsToSnapshot: z.stringbool().exactOptional(),
      MonitoringInterval: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      MonitoringRoleArn: z.string().exactOptional(),
      EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
      SourceEngine: z.string(),
      SourceEngineVersion: z.string(),
      S3BucketName: z.string(),
      S3Prefix: z.string().exactOptional(),
      S3IngestionRoleArn: z.string(),
      EnablePerformanceInsights: z.stringbool().exactOptional(),
      PerformanceInsightsKMSKeyId: z.string().exactOptional(),
      PerformanceInsightsRetentionPeriod: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      EnableCloudwatchLogsExports: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        )
        .exactOptional(),
      ProcessorFeatures: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ProcessorFeatureSchema, z.any())),
        )
        .exactOptional(),
      UseDefaultProcessorFeatures: z.stringbool().exactOptional(),
      DeletionProtection: z.stringbool().exactOptional(),
      MaxAllocatedStorage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      NetworkType: z.string().exactOptional(),
      StorageThroughput: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ManageMasterUserPassword: z.stringbool().exactOptional(),
      MasterUserSecretKmsKeyId: z.string().exactOptional(),
      Action: z.literal('RestoreDBInstanceFromS3'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRestoreDBInstanceFromS3 = os
  .route({
    method: 'POST',
    path: '/#Action=RestoreDBInstanceFromS3',
    description:
      '<p>Amazon Relational Database Service (Amazon RDS) supports importing MySQL databases by using backup files. You can create a backup of your on-premises database, store it on Amazon Simple Storage Service (Amazon S3), and then restore the backup file onto a new Amazon RDS DB instance running MySQL. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/MySQL.Procedural.Importing.html">Importing Data into an Amazon RDS MySQL DB Instance</a> in the <i>Amazon RDS User Guide.</i> </p> <p>This command doesn\'t apply to RDS Custom.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('RestoreDBInstanceFromS3'), Version: z.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
