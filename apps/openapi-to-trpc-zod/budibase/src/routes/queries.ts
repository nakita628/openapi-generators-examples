import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ExecuteQueryOutputSchema, NameSearchSchema, QuerySearchSchema } from '../components'

const t = initTRPC.create()

export const queriesRouter = t.router({
  postQueriesQueryId: t.procedure
    .input(
      z.object({
        queryId: z.string(),
        parameters: z
          .record(
            z.string(),
            z
              .any()
              .meta({
                description:
                  'Key value properties of any type, depending on the query output schema.',
              }),
          )
          .meta({
            description:
              'This contains the required parameters for the query, this depends on query type, setup and bindings.',
          })
          .exactOptional(),
        pagination: z
          .object({
            page: z
              .string()
              .meta({ description: 'The page which has been returned from a previous query.' })
              .exactOptional(),
            limit: z
              .number()
              .meta({ description: 'The number of rows to return per page.' })
              .exactOptional(),
          })
          .meta({
            description:
              'For supported query types (currently on REST) pagination can be performed using these properties.',
          })
          .exactOptional(),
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
