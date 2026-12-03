import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListExportsRequestFiltersExportIDsSchema, ListExportsResponseSchema } from '../components'

export const postListExports = os
  .route({
    method: 'POST',
    path: '/ListExports',
    description: 'List exports.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'filters?': type({
        'exportIDs?': type(ListExportsRequestFiltersExportIDsSchema).and(
          type('unknown').describe('List exports request filters export ids.'),
        ),
      }).describe('List exports request filters.'),
    }),
  )
  .output(ListExportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
