import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetCategoryResponseSchema, ListCategoriesResponseSchema } from '../components'

export const getCategories = os
  .route({
    method: 'GET',
    path: '/categories',
    tags: ['Categories'],
    summary: 'List categories',
    description:
      'Retrieve a list of all categories and their ancestry. The returned list\nis not paginated.\n',
    successDescription: 'Successful Response',
  })
  .input(v.object({ 'filter[parent]': v.optional(v.string()) }))
  .output(ListCategoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesId = os
  .route({
    method: 'GET',
    path: '/categories/{id}',
    tags: ['Categories'],
    summary: 'Retrieve category',
    description: 'Retrieve a specific category by providing its unique identifier.\n',
    successDescription: 'Successful Response',
  })
  .input(v.object({ id: v.string() }))
  .output(GetCategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
