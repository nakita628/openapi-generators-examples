import { os } from '@orpc/server'
import * as v from 'valibot'
import { DataAttributeSchema, PaginationSchema, SortingSchema } from '../components'

export const postDataAttributesList = os
  .route({
    method: 'POST',
    path: '/dataAttributes.list',
    tags: ['DataAttributes'],
    summary: 'List all data attributes',
    description: 'List all data attributes.',
  })
  .input(v.intersect([PaginationSchema, SortingSchema]))
  .output(v.partial(v.object({ data: v.array(DataAttributeSchema), pagination: PaginationSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
