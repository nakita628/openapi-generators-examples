import { os } from '@orpc/server'
import * as z from 'zod'
import { StringEndpointSchema } from '../components'

export const getCategories = os
  .route({
    method: 'GET',
    path: '/categories',
    tags: ['filters'],
    successDescription: 'List cards categories',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesCategory = os
  .route({
    method: 'GET',
    path: '/categories/{category}',
    tags: ['filters'],
    successDescription: 'List cards with the category',
  })
  .input(z.object({ category: z.string() }))
  .output(StringEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
