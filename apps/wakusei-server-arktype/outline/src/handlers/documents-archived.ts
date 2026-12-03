import { os } from '@orpc/server'
import { type } from 'arktype'
import { DocumentSchema, PaginationSchema, PolicySchema, SortingSchema } from '../components'

export const postDocumentsArchived = os
  .route({
    method: 'POST',
    path: '/documents.archived',
    tags: ['Documents'],
    summary: 'List all archived documents',
    description:
      'This method will list all archived documents belonging to the workspace that the current user has access to.',
  })
  .input(
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'collectionId?': type('string.uuid').describe('Optionally filter to a specific collection'),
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
