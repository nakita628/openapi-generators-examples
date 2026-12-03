import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCatalogue = os
  .route({
    method: 'GET',
    path: '/catalogue',
    tags: ['Catalogue'],
    summary: 'Catalogue Collection',
    description: 'Return a collection of Catalogues.',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogueCatalogueId = os
  .route({
    method: 'GET',
    path: '/catalogue/{catalogueId}',
    tags: ['Catalogue'],
    summary: 'Catalogue Detail',
    description: 'Return the content of the selected catalogue.',
  })
  .input(type({ catalogueId: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogueCatalogueIdAsset = os
  .route({
    method: 'GET',
    path: '/catalogue/{catalogueId}/asset',
    tags: ['Catalogue'],
    summary: 'Catalogue Asset Collection',
    description: 'Return the content of the selected catalogue.',
  })
  .input(
    type({
      catalogueId: type('string'),
      'title?': type('string'),
      'start?': type('string').and(/date-time/),
      'end?': type('string').and(/date-time/),
      'updatedAfter?': type('string').and(/date-time/),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogueCatalogueIdAssetAssetId = os
  .route({
    method: 'GET',
    path: '/catalogue/{catalogueId}/asset/{assetId}',
    tags: ['Catalogue'],
    summary: 'Catalogue Asset Detail',
    description: 'Return the content of the selected catalogue asset.',
  })
  .input(type({ catalogueId: type('string'), assetId: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
