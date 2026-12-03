import { os } from '@orpc/server'
import { type } from 'arktype'
import { ImportIDsFilterSchema, ListImportsResponseSchema } from '../components'

export const postListImports = os
  .route({
    method: 'POST',
    path: '/ListImports',
    description: 'List imports.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'filters?': type({
        'importIDs?': type(ImportIDsFilterSchema).and(
          type('unknown').describe('List imports request filters import IDs.'),
        ),
      }).describe('List imports request filters.'),
    }),
  )
  .output(ListImportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
