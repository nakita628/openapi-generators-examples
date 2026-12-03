import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BooleanOptionalSchema,
  DoubleOptionalSchema,
  IntegerOptionalSchema,
  LogTypeListSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifyDBClusterRouter = t.router({
  getActionModifyDBCluster: t.procedure
    .input(
      v.object({
        DBClusterIdentifier: v.string(),
        NewDBClusterIdentifier: v.optional(v.string()),
        ApplyImmediately: v.optional(v.boolean()),
        BackupRetentionPeriod: v.optional(v.pipe(v.number(), v.integer())),
        DBClusterParameterGroupName: v.optional(v.string()),
        VpcSecurityGroupIds: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Port: v.optional(v.pipe(v.number(), v.integer())),
        MasterUserPassword: v.optional(v.string()),
        OptionGroupName: v.optional(v.string()),
        PreferredBackupWindow: v.optional(v.string()),
        PreferredMaintenanceWindow: v.optional(v.string()),
        EnableIAMDatabaseAuthentication: v.optional(v.boolean()),
        BacktrackWindow: v.optional(v.pipe(v.number(), v.integer())),
        CloudwatchLogsExportConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                EnableLogTypes: v.intersect([
                  LogTypeListSchema,
                  v.pipe(v.any(), v.description('The list of log types to enable.')),
                ]),
                DisableLogTypes: v.intersect([
                  LogTypeListSchema,
                  v.pipe(v.any(), v.description('The list of log types to disable.')),
                ]),
              }),
            ),
            v.description(
              '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the DB engine being used.</p> <p>For more information about exporting CloudWatch Logs for Amazon RDS DB instances, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs </a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about exporting CloudWatch Logs for Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon Aurora User Guide</i>.</p>',
            ),
          ),
        ),
        EngineVersion: v.optional(v.string()),
        AllowMajorVersionUpgrade: v.optional(v.boolean()),
        DBInstanceParameterGroupName: v.optional(v.string()),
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
        DeletionProtection: v.optional(v.boolean()),
        EnableHttpEndpoint: v.optional(v.boolean()),
        CopyTagsToSnapshot: v.optional(v.boolean()),
        EnableGlobalWriteForwarding: v.optional(v.boolean()),
        DBClusterInstanceClass: v.optional(v.string()),
        AllocatedStorage: v.optional(v.pipe(v.number(), v.integer())),
        StorageType: v.optional(v.string()),
        Iops: v.optional(v.pipe(v.number(), v.integer())),
        AutoMinorVersionUpgrade: v.optional(v.boolean()),
        MonitoringInterval: v.optional(v.pipe(v.number(), v.integer())),
        MonitoringRoleArn: v.optional(v.string()),
        EnablePerformanceInsights: v.optional(v.boolean()),
        PerformanceInsightsKMSKeyId: v.optional(v.string()),
        PerformanceInsightsRetentionPeriod: v.optional(v.pipe(v.number(), v.integer())),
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
        ManageMasterUserPassword: v.optional(v.boolean()),
        RotateMasterUserPassword: v.optional(v.boolean()),
        MasterUserSecretKmsKeyId: v.optional(v.string()),
        EngineMode: v.optional(v.string()),
        AllowEngineModeChange: v.optional(v.boolean()),
        EnableLocalWriteForwarding: v.optional(v.boolean()),
        Action: v.literal('ModifyDBCluster'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBCluster: t.procedure
    .input(v.object({ Action: v.literal('ModifyDBCluster'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
