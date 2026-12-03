import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.intersect([
      PaginationSchema,
      SortingSchema,
      v.partial(
        v.object({
          filters: v.pipe(
            v.array(CollectionFilterSchema),
            v.description(
              'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `query` or `statusFilter` parameters.',
            ),
          ),
          query: v.pipe(
            v.string(),
            v.description(
              'If set, will filter the results by collection name. Deprecated – prefer the `filters` parameter.',
            ),
            v.metadata({ deprecated: true }),
          ),
          statusFilter: v.pipe(
            v.array(CollectionStatusSchema),
            v.description(
              'An optional array of statuses to filter by. Deprecated – prefer the `filters` parameter.',
            ),
            v.metadata({ deprecated: true }),
          ),
        }),
      ),
    ]),
  )
  .output(
    v.partial(
      v.object({
        data: v.array(CollectionSchema),
        pagination: PaginationSchema,
        policies: v.array(PolicySchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
