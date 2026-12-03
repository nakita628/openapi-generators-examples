import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema, ListSimulationApplicationsResponseSchema } from '../components'

export const postListSimulationApplications = os
  .route({
    method: 'POST',
    path: '/listSimulationApplications',
    description:
      'Returns a list of simulation applications. You can optionally provide filters to retrieve specific simulation applications. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      versionQualifier: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/ALL/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The version qualifier of the simulation application.'),
        ),
      ),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(FilterSchema), v.length(1)),
          v.description(
            '<p>Optional list of filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
          ),
        ),
      ),
    }),
  )
  .output(ListSimulationApplicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
