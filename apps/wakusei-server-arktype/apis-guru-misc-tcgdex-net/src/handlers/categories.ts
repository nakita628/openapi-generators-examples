import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringEndpointSchema } from '../components'

export const getCategories = os
  .route({
    method: 'GET',
    path: '/categories',
    tags: ['filters'],
    successDescription: 'List cards categories',
  })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesCategory = os
  .route({
    method: 'GET',
    path: '/categories/{category}',
    tags: ['filters'],
    successDescription: 'List cards with the category',
  })
  .input(type({ category: type('string') }))
  .output(StringEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
