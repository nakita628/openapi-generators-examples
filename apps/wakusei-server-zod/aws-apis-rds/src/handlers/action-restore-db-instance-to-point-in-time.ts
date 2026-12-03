import { os } from '@orpc/server'
import * as z from 'zod'
import { ProcessorFeatureSchema, StringSchema, TagSchema } from '../components'

export const getActionRestoreDBInstanceToPointInTime = os
  .route({
    method: 'GET',
    path: '/#Action=RestoreDBInstanceToPointInTime',
    description:
      "<p>Restores a DB instance to an arbitrary point in time. You can restore to any point in time before the time identified by the LatestRestorableTime property. You can restore to a point up to the number of days specified by the BackupRetentionPeriod property.</p> <p>The target database is created with most of the original configuration, but in a system-selected Availability Zone, with the default security group, the default subnet group, and the default DB parameter group. By default, the new DB instance is created as a single-AZ deployment except when the instance is a SQL Server instance that has an option group that is associated with mirroring; in this case, the instance becomes a mirrored deployment and not a single-AZ deployment.</p> <note> <p>This command doesn't apply to Aurora MySQL and Aurora PostgreSQL. For Aurora, use <code>RestoreDBClusterToPointInTime</code>.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      SourceDBInstanceIdentifier: z.string().exactOptional(),
      TargetDBInstanceIdentifier: z.string(),
      RestoreTime: z.iso.datetime({ offset: true }).exactOptional(),
      UseLatestRestorableTime: z.stringbool().exactOptional(),
      DBInstanceClass: z.string().exactOptional(),
      Port: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      AvailabilityZone: z.string().exactOptional(),
      DBSubnetGroupName: z.string().exactOptional(),
      MultiAZ: z.stringbool().exactOptional(),
      PubliclyAccessible: z.stringbool().exactOptional(),
      AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
      LicenseModel: z.string().exactOptional(),
      DBName: z.string().exactOptional(),
      Engine: z.string().exactOptional(),
      Iops: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      OptionGroupName: z.string().exactOptional(),
      CopyTagsToSnapshot: z.stringbool().exactOptional(),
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
      TdeCredentialArn: z.string().exactOptional(),
      TdeCredentialPassword: z.string().exactOptional(),
      VpcSecurityGroupIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      Domain: z.string().exactOptional(),
      DomainIAMRoleName: z.string().exactOptional(),
      DomainFqdn: z.string().exactOptional(),
      DomainOu: z.string().exactOptional(),
      DomainAuthSecretArn: z.string().exactOptional(),
      DomainDnsIps: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        )
        .exactOptional(),
      EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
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
      DBParameterGroupName: z.string().exactOptional(),
      DeletionProtection: z.stringbool().exactOptional(),
      SourceDbiResourceId: z.string().exactOptional(),
      MaxAllocatedStorage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      SourceDBInstanceAutomatedBackupsArn: z.string().exactOptional(),
      EnableCustomerOwnedIp: z.stringbool().exactOptional(),
      CustomIamInstanceProfile: z.string().exactOptional(),
      BackupTarget: z.string().exactOptional(),
      NetworkType: z.string().exactOptional(),
      StorageThroughput: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      AllocatedStorage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Action: z.literal('RestoreDBInstanceToPointInTime'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRestoreDBInstanceToPointInTime = os
  .route({
    method: 'POST',
    path: '/#Action=RestoreDBInstanceToPointInTime',
    description:
      "<p>Restores a DB instance to an arbitrary point in time. You can restore to any point in time before the time identified by the LatestRestorableTime property. You can restore to a point up to the number of days specified by the BackupRetentionPeriod property.</p> <p>The target database is created with most of the original configuration, but in a system-selected Availability Zone, with the default security group, the default subnet group, and the default DB parameter group. By default, the new DB instance is created as a single-AZ deployment except when the instance is a SQL Server instance that has an option group that is associated with mirroring; in this case, the instance becomes a mirrored deployment and not a single-AZ deployment.</p> <note> <p>This command doesn't apply to Aurora MySQL and Aurora PostgreSQL. For Aurora, use <code>RestoreDBClusterToPointInTime</code>.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('RestoreDBInstanceToPointInTime'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
