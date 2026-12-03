import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProcessorFeatureSchema, StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBInstanceReadReplicaRouter = t.router({
  getActionCreateDBInstanceReadReplica: t.procedure
    .input(
      v.object({
        DBInstanceIdentifier: v.string(),
        SourceDBInstanceIdentifier: v.optional(v.string()),
        DBInstanceClass: v.optional(v.string()),
        AvailabilityZone: v.optional(v.string()),
        Port: v.optional(v.pipe(v.number(), v.integer())),
        MultiAZ: v.optional(v.boolean()),
        AutoMinorVersionUpgrade: v.optional(v.boolean()),
        Iops: v.optional(v.pipe(v.number(), v.integer())),
        OptionGroupName: v.optional(v.string()),
        DBParameterGroupName: v.optional(v.string()),
        PubliclyAccessible: v.optional(v.boolean()),
        Tags: v.optional(
          v.pipe(
            v.array(v.intersect([TagSchema, v.any()])),
            v.description(
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            ),
          ),
        ),
        DBSubnetGroupName: v.optional(v.string()),
        VpcSecurityGroupIds: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        StorageType: v.optional(v.string()),
        CopyTagsToSnapshot: v.optional(v.boolean()),
        MonitoringInterval: v.optional(v.pipe(v.number(), v.integer())),
        MonitoringRoleArn: v.optional(v.string()),
        KmsKeyId: v.optional(v.string()),
        PreSignedUrl: v.optional(v.string()),
        EnableIAMDatabaseAuthentication: v.optional(v.boolean()),
        EnablePerformanceInsights: v.optional(v.boolean()),
        PerformanceInsightsKMSKeyId: v.optional(v.string()),
        PerformanceInsightsRetentionPeriod: v.optional(v.pipe(v.number(), v.integer())),
        EnableCloudwatchLogsExports: v.optional(v.array(StringSchema)),
        ProcessorFeatures: v.optional(v.array(v.intersect([ProcessorFeatureSchema, v.any()]))),
        UseDefaultProcessorFeatures: v.optional(v.boolean()),
        DeletionProtection: v.optional(v.boolean()),
        Domain: v.optional(v.string()),
        DomainIAMRoleName: v.optional(v.string()),
        DomainFqdn: v.optional(v.string()),
        DomainOu: v.optional(v.string()),
        DomainAuthSecretArn: v.optional(v.string()),
        DomainDnsIps: v.optional(v.array(StringSchema)),
        ReplicaMode: v.optional(v.picklist(['open-read-only', 'mounted'])),
        MaxAllocatedStorage: v.optional(v.pipe(v.number(), v.integer())),
        CustomIamInstanceProfile: v.optional(v.string()),
        NetworkType: v.optional(v.string()),
        StorageThroughput: v.optional(v.pipe(v.number(), v.integer())),
        EnableCustomerOwnedIp: v.optional(v.boolean()),
        AllocatedStorage: v.optional(v.pipe(v.number(), v.integer())),
        SourceDBClusterIdentifier: v.optional(v.string()),
        SourceRegion: v.optional(v.string()),
        Action: v.literal('CreateDBInstanceReadReplica'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBInstanceReadReplica: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateDBInstanceReadReplica'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
