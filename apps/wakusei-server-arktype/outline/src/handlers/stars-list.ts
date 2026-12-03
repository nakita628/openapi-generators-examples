import { os } from '@orpc/server'
import { type } from 'arktype'
import { DocumentSchema, PaginationSchema, PolicySchema, StarSchema } from '../components'

export const postStarsList = os
  .route({
    method: 'POST',
    path: '/stars.list',
    tags: ['Stars'],
    summary: 'List all stars',
    description:
      'List all starred documents for the authenticated user. Stars allow users to bookmark important documents for quick access in the sidebar.',
  })
  .input(PaginationSchema)
  .output(
    type({
      'data?': type({
        'stars?': type(StarSchema).array(),
        'documents?': type(DocumentSchema).array(),
      }),
      'pagination?': PaginationSchema,
      'policies?': type(PolicySchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
