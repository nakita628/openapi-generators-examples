import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeTerminationPolicyTypes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeTerminationPolicyTypes',
    description:
      '<p>Describes the termination policies supported by Amazon EC2 Auto Scaling.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html">Work with Amazon EC2 Auto Scaling termination policies</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DescribeTerminationPolicyTypes'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeTerminationPolicyTypes = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeTerminationPolicyTypes',
    description:
      '<p>Describes the termination policies supported by Amazon EC2 Auto Scaling.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html">Work with Amazon EC2 Auto Scaling termination policies</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DescribeTerminationPolicyTypes'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
