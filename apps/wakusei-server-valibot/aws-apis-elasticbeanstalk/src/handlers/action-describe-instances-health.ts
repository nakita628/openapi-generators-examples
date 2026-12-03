import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
      EnvironmentId: v.optional(v.string()),
      AttributeNames: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(InstancesHealthAttributeSchema),
        ),
      ),
      NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
      Action: v.literal('DescribeInstancesHealth'),
      Version: v.literal('2010-12-01'),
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
    v.object({ Action: v.literal('DescribeInstancesHealth'), Version: v.literal('2010-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
