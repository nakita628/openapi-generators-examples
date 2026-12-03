import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      versionQualifier: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/ALL/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The version qualifier of the robot application.'),
        ),
      ),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(FilterSchema), v.length(1)),
          v.description(
            '<p>Optional filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
          ),
        ),
      ),
    }),
  )
  .output(ListRobotApplicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
