import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProcessorFeatureSchema, StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionRestoreDBInstanceFromDBSnapshotRouter = t.router({
  getActionRestoreDBInstanceFromDBSnapshot: t.procedure
    .input(
      v.object({
        DBInstanceIdentifier: v.string(),
        DBSnapshotIdentifier: v.optional(v.string()),
        DBInstanceClass: v.optional(v.string()),
        Port: v.optional(v.pipe(v.number(), v.integer())),
        AvailabilityZone: v.optional(v.string()),
        DBSubnetGroupName: v.optional(v.string()),
        MultiAZ: v.optional(v.boolean()),
        PubliclyAccessible: v.optional(v.boolean()),
        AutoMinorVersionUpgrade: v.optional(v.boolean()),
        LicenseModel: v.optional(v.string()),
        DBName: v.optional(v.string()),
        Engine: v.optional(v.string()),
        Iops: v.optional(v.pipe(v.number(), v.integer())),
        OptionGroupName: v.optional(v.string()),
        Tags: v.optional(
          v.pipe(
            v.array(v.intersect([TagSchema, v.any()])),
            v.description(
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            ),
          ),
        ),
        StorageType: v.optional(v.string()),
        TdeCredentialArn: v.optional(v.string()),
        TdeCredentialPassword: v.optional(v.string()),
        VpcSecurityGroupIds: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Domain: v.optional(v.string()),
        DomainFqdn: v.optional(v.string()),
        DomainOu: v.optional(v.string()),
        DomainAuthSecretArn: v.optional(v.string()),
        DomainDnsIps: v.optional(v.array(StringSchema)),
        CopyTagsToSnapshot: v.optional(v.boolean()),
        DomainIAMRoleName: v.optional(v.string()),
        EnableIAMDatabaseAuthentication: v.optional(v.boolean()),
        EnableCloudwatchLogsExports: v.optional(v.array(StringSchema)),
        ProcessorFeatures: v.optional(v.array(v.intersect([ProcessorFeatureSchema, v.any()]))),
        UseDefaultProcessorFeatures: v.optional(v.boolean()),
        DBParameterGroupName: v.optional(v.string()),
        DeletionProtection: v.optional(v.boolean()),
        EnableCustomerOwnedIp: v.optional(v.boolean()),
        CustomIamInstanceProfile: v.optional(v.string()),
        BackupTarget: v.optional(v.string()),
        NetworkType: v.optional(v.string()),
        StorageThroughput: v.optional(v.pipe(v.number(), v.integer())),
        DBClusterSnapshotIdentifier: v.optional(v.string()),
        AllocatedStorage: v.optional(v.pipe(v.number(), v.integer())),
        Action: v.literal('RestoreDBInstanceFromDBSnapshot'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreDBInstanceFromDBSnapshot: t.procedure
    .input(
      v.object({
        Action: v.literal('RestoreDBInstanceFromDBSnapshot'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
