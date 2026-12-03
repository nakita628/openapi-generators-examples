import { os } from '@orpc/server'
import { CatalogSchema } from '../components'

export const getCatalog = os
  .route({
    method: 'GET',
    path: '/catalog',
    tags: ['crate::srv'],
    successDescription: 'Catalog of all configured sources',
  })
  .output(CatalogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
