import { os } from '@orpc/server'
import * as v from 'valibot'
import { XmlStringMaxLen255Schema } from '../components'

export const getActionEnableMetricsCollection = os
  .route({
    method: 'GET',
    path: '/#Action=EnableMetricsCollection',
    description:
      '<p>Enables group metrics collection for the specified Auto Scaling group.</p> <p>You can use these metrics to track changes in an Auto Scaling group and to set alarms on threshold values. You can view group metrics using the Amazon EC2 Auto Scaling console or the CloudWatch console. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-cloudwatch-monitoring.html">Monitor CloudWatch metrics for your Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      Metrics: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(XmlStringMaxLen255Schema),
        ),
      ),
      Granularity: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      Action: v.literal('EnableMetricsCollection'),
      Version: v.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionEnableMetricsCollection = os
  .route({
    method: 'POST',
    path: '/#Action=EnableMetricsCollection',
    description:
      '<p>Enables group metrics collection for the specified Auto Scaling group.</p> <p>You can use these metrics to track changes in an Auto Scaling group and to set alarms on threshold values. You can view group metrics using the Amazon EC2 Auto Scaling console or the CloudWatch console. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-cloudwatch-monitoring.html">Monitor CloudWatch metrics for your Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('EnableMetricsCollection'), Version: v.literal('2011-01-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
