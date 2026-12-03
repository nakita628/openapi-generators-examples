import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeCacheEngineVersions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeCacheEngineVersions',
    description: 'Returns a list of the available cache engines and their versions.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Engine?': type('string'),
      'EngineVersion?': type('string'),
      'CacheParameterGroupFamily?': type('string'),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': type('string'),
      'DefaultOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DescribeCacheEngineVersions'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeCacheEngineVersions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeCacheEngineVersions',
    description: 'Returns a list of the available cache engines and their versions.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeCacheEngineVersions'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
