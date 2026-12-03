import { os } from '@orpc/server'
import * as z from 'zod'

export const getCategories = os
  .route({
    method: 'GET',
    path: '/categories',
    tags: ['categories'],
    summary: 'List of supported product categories',
    description: 'List of supported product categories',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesFlat = os
  .route({ method: 'GET', path: '/categories/flat', tags: ['categories'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesTaxonomy = os
  .route({
    method: 'GET',
    path: '/categories/taxonomy',
    tags: ['categories'],
    summary: 'Full taxonomy tree of categories including middle categories',
    description: 'Full taxonomy tree of categories including middle categories',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesProductTypeCategory = os
  .route({
    method: 'GET',
    path: '/categories/{product_type}/{category}',
    tags: ['categories'],
    summary: 'Get subcategory details',
    description: 'Get subcategory details',
  })
  .input(z.object({ product_type: z.string(), category: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesUuid = os
  .route({
    method: 'GET',
    path: '/categories/{uuid}',
    tags: ['categories'],
    summary: 'Get category details',
    description: 'Get category details',
  })
  .input(z.object({ uuid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
