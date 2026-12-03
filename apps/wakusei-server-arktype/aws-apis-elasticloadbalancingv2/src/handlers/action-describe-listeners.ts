import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListenerArnSchema } from '../components'

export const getActionDescribeListeners = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeListeners',
    description:
      'Describes the specified listeners or the listeners for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. You must specify either a load balancer or one or more listeners.',
    successDescription: 'Success',
  })
  .input(
    type({
      'LoadBalancerArn?': type('string'),
      'ListenerArns?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ListenerArnSchema).array(),
      ),
      'Marker?': type('string'),
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 400'),
      Action: type("'DescribeListeners'"),
      Version: type("'2015-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeListeners = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeListeners',
    description:
      'Describes the specified listeners or the listeners for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. You must specify either a load balancer or one or more listeners.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Marker?': type('string'),
      Action: type("'DescribeListeners'"),
      Version: type("'2015-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
