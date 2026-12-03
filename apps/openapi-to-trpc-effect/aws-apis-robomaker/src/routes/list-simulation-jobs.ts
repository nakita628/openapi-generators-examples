import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FilterSchema, ListSimulationJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const listSimulationJobsRouter = t.router({
  postListSimulationJobs: t.procedure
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
                  '<p>Optional filters to limit results.</p> <p>The filter names <code>status</code> and <code>simulationApplicationName</code> and <code>robotApplicationName</code> are supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters, but they must be for the same named item. For example, if you are looking for items with the status <code>Preparing</code> or the status <code>Running</code>.</p>',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSimulationJobsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
