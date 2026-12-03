import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'versionQualifier?': type('string')
        .and(/ALL/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The version qualifier of the robot application.'),
      'filters?': type(type(FilterSchema).array())
        .and(type('unknown[] == 1'))
        .describe(
          '<p>Optional filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
        ),
    }),
  )
  .output(ListRobotApplicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
