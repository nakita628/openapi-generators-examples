import { os } from '@orpc/server'
import * as z from 'zod'
import { ProcessorFeatureSchema, StringSchema, TagSchema } from '../components'

export const getActionRestoreDBInstanceFromDBSnapshot = os
  .route({
    method: 'GET',
    path: '/#Action=RestoreDBInstanceFromDBSnapshot',
    description:
      "<p>Creates a new DB instance from a DB snapshot. The target database is created from the source database restore point with most of the source's original configuration, including the default security group and DB parameter group. By default, the new DB instance is created as a Single-AZ deployment, except when the instance is a SQL Server instance that has an option group associated with mirroring. In this case, the instance becomes a Multi-AZ deployment, not a Single-AZ deployment.</p> <p>If you want to replace your original DB instance with the new, restored DB instance, then rename your original DB instance before you call the RestoreDBInstanceFromDBSnapshot action. RDS doesn't allow two DB instances with the same name. After you have renamed your original DB instance with a different identifier, then you can pass the original name of the DB instance as the DBInstanceIdentifier in the call to the RestoreDBInstanceFromDBSnapshot action. The result is that you replace the original DB instance with the DB instance created from the snapshot.</p> <p>If you are restoring from a shared manual DB snapshot, the <code>DBSnapshotIdentifier</code> must be the ARN of the shared DB snapshot.</p> <note> <p>This command doesn't apply to Aurora MySQL and Aurora PostgreSQL. For Aurora, use <code>RestoreDBClusterFromSnapshot</code>.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBInstanceIdentifier: z.string(),
      DBSnapshotIdentifier: z.string().exactOptional(),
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
      DomainFqdn: z.string().exactOptional(),
      DomainOu: z.string().exactOptional(),
      DomainAuthSecretArn: z.string().exactOptional(),
      DomainDnsIps: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        )
        .exactOptional(),
      CopyTagsToSnapshot: z.stringbool().exactOptional(),
      DomainIAMRoleName: z.string().exactOptional(),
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
      DBClusterSnapshotIdentifier: z.string().exactOptional(),
      AllocatedStorage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Action: z.literal('RestoreDBInstanceFromDBSnapshot'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRestoreDBInstanceFromDBSnapshot = os
  .route({
    method: 'POST',
    path: '/#Action=RestoreDBInstanceFromDBSnapshot',
    description:
      "<p>Creates a new DB instance from a DB snapshot. The target database is created from the source database restore point with most of the source's original configuration, including the default security group and DB parameter group. By default, the new DB instance is created as a Single-AZ deployment, except when the instance is a SQL Server instance that has an option group associated with mirroring. In this case, the instance becomes a Multi-AZ deployment, not a Single-AZ deployment.</p> <p>If you want to replace your original DB instance with the new, restored DB instance, then rename your original DB instance before you call the RestoreDBInstanceFromDBSnapshot action. RDS doesn't allow two DB instances with the same name. After you have renamed your original DB instance with a different identifier, then you can pass the original name of the DB instance as the DBInstanceIdentifier in the call to the RestoreDBInstanceFromDBSnapshot action. The result is that you replace the original DB instance with the DB instance created from the snapshot.</p> <p>If you are restoring from a shared manual DB snapshot, the <code>DBSnapshotIdentifier</code> must be the ARN of the shared DB snapshot.</p> <note> <p>This command doesn't apply to Aurora MySQL and Aurora PostgreSQL. For Aurora, use <code>RestoreDBClusterFromSnapshot</code>.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('RestoreDBInstanceFromDBSnapshot'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
