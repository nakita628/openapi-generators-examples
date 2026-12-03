import { os } from '@orpc/server'
import * as z from 'zod'
import { DataAttributeSchema, PaginationSchema, SortingSchema } from '../components'

export const postDataAttributesList = os
  .route({
    method: 'POST',
    path: '/dataAttributes.list',
    tags: ['DataAttributes'],
    summary: 'List all data attributes',
    description: 'List all data attributes.',
  })
  .input(z.intersection(PaginationSchema, SortingSchema))
  .output(
    z.object({
      data: z.array(DataAttributeSchema).exactOptional(),
      pagination: PaginationSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
