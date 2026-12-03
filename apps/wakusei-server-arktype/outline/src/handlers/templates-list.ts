import { os } from '@orpc/server'
import { type } from 'arktype'
import { PaginationSchema, PolicySchema, SortingSchema, TemplateSchema } from '../components'

export const postTemplatesList = os
  .route({
    method: 'POST',
    path: '/templates.list',
    tags: ['Templates'],
    summary: 'List all templates',
    description:
      'List all templates available to the current user. Optionally filter by collection. Templates not associated with a collection are workspace-wide.',
  })
  .input(
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'collectionId?': type('string.uuid').describe('Optionally filter to a specific collection'),
        'query?': type('string').describe('Search query to filter templates by title'),
      }),
    ),
  )
  .output(
    type({
      'data?': type(TemplateSchema).array(),
      'policies?': type(PolicySchema).array(),
      'pagination?': PaginationSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
