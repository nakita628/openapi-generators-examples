import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, ListRobotApplicationsResponseSchema } from '../components'

export const postListRobotApplications = os
  .route({
    method: 'POST',
    path: '/listRobotApplications',
    description:
      'Returns a list of robot application. You can optionally provide filters to retrieve specific robot applications.',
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
        .meta({ description: 'The version qualifier of the robot application.' })
        .exactOptional(),
      filters: z
        .array(FilterSchema)
        .length(1)
        .meta({
          description:
            '<p>Optional filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
        })
        .exactOptional(),
    }),
  )
  .output(ListRobotApplicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
