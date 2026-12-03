import { os } from '@orpc/server'
import { type } from 'arktype'
import { DocumentSchema, PaginationSchema, PolicySchema } from '../components'

export const postDocumentsViewed = os
  .route({
    method: 'POST',
    path: '/documents.viewed',
    tags: ['Documents'],
    summary: 'List all recently viewed documents',
    description: 'This method will list all documents recently viewed by the current user.',
  })
  .input(
    type(PaginationSchema).and(
      type({
        'sort?': type("'updatedAt' | 'createdAt'").describe(
          'The field to sort by. Note that sorting is by a column of the view record, not the document itself.',
        ),
        'direction?': "'ASC' | 'DESC'",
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
