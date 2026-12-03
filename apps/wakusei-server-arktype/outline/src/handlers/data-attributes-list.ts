import { os } from '@orpc/server'
import { type } from 'arktype'
import { DataAttributeSchema, PaginationSchema, SortingSchema } from '../components'

export const postDataAttributesList = os
  .route({
    method: 'POST',
    path: '/dataAttributes.list',
    tags: ['DataAttributes'],
    summary: 'List all data attributes',
    description: 'List all data attributes.',
  })
  .input(type(PaginationSchema).and(SortingSchema))
  .output(type({ 'data?': type(DataAttributeSchema).array(), 'pagination?': PaginationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
