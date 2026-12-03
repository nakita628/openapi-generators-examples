import { os } from '@orpc/server'
import { type } from 'arktype'
import { ServiceUpdateStatusSchema } from '../components'

export const getActionDescribeServiceUpdates = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeServiceUpdates',
    description: 'Returns details of the service updates',
    successDescription: 'Success',
  })
  .input(
    type({
      'ServiceUpdateName?': type('string'),
      'ServiceUpdateStatus?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ServiceUpdateStatusSchema).array()).and(type('unknown[] <= 3')),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': type('string'),
      Action: type("'DescribeServiceUpdates'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeServiceUpdates = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeServiceUpdates',
    description: 'Returns details of the service updates',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeServiceUpdates'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
