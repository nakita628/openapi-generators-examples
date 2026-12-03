import { os } from '@orpc/server'
import * as z from 'zod'
import { ReuseOnScaleInSchema } from '../components'

export const getActionPutWarmPool = os
  .route({
    method: 'GET',
    path: '/#Action=PutWarmPool',
    description:
      '<p>Creates or updates a warm pool for the specified Auto Scaling group. A warm pool is a pool of pre-initialized EC2 instances that sits alongside the Auto Scaling group. Whenever your application needs to scale out, the Auto Scaling group can draw on the warm pool to meet its new desired capacity. For more information and example configurations, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html">Warm pools for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>This operation must be called from the Region in which the Auto Scaling group was created. This operation cannot be called on an Auto Scaling group that has a mixed instances policy or a launch template or launch configuration that requests Spot Instances.</p> <p>You can view the instances in the warm pool using the <a>DescribeWarmPool</a> API call. If you are no longer using a warm pool, you can delete it by calling the <a>DeleteWarmPool</a> API.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AutoScalingGroupName: z.string().min(1).max(255),
      MaxGroupPreparedCapacity: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1),
        )
        .exactOptional(),
      MinSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      PoolState: z.enum(['Stopped', 'Running', 'Hibernated']).exactOptional(),
      InstanceReusePolicy: z
        .object({
          ReuseOnScaleIn: z
            .intersection(
              ReuseOnScaleInSchema,
              z
                .any()
                .meta({
                  description:
                    'Specifies whether instances in the Auto Scaling group can be returned to the warm pool on scale in. ',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '<p>Describes an instance reuse policy for a warm pool. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html">Warm pools for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
        })
        .exactOptional(),
      Action: z.literal('PutWarmPool'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionPutWarmPool = os
  .route({
    method: 'POST',
    path: '/#Action=PutWarmPool',
    description:
      '<p>Creates or updates a warm pool for the specified Auto Scaling group. A warm pool is a pool of pre-initialized EC2 instances that sits alongside the Auto Scaling group. Whenever your application needs to scale out, the Auto Scaling group can draw on the warm pool to meet its new desired capacity. For more information and example configurations, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html">Warm pools for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>This operation must be called from the Region in which the Auto Scaling group was created. This operation cannot be called on an Auto Scaling group that has a mixed instances policy or a launch template or launch configuration that requests Spot Instances.</p> <p>You can view the instances in the warm pool using the <a>DescribeWarmPool</a> API call. If you are no longer using a warm pool, you can delete it by calling the <a>DeleteWarmPool</a> API.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('PutWarmPool'), Version: z.literal('2011-01-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
