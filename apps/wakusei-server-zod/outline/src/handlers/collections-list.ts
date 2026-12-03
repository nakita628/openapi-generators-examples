import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CollectionFilterSchema,
  CollectionSchema,
  CollectionStatusSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
} from '../components'

export const postCollectionsList = os
  .route({
    method: 'POST',
    path: '/collections.list',
    tags: ['Collections'],
    summary: 'List all collections',
    description: 'List all collections that the authenticated user has access to.',
  })
  .input(
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        filters: z
          .array(CollectionFilterSchema)
          .meta({
            description:
              'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `query` or `statusFilter` parameters.',
          })
          .exactOptional(),
        query: z
          .string()
          .meta({
            description:
              'If set, will filter the results by collection name. Deprecated – prefer the `filters` parameter.',
            deprecated: true,
          })
          .exactOptional(),
        statusFilter: z
          .array(CollectionStatusSchema)
          .meta({
            description:
              'An optional array of statuses to filter by. Deprecated – prefer the `filters` parameter.',
            deprecated: true,
          })
          .exactOptional(),
      }),
    ),
  )
  .output(
    z.object({
      data: z.array(CollectionSchema).exactOptional(),
      pagination: PaginationSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
