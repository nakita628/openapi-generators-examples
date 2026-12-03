import { os } from '@orpc/server'
import { CategoriesGetRequestSchema, CategoriesGetResponseSchema } from '../components'

export const postCategoriesGet = os
  .route({
    method: 'POST',
    path: '/categories/get',
    tags: ['plaid'],
    summary: 'Get Categories',
    description:
      'Send a request to the `/categories/get` endpoint to get detailed information on categories returned by Plaid. This endpoint does not require authentication.',
    successDescription: 'success',
  })
  .input(CategoriesGetRequestSchema)
  .output(CategoriesGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
