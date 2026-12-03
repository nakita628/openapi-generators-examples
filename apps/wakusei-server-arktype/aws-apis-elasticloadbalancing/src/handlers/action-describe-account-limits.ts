import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeAccountLimits = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeAccountLimits',
    description:
      '<p>Describes the current Elastic Load Balancing resource limits for your AWS account.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-limits.html">Limits for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'Marker?': type('string'),
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 400'),
      Action: type("'DescribeAccountLimits'"),
      Version: type("'2012-06-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeAccountLimits = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeAccountLimits',
    description:
      '<p>Describes the current Elastic Load Balancing resource limits for your AWS account.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-limits.html">Limits for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeAccountLimits'"), Version: type("'2012-06-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
