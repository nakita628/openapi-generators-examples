import { os } from '@orpc/server'
import * as z from 'zod'
import { CategorySchema } from '../components'

export const getCategories = os
  .route({
    method: 'GET',
    path: '/categories',
    tags: ['other'],
    summary: 'Public Categories',
    description: 'Returns a list of public categories',
    successDescription: 'OK. An array of categories',
  })
  .output(z.array(CategorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
