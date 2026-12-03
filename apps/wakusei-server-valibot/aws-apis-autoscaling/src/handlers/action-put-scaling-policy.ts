import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      PolicyName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      PolicyType: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
      AdjustmentType: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      MinAdjustmentStep: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      MinAdjustmentMagnitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      ScalingAdjustment: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Cooldown: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      MetricAggregationType: v.optional(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
      ),
      StepAdjustments: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StepAdjustmentSchema),
        ),
      ),
      EstimatedInstanceWarmup: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      TargetTrackingConfiguration: v.optional(
        v.pipe(
          v.object({
            PredefinedMetricSpecification: v.optional(
              v.intersect([
                PredefinedMetricSpecificationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A predefined metric. You must specify either a predefined metric or a customized metric.',
                  ),
                ),
              ]),
            ),
            CustomizedMetricSpecification: v.optional(
              v.intersect([
                CustomizedMetricSpecificationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A customized metric. You must specify either a predefined metric or a customized metric.',
                  ),
                ),
              ]),
            ),
            TargetValue: v.intersect([
              MetricScaleSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The target value for the metric.</p> <note> <p>Some metrics are based on a count instead of a percentage, such as the request count for an Application Load Balancer or the number of messages in an SQS queue. If the scaling policy specifies one of these metrics, specify the target utilization as the optimal average request or message count per instance during any one-minute interval. </p> </note>',
                ),
              ),
            ]),
            DisableScaleIn: v.optional(
              v.intersect([
                DisableScaleInSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "Indicates whether scaling in by the target tracking scaling policy is disabled. If scaling in is disabled, the target tracking scaling policy doesn't remove instances from the Auto Scaling group. Otherwise, the target tracking scaling policy can remove instances from the Auto Scaling group. The default is <code>false</code>.",
                  ),
                ),
              ]),
            ),
          }),
          v.description(
            'Represents a target tracking scaling policy configuration to use with Amazon EC2 Auto Scaling.',
          ),
        ),
      ),
      Enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      PredictiveScalingConfiguration: v.optional(
        v.pipe(
          v.object({
            MetricSpecifications: v.intersect([
              PredictiveScalingMetricSpecificationsSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>This structure includes the metrics and target utilization to use for predictive scaling. </p> <p>This is an array, but we currently only support a single metric specification. That is, you can specify a target value and a single metric pair, or a target value and one scaling metric and one load metric.</p>',
                ),
              ),
            ]),
            Mode: v.optional(
              v.intersect([
                PredictiveScalingModeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The predictive scaling mode. Defaults to <code>ForecastOnly</code> if not specified.',
                  ),
                ),
              ]),
            ),
            SchedulingBufferTime: v.optional(
              v.intersect([
                PredictiveScalingSchedulingBufferTimeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The amount of time, in seconds, by which the instance launch time can be advanced. For example, the forecast says to add capacity at 10:00 AM, and you choose to pre-launch instances by 5 minutes. In that case, the instances will be launched at 9:55 AM. The intention is to give resources time to be provisioned. It can take a few minutes to launch an EC2 instance. The actual amount of time required depends on several factors, such as the size of the instance and whether there are startup scripts to complete. </p> <p>The value must be less than the forecast interval duration of 3600 seconds (60 minutes). Defaults to 300 seconds if not specified. </p>',
                  ),
                ),
              ]),
            ),
            MaxCapacityBreachBehavior: v.optional(
              v.intersect([
                PredictiveScalingMaxCapacityBreachBehaviorSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Defines the behavior that should be applied if the forecast capacity approaches or exceeds the maximum capacity of the Auto Scaling group. Defaults to <code>HonorMaxCapacity</code> if not specified.</p> <p>The following are possible values:</p> <ul> <li> <p> <code>HonorMaxCapacity</code> - Amazon EC2 Auto Scaling cannot scale out capacity higher than the maximum capacity. The maximum capacity is enforced as a hard limit. </p> </li> <li> <p> <code>IncreaseMaxCapacity</code> - Amazon EC2 Auto Scaling can scale out capacity higher than the maximum capacity when the forecast capacity is close to or exceeds the maximum capacity. The upper limit is determined by the forecasted capacity and the value for <code>MaxCapacityBuffer</code>.</p> </li> </ul>',
                  ),
                ),
              ]),
            ),
            MaxCapacityBuffer: v.optional(
              v.intersect([
                PredictiveScalingMaxCapacityBufferSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The size of the capacity buffer to use when the forecast capacity is close to or exceeds the maximum capacity. The value is specified as a percentage relative to the forecast capacity. For example, if the buffer is 10, this means a 10 percent buffer, such that if the forecast capacity is 50, and the maximum capacity is 40, then the effective maximum capacity is 55.</p> <p>If set to 0, Amazon EC2 Auto Scaling may scale capacity higher than the maximum capacity to equal but not exceed forecast capacity. </p> <p>Required if the <code>MaxCapacityBreachBehavior</code> property is set to <code>IncreaseMaxCapacity</code>, and cannot be used otherwise.</p>',
                  ),
                ),
              ]),
            ),
          }),
          v.description(
            'Represents a predictive scaling policy configuration to use with Amazon EC2 Auto Scaling.',
          ),
        ),
      ),
      Action: v.literal('PutScalingPolicy'),
      Version: v.literal('2011-01-01'),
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
  .input(v.object({ Action: v.literal('PutScalingPolicy'), Version: v.literal('2011-01-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
