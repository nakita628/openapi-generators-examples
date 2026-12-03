import { os } from '@orpc/server'
import { type } from 'arktype'
import { DocumentSchema, PaginationSchema, PolicySchema, SortingSchema } from '../components'

export const postDocumentsDrafts = os
  .route({
    method: 'POST',
    path: '/documents.drafts',
    tags: ['Documents'],
    summary: 'List all draft documents',
    description: 'This method will list all draft documents belonging to the current user.',
  })
  .input(
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'collectionId?': type('string.uuid').describe('A collection to search within'),
        'dateFilter?': type("'day' | 'week' | 'month' | 'year'").describe(
          'Any documents that have not been updated within the specified period will be filtered out',
        ),
      }),
    ),
  )
  .output(
    type({
      'data?': type(DocumentSchema).array(),
      'policies?': type(PolicySchema).array(),
      'pagination?': PaginationSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
