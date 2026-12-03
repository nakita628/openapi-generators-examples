import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AlarmSpecificationSchema,
  AutoRollbackSchema,
  CheckpointDelaySchema,
  CheckpointPercentagesSchema,
  IntPercentSchema,
  LaunchTemplateSpecificationSchema,
  MixedInstancesPolicySchema,
  RefreshInstanceWarmupSchema,
  ScaleInProtectedInstancesSchema,
  SkipMatchingSchema,
  StandbyInstancesSchema,
} from '../components'

const t = initTRPC.create()

export const ActionStartInstanceRefreshRouter = t.router({
  getActionStartInstanceRefresh: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        Strategy: z.literal('Rolling').exactOptional(),
        DesiredConfiguration: z
          .object({
            LaunchTemplate: z
              .intersection(
                LaunchTemplateSpecificationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
                  }),
              )
              .exactOptional(),
            MixedInstancesPolicy: z
              .intersection(
                MixedInstancesPolicySchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Describes the desired configuration for an instance refresh. </p> <p>If you specify a desired configuration, you must specify either a <code>LaunchTemplate</code> or a <code>MixedInstancesPolicy</code>. </p>',
          })
          .exactOptional(),
        Preferences: z
          .object({
            MinHealthyPercentage: z
              .intersection(
                IntPercentSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>The amount of capacity in the Auto Scaling group that must pass your group's health checks to allow the operation to continue. The value is expressed as a percentage of the desired capacity of the Auto Scaling group (rounded up to the nearest integer). The default is <code>90</code>.</p> <p>Setting the minimum healthy percentage to 100 percent limits the rate of replacement to one instance at a time. In contrast, setting it to 0 percent has the effect of replacing all instances at the same time. </p>",
                  }),
              )
              .exactOptional(),
            InstanceWarmup: z
              .intersection(
                RefreshInstanceWarmupSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A time period, in seconds, during which an instance refresh waits before moving on to replacing the next instance after a new instance enters the <code>InService</code> state.</p> <p>This property is not required for normal usage. Instead, use the <code>DefaultInstanceWarmup</code> property of the Auto Scaling group. The <code>InstanceWarmup</code> and <code>DefaultInstanceWarmup</code> properties work the same way. Only specify this property if you must override the <code>DefaultInstanceWarmup</code> property. </p> <p> If you do not specify this property, the instance warmup by default is the value of the <code>DefaultInstanceWarmup</code> property, if defined (which is recommended in all cases), or the <code>HealthCheckGracePeriod</code> property otherwise.</p>',
                  }),
              )
              .exactOptional(),
            CheckpointPercentages: z
              .intersection(
                CheckpointPercentagesSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>(Optional) Threshold values for each checkpoint in ascending order. Each number must be unique. To replace all instances in the Auto Scaling group, the last number in the array must be <code>100</code>.</p> <p>For usage examples, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-adding-checkpoints-instance-refresh.html">Adding checkpoints to an instance refresh</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            CheckpointDelay: z
              .intersection(
                CheckpointDelaySchema,
                z
                  .any()
                  .meta({
                    description:
                      '(Optional) The amount of time, in seconds, to wait after a checkpoint before continuing. This property is optional, but if you specify a value for it, you must also specify a value for <code>CheckpointPercentages</code>. If you specify a value for <code>CheckpointPercentages</code> and not for <code>CheckpointDelay</code>, the <code>CheckpointDelay</code> defaults to <code>3600</code> (1 hour). ',
                  }),
              )
              .exactOptional(),
            SkipMatching: z
              .intersection(
                SkipMatchingSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>(Optional) Indicates whether skip matching is enabled. If enabled (<code>true</code>), then Amazon EC2 Auto Scaling skips replacing instances that match the desired configuration. If no desired configuration is specified, then it skips replacing instances that have the same launch template and instance types that the Auto Scaling group was using before the start of the instance refresh. The default is <code>false</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-refresh-skip-matching.html">Use an instance refresh with skip matching</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            AutoRollback: z
              .intersection(
                AutoRollbackSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>(Optional) Indicates whether to roll back the Auto Scaling group to its previous configuration if the instance refresh fails or a CloudWatch alarm threshold is met. The default is <code>false</code>.</p> <p>A rollback is not supported in the following situations: </p> <ul> <li> <p>There is no desired configuration specified for the instance refresh.</p> </li> <li> <p>The Auto Scaling group has a launch template that uses an Amazon Web Services Systems Manager parameter instead of an AMI ID for the <code>ImageId</code> property.</p> </li> <li> <p>The Auto Scaling group uses the launch template\'s <code>$Latest</code> or <code>$Default</code> version.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html">Undo changes with a rollback</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            ScaleInProtectedInstances: z
              .intersection(
                ScaleInProtectedInstancesSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Choose the behavior that you want Amazon EC2 Auto Scaling to use if instances protected from scale in are found. </p> <p>The following lists the valid values:</p> <dl> <dt>Refresh</dt> <dd> <p>Amazon EC2 Auto Scaling replaces instances that are protected from scale in.</p> </dd> <dt>Ignore</dt> <dd> <p>Amazon EC2 Auto Scaling ignores instances that are protected from scale in and continues to replace instances that are not protected.</p> </dd> <dt>Wait (default)</dt> <dd> <p>Amazon EC2 Auto Scaling waits one hour for you to remove scale-in protection. Otherwise, the instance refresh will fail.</p> </dd> </dl>',
                  }),
              )
              .exactOptional(),
            StandbyInstances: z
              .intersection(
                StandbyInstancesSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Choose the behavior that you want Amazon EC2 Auto Scaling to use if instances in <code>Standby</code> state are found.</p> <p>The following lists the valid values:</p> <dl> <dt>Terminate</dt> <dd> <p>Amazon EC2 Auto Scaling terminates instances that are in <code>Standby</code>.</p> </dd> <dt>Ignore</dt> <dd> <p>Amazon EC2 Auto Scaling ignores instances that are in <code>Standby</code> and continues to replace instances that are in the <code>InService</code> state.</p> </dd> <dt>Wait (default)</dt> <dd> <p>Amazon EC2 Auto Scaling waits one hour for you to return the instances to service. Otherwise, the instance refresh will fail.</p> </dd> </dl>',
                  }),
              )
              .exactOptional(),
            AlarmSpecification: z
              .intersection(
                AlarmSpecificationSchema,
                z
                  .any()
                  .meta({
                    description:
                      '(Optional) The CloudWatch alarm specification. CloudWatch alarms can be used to identify any issues and fail the operation if an alarm threshold is met.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the preferences for an instance refresh.' })
          .exactOptional(),
        Action: z.literal('StartInstanceRefresh'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartInstanceRefresh: t.procedure
    .input(
      z.object({ Action: z.literal('StartInstanceRefresh'), Version: z.literal('2011-01-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
