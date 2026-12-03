import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'filters?': type(CollectionFilterSchema)
          .array()
          .describe(
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `query` or `statusFilter` parameters.',
          ),
        'query?': type('string').describe(
          'If set, will filter the results by collection name. Deprecated – prefer the `filters` parameter.',
        ),
        'statusFilter?': type(CollectionStatusSchema)
          .array()
          .describe(
            'An optional array of statuses to filter by. Deprecated – prefer the `filters` parameter.',
          ),
      }),
    ),
  )
  .output(
    type({
      'data?': type(CollectionSchema).array(),
      'pagination?': PaginationSchema,
      'policies?': type(PolicySchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
