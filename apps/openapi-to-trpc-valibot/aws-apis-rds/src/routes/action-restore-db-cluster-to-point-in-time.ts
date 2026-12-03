import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BooleanOptionalSchema,
  DoubleOptionalSchema,
  IntegerOptionalSchema,
  StringSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionRestoreDBClusterToPointInTimeRouter = t.router({
  getActionRestoreDBClusterToPointInTime: t.procedure
    .input(
      v.object({
        DBClusterIdentifier: v.string(),
        RestoreType: v.optional(v.string()),
        SourceDBClusterIdentifier: v.optional(v.string()),
        RestoreToTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        UseLatestRestorableTime: v.optional(v.boolean()),
        Port: v.optional(v.pipe(v.number(), v.integer())),
        DBSubnetGroupName: v.optional(v.string()),
        OptionGroupName: v.optional(v.string()),
        VpcSecurityGroupIds: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Tags: v.optional(
          v.pipe(
            v.array(v.intersect([TagSchema, v.any()])),
            v.description(
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            ),
          ),
        ),
        KmsKeyId: v.optional(v.string()),
        EnableIAMDatabaseAuthentication: v.optional(v.boolean()),
        BacktrackWindow: v.optional(v.pipe(v.number(), v.integer())),
        EnableCloudwatchLogsExports: v.optional(v.array(StringSchema)),
        DBClusterParameterGroupName: v.optional(v.string()),
        DeletionProtection: v.optional(v.boolean()),
        CopyTagsToSnapshot: v.optional(v.boolean()),
        Domain: v.optional(v.string()),
        DomainIAMRoleName: v.optional(v.string()),
        ScalingConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MinCapacity: v.intersect([
                  IntegerOptionalSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The minimum capacity for an Aurora DB cluster in <code>serverless</code> DB engine mode.</p> <p>For Aurora MySQL, valid capacity values are <code>1</code>, <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>128</code>, and <code>256</code>.</p> <p>For Aurora PostgreSQL, valid capacity values are <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>192</code>, and <code>384</code>.</p> <p>The minimum capacity must be less than or equal to the maximum capacity.</p>',
                    ),
                  ),
                ]),
                MaxCapacity: v.intersect([
                  IntegerOptionalSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The maximum capacity for an Aurora DB cluster in <code>serverless</code> DB engine mode.</p> <p>For Aurora MySQL, valid capacity values are <code>1</code>, <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>128</code>, and <code>256</code>.</p> <p>For Aurora PostgreSQL, valid capacity values are <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>192</code>, and <code>384</code>.</p> <p>The maximum capacity must be greater than or equal to the minimum capacity.</p>',
                    ),
                  ),
                ]),
                AutoPause: v.intersect([
                  BooleanOptionalSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>A value that indicates whether to allow or disallow automatic pause for an Aurora DB cluster in <code>serverless</code> DB engine mode. A DB cluster can be paused only when it's idle (it has no connections).</p> <note> <p>If a DB cluster is paused for more than seven days, the DB cluster might be backed up with a snapshot. In this case, the DB cluster is restored when there is a request to connect to it.</p> </note>",
                    ),
                  ),
                ]),
                SecondsUntilAutoPause: v.intersect([
                  IntegerOptionalSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The time, in seconds, before an Aurora DB cluster in <code>serverless</code> mode is paused.</p> <p>Specify a value between 300 and 86,400 seconds.</p>',
                    ),
                  ),
                ]),
                TimeoutAction: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The action to take when the timeout is reached, either <code>ForceApplyCapacityChange</code> or <code>RollbackCapacityChange</code>.</p> <p> <code>ForceApplyCapacityChange</code> sets the capacity to the specified value as soon as possible.</p> <p> <code>RollbackCapacityChange</code>, the default, ignores the capacity change if a scaling point isn\'t found in the timeout period.</p> <important> <p>If you specify <code>ForceApplyCapacityChange</code>, connections that prevent Aurora Serverless v1 from finding a scaling point might be dropped.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.how-it-works.html#aurora-serverless.how-it-works.auto-scaling"> Autoscaling for Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
                    ),
                  ),
                ]),
                SecondsBeforeTimeout: v.intersect([
                  IntegerOptionalSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The amount of time, in seconds, that Aurora Serverless v1 tries to find a scaling point to perform seamless scaling before enforcing the timeout action. The default is 300.</p> <p>Specify a value between 60 and 600 seconds.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Contains the scaling configuration of an Aurora Serverless v1 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.html">Using Amazon Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
            ),
          ),
        ),
        EngineMode: v.optional(v.string()),
        DBClusterInstanceClass: v.optional(v.string()),
        StorageType: v.optional(v.string()),
        PubliclyAccessible: v.optional(v.boolean()),
        Iops: v.optional(v.pipe(v.number(), v.integer())),
        ServerlessV2ScalingConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MinCapacity: v.intersect([
                  DoubleOptionalSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The minimum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 8, 8.5, 9, and so on. The smallest value that you can use is 0.5.',
                    ),
                  ),
                ]),
                MaxCapacity: v.intersect([
                  DoubleOptionalSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 40, 40.5, 41, and so on. The largest value that you can use is 128.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Contains the scaling configuration of an Aurora Serverless v2 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.html">Using Amazon Aurora Serverless v2</a> in the <i>Amazon Aurora User Guide</i>.</p>',
            ),
          ),
        ),
        NetworkType: v.optional(v.string()),
        SourceDbClusterResourceId: v.optional(v.string()),
        Action: v.literal('RestoreDBClusterToPointInTime'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreDBClusterToPointInTime: t.procedure
    .input(
      v.object({
        Action: v.literal('RestoreDBClusterToPointInTime'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
