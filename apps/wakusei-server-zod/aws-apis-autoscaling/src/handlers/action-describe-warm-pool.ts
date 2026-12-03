import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeWarmPool = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeWarmPool',
    description:
      '<p>Gets information about a warm pool and its instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html">Warm pools for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AutoScalingGroupName: z.string().min(1).max(255),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeWarmPool'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeWarmPool = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeWarmPool',
    description:
      '<p>Gets information about a warm pool and its instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html">Warm pools for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeWarmPool'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
