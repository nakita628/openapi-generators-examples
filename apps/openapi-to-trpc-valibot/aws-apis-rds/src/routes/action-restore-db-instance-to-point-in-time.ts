import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProcessorFeatureSchema, StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionRestoreDBInstanceToPointInTimeRouter = t.router({
  getActionRestoreDBInstanceToPointInTime: t.procedure
    .input(
      v.object({
        SourceDBInstanceIdentifier: v.optional(v.string()),
        TargetDBInstanceIdentifier: v.string(),
        RestoreTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        UseLatestRestorableTime: v.optional(v.boolean()),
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
        CopyTagsToSnapshot: v.optional(v.boolean()),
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
        DomainIAMRoleName: v.optional(v.string()),
        DomainFqdn: v.optional(v.string()),
        DomainOu: v.optional(v.string()),
        DomainAuthSecretArn: v.optional(v.string()),
        DomainDnsIps: v.optional(v.array(StringSchema)),
        EnableIAMDatabaseAuthentication: v.optional(v.boolean()),
        EnableCloudwatchLogsExports: v.optional(v.array(StringSchema)),
        ProcessorFeatures: v.optional(v.array(v.intersect([ProcessorFeatureSchema, v.any()]))),
        UseDefaultProcessorFeatures: v.optional(v.boolean()),
        DBParameterGroupName: v.optional(v.string()),
        DeletionProtection: v.optional(v.boolean()),
        SourceDbiResourceId: v.optional(v.string()),
        MaxAllocatedStorage: v.optional(v.pipe(v.number(), v.integer())),
        SourceDBInstanceAutomatedBackupsArn: v.optional(v.string()),
        EnableCustomerOwnedIp: v.optional(v.boolean()),
        CustomIamInstanceProfile: v.optional(v.string()),
        BackupTarget: v.optional(v.string()),
        NetworkType: v.optional(v.string()),
        StorageThroughput: v.optional(v.pipe(v.number(), v.integer())),
        AllocatedStorage: v.optional(v.pipe(v.number(), v.integer())),
        Action: v.literal('RestoreDBInstanceToPointInTime'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreDBInstanceToPointInTime: t.procedure
    .input(
      v.object({
        Action: v.literal('RestoreDBInstanceToPointInTime'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
