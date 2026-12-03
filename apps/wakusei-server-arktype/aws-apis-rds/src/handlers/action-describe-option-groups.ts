import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

export const getActionDescribeOptionGroups = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeOptionGroups',
    description: 'Describes the available option groups.',
    successDescription: 'Success',
  })
  .input(
    type({
      'OptionGroupName?': type('string'),
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'Marker?': type('string'),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'EngineName?': type('string'),
      'MajorEngineVersion?': type('string'),
      Action: type("'DescribeOptionGroups'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeOptionGroups = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeOptionGroups',
    description: 'Describes the available option groups.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeOptionGroups'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
