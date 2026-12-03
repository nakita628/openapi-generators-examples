import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(CategorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
