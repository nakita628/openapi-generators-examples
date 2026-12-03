import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

export const getActionDescribeDBClusterParameters = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeDBClusterParameters',
    description: 'Returns the detailed parameter list for a particular DB cluster parameter group.',
    successDescription: 'Success',
  })
  .input(
    type({
      DBClusterParameterGroupName: type('string'),
      'Source?': type('string'),
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': type('string'),
      Action: type("'DescribeDBClusterParameters'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeDBClusterParameters = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeDBClusterParameters',
    description: 'Returns the detailed parameter list for a particular DB cluster parameter group.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeDBClusterParameters'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
