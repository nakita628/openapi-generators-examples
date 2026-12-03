import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']) }))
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
  .input(z.object({ category: z.string(), lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']) }))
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
    z.object({
      category: z.string(),
      lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      availability: z.enum(['all', 'available']).default('available'),
      page: z.coerce.bigint().pipe(z.int64()),
      per_page: z.coerce.bigint().pipe(z.int64()),
      sort: z.enum(['recent', 'popular']).exactOptional(),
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
    z.object({
      category: z.string(),
      lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      availability: z.enum(['all', 'available']).default('available'),
      mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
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
    z.object({
      category: z.string(),
      lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      availability: z.enum(['all', 'available']).default('available'),
      page: z.coerce.bigint().pipe(z.int64()),
      per_page: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
