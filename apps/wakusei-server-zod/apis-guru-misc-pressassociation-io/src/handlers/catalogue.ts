import { os } from '@orpc/server'
import * as z from 'zod'

export const getCatalogue = os
  .route({
    method: 'GET',
    path: '/catalogue',
    tags: ['Catalogue'],
    summary: 'Catalogue Collection',
    description: 'Return a collection of Catalogues.',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogueCatalogueId = os
  .route({
    method: 'GET',
    path: '/catalogue/{catalogueId}',
    tags: ['Catalogue'],
    summary: 'Catalogue Detail',
    description: 'Return the content of the selected catalogue.',
  })
  .input(z.object({ catalogueId: z.string() }))
  .output(z.object({}))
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
    z.object({
      catalogueId: z.string(),
      title: z.string().exactOptional(),
      start: z
        .string()
        .regex(/date-time/)
        .default('2015-05-05T00:00:00')
        .exactOptional(),
      end: z
        .string()
        .regex(/date-time/)
        .default('2015-05-06T00:00:00')
        .exactOptional(),
      updatedAfter: z
        .string()
        .regex(/date-time/)
        .default('2015-05-06T00:00:00')
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(500)
        .exactOptional(),
      aliases: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogueCatalogueIdAssetAssetId = os
  .route({
    method: 'GET',
    path: '/catalogue/{catalogueId}/asset/{assetId}',
    tags: ['Catalogue'],
    summary: 'Catalogue Asset Detail',
    description: 'Return the content of the selected catalogue asset.',
  })
  .input(z.object({ catalogueId: z.string(), assetId: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
