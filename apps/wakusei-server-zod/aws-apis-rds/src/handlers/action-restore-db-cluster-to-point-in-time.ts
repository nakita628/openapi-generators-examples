import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BooleanOptionalSchema,
  DoubleOptionalSchema,
  IntegerOptionalSchema,
  StringSchema,
  TagSchema,
} from '../components'

export const getActionRestoreDBClusterToPointInTime = os
  .route({
    method: 'GET',
    path: '/#Action=RestoreDBClusterToPointInTime',
    description:
      '<p>Restores a DB cluster to an arbitrary point in time. Users can restore to any point in time before <code>LatestRestorableTime</code> for up to <code>BackupRetentionPeriod</code> days. The target DB cluster is created from the source DB cluster with the same configuration as the original DB cluster, except that the new DB cluster is created with the default DB security group.</p> <note> <p>For Aurora, this action only restores the DB cluster, not the DB instances for that DB cluster. You must invoke the <code>CreateDBInstance</code> action to create DB instances for the restored DB cluster, specifying the identifier of the restored DB cluster in <code>DBClusterIdentifier</code>. You can create DB instances only after the <code>RestoreDBClusterToPointInTime</code> action has completed and the DB cluster is available.</p> </note> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide.</i> </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBClusterIdentifier: z.string(),
      RestoreType: z.string().exactOptional(),
      SourceDBClusterIdentifier: z.string().exactOptional(),
      RestoreToTime: z.iso.datetime({ offset: true }).exactOptional(),
      UseLatestRestorableTime: z.stringbool().exactOptional(),
      Port: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      DBSubnetGroupName: z.string().exactOptional(),
      OptionGroupName: z.string().exactOptional(),
      VpcSecurityGroupIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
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
      KmsKeyId: z.string().exactOptional(),
      EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
      BacktrackWindow: z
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
      DBClusterParameterGroupName: z.string().exactOptional(),
      DeletionProtection: z.stringbool().exactOptional(),
      CopyTagsToSnapshot: z.stringbool().exactOptional(),
      Domain: z.string().exactOptional(),
      DomainIAMRoleName: z.string().exactOptional(),
      ScalingConfiguration: z
        .object({
          MinCapacity: z
            .intersection(
              IntegerOptionalSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The minimum capacity for an Aurora DB cluster in <code>serverless</code> DB engine mode.</p> <p>For Aurora MySQL, valid capacity values are <code>1</code>, <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>128</code>, and <code>256</code>.</p> <p>For Aurora PostgreSQL, valid capacity values are <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>192</code>, and <code>384</code>.</p> <p>The minimum capacity must be less than or equal to the maximum capacity.</p>',
                }),
            )
            .exactOptional(),
          MaxCapacity: z
            .intersection(
              IntegerOptionalSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The maximum capacity for an Aurora DB cluster in <code>serverless</code> DB engine mode.</p> <p>For Aurora MySQL, valid capacity values are <code>1</code>, <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>128</code>, and <code>256</code>.</p> <p>For Aurora PostgreSQL, valid capacity values are <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>192</code>, and <code>384</code>.</p> <p>The maximum capacity must be greater than or equal to the minimum capacity.</p>',
                }),
            )
            .exactOptional(),
          AutoPause: z
            .intersection(
              BooleanOptionalSchema,
              z
                .any()
                .meta({
                  description:
                    "<p>A value that indicates whether to allow or disallow automatic pause for an Aurora DB cluster in <code>serverless</code> DB engine mode. A DB cluster can be paused only when it's idle (it has no connections).</p> <note> <p>If a DB cluster is paused for more than seven days, the DB cluster might be backed up with a snapshot. In this case, the DB cluster is restored when there is a request to connect to it.</p> </note>",
                }),
            )
            .exactOptional(),
          SecondsUntilAutoPause: z
            .intersection(
              IntegerOptionalSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The time, in seconds, before an Aurora DB cluster in <code>serverless</code> mode is paused.</p> <p>Specify a value between 300 and 86,400 seconds.</p>',
                }),
            )
            .exactOptional(),
          TimeoutAction: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The action to take when the timeout is reached, either <code>ForceApplyCapacityChange</code> or <code>RollbackCapacityChange</code>.</p> <p> <code>ForceApplyCapacityChange</code> sets the capacity to the specified value as soon as possible.</p> <p> <code>RollbackCapacityChange</code>, the default, ignores the capacity change if a scaling point isn\'t found in the timeout period.</p> <important> <p>If you specify <code>ForceApplyCapacityChange</code>, connections that prevent Aurora Serverless v1 from finding a scaling point might be dropped.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.how-it-works.html#aurora-serverless.how-it-works.auto-scaling"> Autoscaling for Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
                }),
            )
            .exactOptional(),
          SecondsBeforeTimeout: z
            .intersection(
              IntegerOptionalSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The amount of time, in seconds, that Aurora Serverless v1 tries to find a scaling point to perform seamless scaling before enforcing the timeout action. The default is 300.</p> <p>Specify a value between 60 and 600 seconds.</p>',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '<p>Contains the scaling configuration of an Aurora Serverless v1 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.html">Using Amazon Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
        })
        .exactOptional(),
      EngineMode: z.string().exactOptional(),
      DBClusterInstanceClass: z.string().exactOptional(),
      StorageType: z.string().exactOptional(),
      PubliclyAccessible: z.stringbool().exactOptional(),
      Iops: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ServerlessV2ScalingConfiguration: z
        .object({
          MinCapacity: z
            .intersection(
              DoubleOptionalSchema,
              z
                .any()
                .meta({
                  description:
                    'The minimum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 8, 8.5, 9, and so on. The smallest value that you can use is 0.5.',
                }),
            )
            .exactOptional(),
          MaxCapacity: z
            .intersection(
              DoubleOptionalSchema,
              z
                .any()
                .meta({
                  description:
                    'The maximum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 40, 40.5, 41, and so on. The largest value that you can use is 128.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '<p>Contains the scaling configuration of an Aurora Serverless v2 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.html">Using Amazon Aurora Serverless v2</a> in the <i>Amazon Aurora User Guide</i>.</p>',
        })
        .exactOptional(),
      NetworkType: z.string().exactOptional(),
      SourceDbClusterResourceId: z.string().exactOptional(),
      Action: z.literal('RestoreDBClusterToPointInTime'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRestoreDBClusterToPointInTime = os
  .route({
    method: 'POST',
    path: '/#Action=RestoreDBClusterToPointInTime',
    description:
      '<p>Restores a DB cluster to an arbitrary point in time. Users can restore to any point in time before <code>LatestRestorableTime</code> for up to <code>BackupRetentionPeriod</code> days. The target DB cluster is created from the source DB cluster with the same configuration as the original DB cluster, except that the new DB cluster is created with the default DB security group.</p> <note> <p>For Aurora, this action only restores the DB cluster, not the DB instances for that DB cluster. You must invoke the <code>CreateDBInstance</code> action to create DB instances for the restored DB cluster, specifying the identifier of the restored DB cluster in <code>DBClusterIdentifier</code>. You can create DB instances only after the <code>RestoreDBClusterToPointInTime</code> action has completed and the DB cluster is available.</p> </note> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide.</i> </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('RestoreDBClusterToPointInTime'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
