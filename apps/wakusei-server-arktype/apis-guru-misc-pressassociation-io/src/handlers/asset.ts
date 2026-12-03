import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAsset = os
  .route({
    method: 'GET',
    path: '/asset',
    tags: ['Asset'],
    summary: 'Asset Collection',
    description: 'Return a collection of Assets.',
  })
  .input(
    type({
      'updatedAfter?': type('string').and(/date-time/),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetAssetId = os
  .route({
    method: 'GET',
    path: '/asset/{assetId}',
    tags: ['Asset'],
    summary: 'Asset Detail',
    description: 'Return the content of the selected asset.',
  })
  .input(
    type({
      assetId: type('string'),
      'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetAssetIdContributor = os
  .route({
    method: 'GET',
    path: '/asset/{assetId}/contributor',
    tags: ['Asset'],
    summary: 'Asset Contributors',
    description: 'Return the contributors of the selected asset.',
  })
  .input(
    type({
      assetId: type('string'),
      'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
