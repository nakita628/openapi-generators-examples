import { os } from '@orpc/server'
import { type } from 'arktype'
import { RuleArnSchema } from '../components'

export const getActionDescribeRules = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeRules',
    description:
      'Describes the specified rules or the rules for the specified listener. You must specify either a listener or one or more rules.',
    successDescription: 'Success',
  })
  .input(
    type({
      'ListenerArn?': type('string'),
      'RuleArns?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RuleArnSchema).array(),
      ),
      'Marker?': type('string'),
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 400'),
      Action: type("'DescribeRules'"),
      Version: type("'2015-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeRules = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeRules',
    description:
      'Describes the specified rules or the rules for the specified listener. You must specify either a listener or one or more rules.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeRules'"), Version: type("'2015-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
