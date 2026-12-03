import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, InstanceTypeSchema } from '../components'

export const getActionDescribeInstanceTypes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeInstanceTypes',
    description:
      'Describes the details of the instance types that are offered in a location. The results can be filtered by the attributes of the instance types.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'InstanceType?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(InstanceTypeSchema).array()).and(type('0 <= unknown[] <= 100')),
      ),
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 5 & number.integer <= 100'),
      'NextToken?': type('string'),
      Action: type("'DescribeInstanceTypes'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeInstanceTypes = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeInstanceTypes',
    description:
      'Describes the details of the instance types that are offered in a location. The results can be filtered by the attributes of the instance types.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeInstanceTypes'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
