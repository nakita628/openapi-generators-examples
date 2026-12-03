import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProcessorFeatureSchema, StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionRestoreDBInstanceToPointInTimeRouter = t.router({
  getActionRestoreDBInstanceToPointInTime: t.procedure
    .input(
      z.object({
        SourceDBInstanceIdentifier: z.string().exactOptional(),
        TargetDBInstanceIdentifier: z.string(),
        RestoreTime: z.iso.datetime({ offset: true }).exactOptional(),
        UseLatestRestorableTime: z.boolean().exactOptional(),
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
        CopyTagsToSnapshot: z.boolean().exactOptional(),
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
        DomainIAMRoleName: z.string().exactOptional(),
        DomainFqdn: z.string().exactOptional(),
        DomainOu: z.string().exactOptional(),
        DomainAuthSecretArn: z.string().exactOptional(),
        DomainDnsIps: z.array(StringSchema).exactOptional(),
        EnableIAMDatabaseAuthentication: z.boolean().exactOptional(),
        EnableCloudwatchLogsExports: z.array(StringSchema).exactOptional(),
        ProcessorFeatures: z.array(z.intersection(ProcessorFeatureSchema, z.any())).exactOptional(),
        UseDefaultProcessorFeatures: z.boolean().exactOptional(),
        DBParameterGroupName: z.string().exactOptional(),
        DeletionProtection: z.boolean().exactOptional(),
        SourceDbiResourceId: z.string().exactOptional(),
        MaxAllocatedStorage: z.int().exactOptional(),
        SourceDBInstanceAutomatedBackupsArn: z.string().exactOptional(),
        EnableCustomerOwnedIp: z.boolean().exactOptional(),
        CustomIamInstanceProfile: z.string().exactOptional(),
        BackupTarget: z.string().exactOptional(),
        NetworkType: z.string().exactOptional(),
        StorageThroughput: z.int().exactOptional(),
        AllocatedStorage: z.int().exactOptional(),
        Action: z.literal('RestoreDBInstanceToPointInTime'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreDBInstanceToPointInTime: t.procedure
    .input(
      z.object({
        Action: z.literal('RestoreDBInstanceToPointInTime'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
