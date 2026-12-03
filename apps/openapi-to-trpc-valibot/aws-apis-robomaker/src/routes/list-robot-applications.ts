import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, ListRobotApplicationsResponseSchema } from '../components'

const t = initTRPC.create()

export const listRobotApplicationsRouter = t.router({
  postListRobotApplications: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          versionQualifier: v.pipe(
            v.pipe(v.string(), v.regex(/ALL/), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The version qualifier of the robot application.'),
          ),
          filters: v.pipe(
            v.pipe(v.array(FilterSchema), v.length(1)),
            v.description(
              '<p>Optional filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
            ),
          ),
        }),
      ),
    )
    .output(ListRobotApplicationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
