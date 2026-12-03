import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCatalogue = os
  .route({
    method: 'GET',
    path: '/catalogue',
    tags: ['Catalogue'],
    summary: 'Catalogue Collection',
    description: 'Return a collection of Catalogues.',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogueCatalogueId = os
  .route({
    method: 'GET',
    path: '/catalogue/{catalogueId}',
    tags: ['Catalogue'],
    summary: 'Catalogue Detail',
    description: 'Return the content of the selected catalogue.',
  })
  .input(v.object({ catalogueId: v.string() }))
  .output(v.object({}))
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
    v.object({
      catalogueId: v.string(),
      title: v.optional(v.string()),
      start: v.optional(
        v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-05T00:00:00'),
      ),
      end: v.optional(v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-06T00:00:00')),
      updatedAfter: v.optional(
        v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-06T00:00:00'),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '500',
          ),
          v.metadata({ default: 500 }),
        ),
      ),
      aliases: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogueCatalogueIdAssetAssetId = os
  .route({
    method: 'GET',
    path: '/catalogue/{catalogueId}/asset/{assetId}',
    tags: ['Catalogue'],
    summary: 'Catalogue Asset Detail',
    description: 'Return the content of the selected catalogue asset.',
  })
  .input(v.object({ catalogueId: v.string(), assetId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
