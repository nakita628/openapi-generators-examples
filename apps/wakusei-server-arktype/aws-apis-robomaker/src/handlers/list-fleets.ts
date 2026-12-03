import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, ListFleetsResponseSchema } from '../components'

export const postListFleets = os
  .route({
    method: 'POST',
    path: '/listFleets',
    description:
      '<p>Returns a list of fleets. You can optionally provide filters to retrieve specific fleets.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'filters?': type(type(FilterSchema).array())
        .and(type('unknown[] == 1'))
        .describe(
          '<p>Optional filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
        ),
    }),
  )
  .output(ListFleetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
