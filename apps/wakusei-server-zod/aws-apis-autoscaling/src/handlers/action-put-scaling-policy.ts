import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CustomizedMetricSpecificationSchema,
  DisableScaleInSchema,
  MetricScaleSchema,
  PredefinedMetricSpecificationSchema,
  PredictiveScalingMaxCapacityBreachBehaviorSchema,
  PredictiveScalingMaxCapacityBufferSchema,
  PredictiveScalingMetricSpecificationsSchema,
  PredictiveScalingModeSchema,
  PredictiveScalingSchedulingBufferTimeSchema,
  StepAdjustmentSchema,
} from '../components'

export const getActionPutScalingPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=PutScalingPolicy',
    description:
      '<p>Creates or updates a scaling policy for an Auto Scaling group. Scaling policies are used to scale an Auto Scaling group based on configurable metrics. If no policies are defined, the dynamic scaling and predictive scaling features are not used. </p> <p>For more information about using dynamic scaling, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html">Target tracking scaling policies</a> and <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html">Step and simple scaling policies</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>For more information about using predictive scaling, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-predictive-scaling.html">Predictive scaling for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>You can view the scaling policies for an Auto Scaling group using the <a>DescribePolicies</a> API call. If you are no longer using a scaling policy, you can delete it by calling the <a>DeletePolicy</a> API.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AutoScalingGroupName: z.string().min(1).max(255),
      PolicyName: z.string().min(1).max(255),
      PolicyType: z.string().min(1).max(64).exactOptional(),
      AdjustmentType: z.string().min(1).max(255).exactOptional(),
      MinAdjustmentStep: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ deprecated: true })
        .exactOptional(),
      MinAdjustmentMagnitude: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ScalingAdjustment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Cooldown: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      MetricAggregationType: z.string().min(1).max(32).exactOptional(),
      StepAdjustments: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StepAdjustmentSchema),
        )
        .exactOptional(),
      EstimatedInstanceWarmup: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      TargetTrackingConfiguration: z
        .object({
          PredefinedMetricSpecification: z
            .intersection(
              PredefinedMetricSpecificationSchema,
              z
                .any()
                .meta({
                  description:
                    'A predefined metric. You must specify either a predefined metric or a customized metric.',
                }),
            )
            .exactOptional(),
          CustomizedMetricSpecification: z
            .intersection(
              CustomizedMetricSpecificationSchema,
              z
                .any()
                .meta({
                  description:
                    'A customized metric. You must specify either a predefined metric or a customized metric.',
                }),
            )
            .exactOptional(),
          TargetValue: z.intersection(
            MetricScaleSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The target value for the metric.</p> <note> <p>Some metrics are based on a count instead of a percentage, such as the request count for an Application Load Balancer or the number of messages in an SQS queue. If the scaling policy specifies one of these metrics, specify the target utilization as the optimal average request or message count per instance during any one-minute interval. </p> </note>',
              }),
          ),
          DisableScaleIn: z
            .intersection(
              DisableScaleInSchema,
              z
                .any()
                .meta({
                  description:
                    "Indicates whether scaling in by the target tracking scaling policy is disabled. If scaling in is disabled, the target tracking scaling policy doesn't remove instances from the Auto Scaling group. Otherwise, the target tracking scaling policy can remove instances from the Auto Scaling group. The default is <code>false</code>.",
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Represents a target tracking scaling policy configuration to use with Amazon EC2 Auto Scaling.',
        })
        .exactOptional(),
      Enabled: z.stringbool().exactOptional(),
      PredictiveScalingConfiguration: z
        .object({
          MetricSpecifications: z.intersection(
            PredictiveScalingMetricSpecificationsSchema,
            z
              .any()
              .meta({
                description:
                  '<p>This structure includes the metrics and target utilization to use for predictive scaling. </p> <p>This is an array, but we currently only support a single metric specification. That is, you can specify a target value and a single metric pair, or a target value and one scaling metric and one load metric.</p>',
              }),
          ),
          Mode: z
            .intersection(
              PredictiveScalingModeSchema,
              z
                .any()
                .meta({
                  description:
                    'The predictive scaling mode. Defaults to <code>ForecastOnly</code> if not specified.',
                }),
            )
            .exactOptional(),
          SchedulingBufferTime: z
            .intersection(
              PredictiveScalingSchedulingBufferTimeSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The amount of time, in seconds, by which the instance launch time can be advanced. For example, the forecast says to add capacity at 10:00 AM, and you choose to pre-launch instances by 5 minutes. In that case, the instances will be launched at 9:55 AM. The intention is to give resources time to be provisioned. It can take a few minutes to launch an EC2 instance. The actual amount of time required depends on several factors, such as the size of the instance and whether there are startup scripts to complete. </p> <p>The value must be less than the forecast interval duration of 3600 seconds (60 minutes). Defaults to 300 seconds if not specified. </p>',
                }),
            )
            .exactOptional(),
          MaxCapacityBreachBehavior: z
            .intersection(
              PredictiveScalingMaxCapacityBreachBehaviorSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>Defines the behavior that should be applied if the forecast capacity approaches or exceeds the maximum capacity of the Auto Scaling group. Defaults to <code>HonorMaxCapacity</code> if not specified.</p> <p>The following are possible values:</p> <ul> <li> <p> <code>HonorMaxCapacity</code> - Amazon EC2 Auto Scaling cannot scale out capacity higher than the maximum capacity. The maximum capacity is enforced as a hard limit. </p> </li> <li> <p> <code>IncreaseMaxCapacity</code> - Amazon EC2 Auto Scaling can scale out capacity higher than the maximum capacity when the forecast capacity is close to or exceeds the maximum capacity. The upper limit is determined by the forecasted capacity and the value for <code>MaxCapacityBuffer</code>.</p> </li> </ul>',
                }),
            )
            .exactOptional(),
          MaxCapacityBuffer: z
            .intersection(
              PredictiveScalingMaxCapacityBufferSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The size of the capacity buffer to use when the forecast capacity is close to or exceeds the maximum capacity. The value is specified as a percentage relative to the forecast capacity. For example, if the buffer is 10, this means a 10 percent buffer, such that if the forecast capacity is 50, and the maximum capacity is 40, then the effective maximum capacity is 55.</p> <p>If set to 0, Amazon EC2 Auto Scaling may scale capacity higher than the maximum capacity to equal but not exceed forecast capacity. </p> <p>Required if the <code>MaxCapacityBreachBehavior</code> property is set to <code>IncreaseMaxCapacity</code>, and cannot be used otherwise.</p>',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Represents a predictive scaling policy configuration to use with Amazon EC2 Auto Scaling.',
        })
        .exactOptional(),
      Action: z.literal('PutScalingPolicy'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionPutScalingPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=PutScalingPolicy',
    description:
      '<p>Creates or updates a scaling policy for an Auto Scaling group. Scaling policies are used to scale an Auto Scaling group based on configurable metrics. If no policies are defined, the dynamic scaling and predictive scaling features are not used. </p> <p>For more information about using dynamic scaling, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html">Target tracking scaling policies</a> and <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html">Step and simple scaling policies</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>For more information about using predictive scaling, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-predictive-scaling.html">Predictive scaling for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>You can view the scaling policies for an Auto Scaling group using the <a>DescribePolicies</a> API call. If you are no longer using a scaling policy, you can delete it by calling the <a>DeletePolicy</a> API.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('PutScalingPolicy'), Version: z.literal('2011-01-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
