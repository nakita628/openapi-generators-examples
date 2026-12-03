import { os } from '@orpc/server'
import { CategoriesGetRequestSchema, CategoriesGetResponseSchema } from '../components'

export const postCategoriesGet = os
  .route({
    method: 'POST',
    path: '/categories/get',
    tags: ['plaid'],
    summary: '(Deprecated) Get legacy categories',
    description:
      'Send a request to the `/categories/get` endpoint to get detailed information on legacy categories returned by Plaid. This endpoint does not require authentication.\n\nAll implementations are recommended to [use the newer `personal_finance_category` taxonomy](https://plaid.com/docs/transactions/pfc-migration/) instead of the legacy `category` taxonomy supported by this endpoint.',
    deprecated: true,
    successDescription: 'success',
  })
  .input(CategoriesGetRequestSchema)
  .output(CategoriesGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
