import { os } from '@orpc/server'
import * as z from 'zod'
import { ProcessorFeatureSchema, StringSchema, TagSchema } from '../components'

export const getActionCreateDBInstanceReadReplica = os
  .route({
    method: 'GET',
    path: '/#Action=CreateDBInstanceReadReplica',
    description:
      '<p>Creates a new DB instance that acts as a read replica for an existing source DB instance or Multi-AZ DB cluster. You can create a read replica for a DB instance running MySQL, MariaDB, Oracle, PostgreSQL, or SQL Server. You can create a read replica for a Multi-AZ DB cluster running MySQL or PostgreSQL. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html">Working with read replicas</a> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html#multi-az-db-clusters-migrating-to-instance-with-read-replica">Migrating from a Multi-AZ DB cluster to a DB instance using a read replica</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Amazon Aurora doesn\'t support this operation. Call the <code>CreateDBInstance</code> operation to create a DB instance for an Aurora DB cluster.</p> <p>All read replica DB instances are created with backups disabled. All other attributes (including DB security groups and DB parameter groups) are inherited from the source DB instance or cluster, except as specified.</p> <important> <p>Your source DB instance or cluster must have backup retention enabled.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBInstanceIdentifier: z.string(),
      SourceDBInstanceIdentifier: z.string().exactOptional(),
      DBInstanceClass: z.string().exactOptional(),
      AvailabilityZone: z.string().exactOptional(),
      Port: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      MultiAZ: z.stringbool().exactOptional(),
      AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
      Iops: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      OptionGroupName: z.string().exactOptional(),
      DBParameterGroupName: z.string().exactOptional(),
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
      DBSubnetGroupName: z.string().exactOptional(),
      VpcSecurityGroupIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      StorageType: z.string().exactOptional(),
      CopyTagsToSnapshot: z.stringbool().exactOptional(),
      MonitoringInterval: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      MonitoringRoleArn: z.string().exactOptional(),
      KmsKeyId: z.string().exactOptional(),
      PreSignedUrl: z.string().exactOptional(),
      EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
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
      ReplicaMode: z.enum(['open-read-only', 'mounted']).exactOptional(),
      MaxAllocatedStorage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      CustomIamInstanceProfile: z.string().exactOptional(),
      NetworkType: z.string().exactOptional(),
      StorageThroughput: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      EnableCustomerOwnedIp: z.stringbool().exactOptional(),
      AllocatedStorage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      SourceDBClusterIdentifier: z.string().exactOptional(),
      SourceRegion: z.string().exactOptional(),
      Action: z.literal('CreateDBInstanceReadReplica'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateDBInstanceReadReplica = os
  .route({
    method: 'POST',
    path: '/#Action=CreateDBInstanceReadReplica',
    description:
      '<p>Creates a new DB instance that acts as a read replica for an existing source DB instance or Multi-AZ DB cluster. You can create a read replica for a DB instance running MySQL, MariaDB, Oracle, PostgreSQL, or SQL Server. You can create a read replica for a Multi-AZ DB cluster running MySQL or PostgreSQL. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html">Working with read replicas</a> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html#multi-az-db-clusters-migrating-to-instance-with-read-replica">Migrating from a Multi-AZ DB cluster to a DB instance using a read replica</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Amazon Aurora doesn\'t support this operation. Call the <code>CreateDBInstance</code> operation to create a DB instance for an Aurora DB cluster.</p> <p>All read replica DB instances are created with backups disabled. All other attributes (including DB security groups and DB parameter groups) are inherited from the source DB instance or cluster, except as specified.</p> <important> <p>Your source DB instance or cluster must have backup retention enabled.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('CreateDBInstanceReadReplica'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
