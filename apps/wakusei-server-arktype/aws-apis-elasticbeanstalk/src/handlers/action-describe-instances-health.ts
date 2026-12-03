import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'EnvironmentId?': type('string'),
      'AttributeNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(InstancesHealthAttributeSchema).array(),
      ),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      Action: type("'DescribeInstancesHealth'"),
      Version: type("'2010-12-01'"),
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
  .input(type({ Action: type("'DescribeInstancesHealth'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
