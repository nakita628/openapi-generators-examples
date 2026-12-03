import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringEndpointSchema } from '../components'

export const getCategories = os
  .route({
    method: 'GET',
    path: '/categories',
    tags: ['filters'],
    successDescription: 'List cards categories',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesCategory = os
  .route({
    method: 'GET',
    path: '/categories/{category}',
    tags: ['filters'],
    successDescription: 'List cards with the category',
  })
  .input(v.object({ category: v.string() }))
  .output(StringEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
