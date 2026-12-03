import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FilterSchema, ListDeploymentJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const listDeploymentJobsRouter = t.router({
  postListDeploymentJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(FilterSchema)
              .check(Schema.isBetweenLength(1, 1))
              .annotate({
                description:
                  '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>fleetName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>InProgress</code> or the status <code>Pending</code>.</p>',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDeploymentJobsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
