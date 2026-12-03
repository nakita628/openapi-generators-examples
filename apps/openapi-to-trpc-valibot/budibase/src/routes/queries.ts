import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ExecuteQueryOutputSchema, NameSearchSchema, QuerySearchSchema } from '../components'

const t = initTRPC.create()

export const queriesRouter = t.router({
  postQueriesQueryId: t.procedure
    .input(
      v.object({
        queryId: v.string(),
        parameters: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.any(),
                v.description(
                  'Key value properties of any type, depending on the query output schema.',
                ),
              ),
            ),
            v.description(
              'This contains the required parameters for the query, this depends on query type, setup and bindings.',
            ),
          ),
        ),
        pagination: v.optional(
          v.pipe(
            v.partial(
              v.object({
                page: v.pipe(
                  v.string(),
                  v.description('The page which has been returned from a previous query.'),
                ),
                limit: v.pipe(v.number(), v.description('The number of rows to return per page.')),
              }),
            ),
            v.description(
              'For supported query types (currently on REST) pagination can be performed using these properties.',
            ),
          ),
        ),
      }),
    )
    .output(ExecuteQueryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueriesSearch: t.procedure
    .input(NameSearchSchema)
    .output(QuerySearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
