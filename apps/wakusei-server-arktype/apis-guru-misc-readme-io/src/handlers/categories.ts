import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCategoriesSlug = os
  .route({
    method: 'GET',
    path: '/categories/{slug}',
    tags: ['Categories'],
    summary: 'Get category',
    description: 'Returns the category with this slug',
    successDescription: 'The category exists and has been returned',
  })
  .input(type({ slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesSlugDocs = os
  .route({
    method: 'GET',
    path: '/categories/{slug}/docs',
    tags: ['Categories'],
    summary: 'Get docs for category',
    description: 'Returns the docs and children docs within this category',
    successDescription: 'The category exists and all of the docs have been returned',
  })
  .input(type({ slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
