import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, ListSimulationJobsResponseSchema } from '../components'

export const postListSimulationJobs = os
  .route({
    method: 'POST',
    path: '/listSimulationJobs',
    description:
      'Returns a list of simulation jobs. You can optionally provide filters to retrieve specific simulation jobs. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'filters?': type(type(FilterSchema).array())
        .and(type('unknown[] == 1'))
        .describe(
          '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>simulationApplicationName</code> and <code>robotApplicationName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>Preparing</code> or the status <code>Running</code>.</p>',
        ),
    }),
  )
  .output(ListSimulationJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
