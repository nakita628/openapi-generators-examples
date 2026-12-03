import { os } from '@orpc/server'
import { type } from 'arktype'
import { BrandListSchema, BrandSchema } from '../components'

export const getBrands = os
  .route({
    method: 'GET',
    path: '/brands',
    tags: ['Brands'],
    summary: 'List all brands',
    description:
      'Retrieves all brands for the workspace, including the default brand.\nThe default brand id always matches the workspace id.\n\nRequires the `read_brands` OAuth scope.\n',
    successDescription: 'Successful response',
  })
  .output(BrandListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBrandsId = os
  .route({
    method: 'GET',
    path: '/brands/{id}',
    tags: ['Brands'],
    summary: 'Retrieve a brand',
    description:
      'Fetches a specific brand by its unique identifier\n\nRequires the `read_brands` OAuth scope.\n',
    successDescription: 'Successful response',
  })
  .input(type({ id: type('string') }))
  .output(BrandSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
