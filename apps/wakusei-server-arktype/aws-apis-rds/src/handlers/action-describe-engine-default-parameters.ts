import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

export const getActionDescribeEngineDefaultParameters = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeEngineDefaultParameters',
    description:
      'Returns the default engine and system parameter information for the specified database engine.',
    successDescription: 'Success',
  })
  .input(
    type({
      DBParameterGroupFamily: type('string'),
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': type('string'),
      Action: type("'DescribeEngineDefaultParameters'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeEngineDefaultParameters = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeEngineDefaultParameters',
    description:
      'Returns the default engine and system parameter information for the specified database engine.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeEngineDefaultParameters'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
