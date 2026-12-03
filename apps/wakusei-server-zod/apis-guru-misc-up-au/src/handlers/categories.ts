import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ 'filter[parent]': z.string().exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(GetCategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
