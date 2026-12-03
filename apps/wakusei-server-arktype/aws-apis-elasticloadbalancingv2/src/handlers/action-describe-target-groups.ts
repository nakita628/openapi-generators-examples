import { os } from '@orpc/server'
import { type } from 'arktype'
import { TargetGroupArnSchema, TargetGroupNameSchema } from '../components'

export const getActionDescribeTargetGroups = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeTargetGroups',
    description:
      'Describes the specified target groups or all of your target groups. By default, all target groups are described. Alternatively, you can specify one of the following to filter the results: the ARN of the load balancer, the names of one or more target groups, or the ARNs of one or more target groups.',
    successDescription: 'Success',
  })
  .input(
    type({
      'LoadBalancerArn?': type('string'),
      'TargetGroupArns?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TargetGroupArnSchema).array(),
      ),
      'Names?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TargetGroupNameSchema).array(),
      ),
      'Marker?': type('string'),
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 400'),
      Action: type("'DescribeTargetGroups'"),
      Version: type("'2015-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeTargetGroups = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeTargetGroups',
    description:
      'Describes the specified target groups or all of your target groups. By default, all target groups are described. Alternatively, you can specify one of the following to filter the results: the ARN of the load balancer, the names of one or more target groups, or the ARNs of one or more target groups.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Marker?': type('string'),
      Action: type("'DescribeTargetGroups'"),
      Version: type("'2015-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
