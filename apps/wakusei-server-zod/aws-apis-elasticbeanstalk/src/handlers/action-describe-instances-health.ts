import { os } from '@orpc/server'
import * as z from 'zod'
import { InstancesHealthAttributeSchema } from '../components'

export const getActionDescribeInstancesHealth = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeInstancesHealth',
    description:
      'Retrieves detailed information about the health of instances in your AWS Elastic Beanstalk. This operation requires <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced.html">enhanced health reporting</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      EnvironmentName: z.string().min(4).max(40).exactOptional(),
      EnvironmentId: z.string().exactOptional(),
      AttributeNames: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(InstancesHealthAttributeSchema),
        )
        .exactOptional(),
      NextToken: z.string().min(1).max(100).exactOptional(),
      Action: z.literal('DescribeInstancesHealth'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeInstancesHealth = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeInstancesHealth',
    description:
      'Retrieves detailed information about the health of instances in your AWS Elastic Beanstalk. This operation requires <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced.html">enhanced health reporting</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DescribeInstancesHealth'), Version: z.literal('2010-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
