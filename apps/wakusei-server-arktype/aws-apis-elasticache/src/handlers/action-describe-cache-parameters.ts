import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeCacheParameters = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeCacheParameters',
    description: 'Returns the detailed parameter list for a particular cache parameter group.',
    successDescription: 'Success',
  })
  .input(
    type({
      CacheParameterGroupName: type('string'),
      'Source?': type('string'),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': type('string'),
      Action: type("'DescribeCacheParameters'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeCacheParameters = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeCacheParameters',
    description: 'Returns the detailed parameter list for a particular cache parameter group.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeCacheParameters'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
