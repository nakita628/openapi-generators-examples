import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProcessorFeatureSchema, StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionRestoreDBInstanceFromDBSnapshotRouter = t.router({
  getActionRestoreDBInstanceFromDBSnapshot: t.procedure
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        DBSnapshotIdentifier: z.string().exactOptional(),
        DBInstanceClass: z.string().exactOptional(),
        Port: z.int().exactOptional(),
        AvailabilityZone: z.string().exactOptional(),
        DBSubnetGroupName: z.string().exactOptional(),
        MultiAZ: z.boolean().exactOptional(),
        PubliclyAccessible: z.boolean().exactOptional(),
        AutoMinorVersionUpgrade: z.boolean().exactOptional(),
        LicenseModel: z.string().exactOptional(),
        DBName: z.string().exactOptional(),
        Engine: z.string().exactOptional(),
        Iops: z.int().exactOptional(),
        OptionGroupName: z.string().exactOptional(),
        Tags: z
          .array(z.intersection(TagSchema, z.any()))
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        StorageType: z.string().exactOptional(),
        TdeCredentialArn: z.string().exactOptional(),
        TdeCredentialPassword: z.string().exactOptional(),
        VpcSecurityGroupIds: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Domain: z.string().exactOptional(),
        DomainFqdn: z.string().exactOptional(),
        DomainOu: z.string().exactOptional(),
        DomainAuthSecretArn: z.string().exactOptional(),
        DomainDnsIps: z.array(StringSchema).exactOptional(),
        CopyTagsToSnapshot: z.boolean().exactOptional(),
        DomainIAMRoleName: z.string().exactOptional(),
        EnableIAMDatabaseAuthentication: z.boolean().exactOptional(),
        EnableCloudwatchLogsExports: z.array(StringSchema).exactOptional(),
        ProcessorFeatures: z.array(z.intersection(ProcessorFeatureSchema, z.any())).exactOptional(),
        UseDefaultProcessorFeatures: z.boolean().exactOptional(),
        DBParameterGroupName: z.string().exactOptional(),
        DeletionProtection: z.boolean().exactOptional(),
        EnableCustomerOwnedIp: z.boolean().exactOptional(),
        CustomIamInstanceProfile: z.string().exactOptional(),
        BackupTarget: z.string().exactOptional(),
        NetworkType: z.string().exactOptional(),
        StorageThroughput: z.int().exactOptional(),
        DBClusterSnapshotIdentifier: z.string().exactOptional(),
        AllocatedStorage: z.int().exactOptional(),
        Action: z.literal('RestoreDBInstanceFromDBSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreDBInstanceFromDBSnapshot: t.procedure
    .input(
      z.object({
        Action: z.literal('RestoreDBInstanceFromDBSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
