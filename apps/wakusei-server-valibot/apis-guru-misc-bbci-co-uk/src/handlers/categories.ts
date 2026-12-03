import { os } from '@orpc/server'
import * as v from 'valibot'
import { IblSchema } from '../components'

export const getCategories = os
  .route({
    method: 'GET',
    path: '/categories',
    tags: ['Categories'],
    summary: 'Get categories',
    description: 'Get the list of all the categories in TV & iPlayer.',
    successDescription: 'Default response',
  })
  .input(v.object({ lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']) }))
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesCategory = os
  .route({
    method: 'GET',
    path: '/categories/{category}',
    tags: ['Categories'],
    summary: 'Get sub-categories',
    description: 'Get sub-categories',
    successDescription: 'Default response',
  })
  .input(v.object({ category: v.string(), lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']) }))
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesCategoryEpisodes = os
  .route({
    method: 'GET',
    path: '/categories/{category}/episodes',
    tags: ['Episodes'],
    summary: 'List all the episodes for a category.',
    description: 'Get the list of all the episodes for a given category in TV & iPlayer.',
    successDescription: 'Default response',
  })
  .input(
    v.object({
      category: v.string(),
      lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
      availability: v.optional(v.picklist(['all', 'available']), 'available'),
      page: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      sort: v.optional(v.picklist(['recent', 'popular'])),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesCategoryHighlights = os
  .route({
    method: 'GET',
    path: '/categories/{category}/highlights',
    tags: ['Programmes (TLEOs)'],
    summary: 'List the highlights for a category.',
    description: 'Get the editorial highlights of a given category in TV & iPlayer.',
    successDescription: 'Default response',
  })
  .input(
    v.object({
      category: v.string(),
      lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
      availability: v.optional(v.picklist(['all', 'available']), 'available'),
      mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesCategoryProgrammes = os
  .route({
    method: 'GET',
    path: '/categories/{category}/programmes',
    tags: ['Programmes (TLEOs)'],
    summary: 'List all the programmes for a category.',
    description: 'Get the list of all the Programmes (TLEOs) for a given category in TV & iPlayer.',
    successDescription: 'Default response',
  })
  .input(
    v.object({
      category: v.string(),
      lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
      availability: v.optional(v.picklist(['all', 'available']), 'available'),
      page: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
