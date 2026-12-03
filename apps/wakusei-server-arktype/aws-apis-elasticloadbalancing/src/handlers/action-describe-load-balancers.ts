import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccessPointNameSchema } from '../components'

export const getActionDescribeLoadBalancers = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLoadBalancers',
    description:
      'Describes the specified the load balancers. If no load balancers are specified, the call describes all of your load balancers.',
    successDescription: 'Success',
  })
  .input(
    type({
      'LoadBalancerNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AccessPointNameSchema).array(),
      ),
      'Marker?': type('string'),
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 400'),
      Action: type("'DescribeLoadBalancers'"),
      Version: type("'2012-06-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeLoadBalancers = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeLoadBalancers',
    description:
      'Describes the specified the load balancers. If no load balancers are specified, the call describes all of your load balancers.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Marker?': type('string'),
      Action: type("'DescribeLoadBalancers'"),
      Version: type("'2012-06-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
