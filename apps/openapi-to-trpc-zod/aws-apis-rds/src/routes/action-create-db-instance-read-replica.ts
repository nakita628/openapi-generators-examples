import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProcessorFeatureSchema, StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBInstanceReadReplicaRouter = t.router({
  getActionCreateDBInstanceReadReplica: t.procedure
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        SourceDBInstanceIdentifier: z.string().exactOptional(),
        DBInstanceClass: z.string().exactOptional(),
        AvailabilityZone: z.string().exactOptional(),
        Port: z.int().exactOptional(),
        MultiAZ: z.boolean().exactOptional(),
        AutoMinorVersionUpgrade: z.boolean().exactOptional(),
        Iops: z.int().exactOptional(),
        OptionGroupName: z.string().exactOptional(),
        DBParameterGroupName: z.string().exactOptional(),
        PubliclyAccessible: z.boolean().exactOptional(),
        Tags: z
          .array(z.intersection(TagSchema, z.any()))
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        DBSubnetGroupName: z.string().exactOptional(),
        VpcSecurityGroupIds: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        StorageType: z.string().exactOptional(),
        CopyTagsToSnapshot: z.boolean().exactOptional(),
        MonitoringInterval: z.int().exactOptional(),
        MonitoringRoleArn: z.string().exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        PreSignedUrl: z.string().exactOptional(),
        EnableIAMDatabaseAuthentication: z.boolean().exactOptional(),
        EnablePerformanceInsights: z.boolean().exactOptional(),
        PerformanceInsightsKMSKeyId: z.string().exactOptional(),
        PerformanceInsightsRetentionPeriod: z.int().exactOptional(),
        EnableCloudwatchLogsExports: z.array(StringSchema).exactOptional(),
        ProcessorFeatures: z.array(z.intersection(ProcessorFeatureSchema, z.any())).exactOptional(),
        UseDefaultProcessorFeatures: z.boolean().exactOptional(),
        DeletionProtection: z.boolean().exactOptional(),
        Domain: z.string().exactOptional(),
        DomainIAMRoleName: z.string().exactOptional(),
        DomainFqdn: z.string().exactOptional(),
        DomainOu: z.string().exactOptional(),
        DomainAuthSecretArn: z.string().exactOptional(),
        DomainDnsIps: z.array(StringSchema).exactOptional(),
        ReplicaMode: z.enum(['open-read-only', 'mounted']).exactOptional(),
        MaxAllocatedStorage: z.int().exactOptional(),
        CustomIamInstanceProfile: z.string().exactOptional(),
        NetworkType: z.string().exactOptional(),
        StorageThroughput: z.int().exactOptional(),
        EnableCustomerOwnedIp: z.boolean().exactOptional(),
        AllocatedStorage: z.int().exactOptional(),
        SourceDBClusterIdentifier: z.string().exactOptional(),
        SourceRegion: z.string().exactOptional(),
        Action: z.literal('CreateDBInstanceReadReplica'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBInstanceReadReplica: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateDBInstanceReadReplica'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
