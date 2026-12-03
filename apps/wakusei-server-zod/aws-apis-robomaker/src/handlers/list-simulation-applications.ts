import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      versionQualifier: z
        .string()
        .regex(/ALL/)
        .min(1)
        .max(255)
        .meta({ description: 'The version qualifier of the simulation application.' })
        .exactOptional(),
      filters: z
        .array(FilterSchema)
        .length(1)
        .meta({
          description:
            '<p>Optional list of filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
        })
        .exactOptional(),
    }),
  )
  .output(ListSimulationApplicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
