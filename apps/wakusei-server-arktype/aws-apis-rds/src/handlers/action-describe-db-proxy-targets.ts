import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

export const getActionDescribeDBProxyTargets = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeDBProxyTargets',
    description:
      'Returns information about <code>DBProxyTarget</code> objects. This API supports pagination.',
    successDescription: 'Success',
  })
  .input(
    type({
      DBProxyName: type('string'),
      'TargetGroupName?': type('string'),
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'Marker?': type('string'),
      'MaxRecords?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 20 & number.integer <= 100'),
      Action: type("'DescribeDBProxyTargets'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeDBProxyTargets = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeDBProxyTargets',
    description:
      'Returns information about <code>DBProxyTarget</code> objects. This API supports pagination.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeDBProxyTargets'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
