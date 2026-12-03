import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeEngineDefaultParameters = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeEngineDefaultParameters',
    description:
      'Returns the default engine and system parameter information for the specified cache engine.',
    successDescription: 'Success',
  })
  .input(
    type({
      CacheParameterGroupFamily: type('string'),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': type('string'),
      Action: type("'DescribeEngineDefaultParameters'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeEngineDefaultParameters = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeEngineDefaultParameters',
    description:
      'Returns the default engine and system parameter information for the specified cache engine.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeEngineDefaultParameters'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
