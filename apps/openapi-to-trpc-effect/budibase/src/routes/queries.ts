import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ExecuteQueryOutputSchema, NameSearchSchema, QuerySearchSchema } from '../components'

const t = initTRPC.create()

export const queriesRouter = t.router({
  postQueriesQueryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queryId: Schema.String,
          parameters: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Unknown.annotate({
                description:
                  'Key value properties of any type, depending on the query output schema.',
              }),
            ).annotate({
              description:
                'This contains the required parameters for the query, this depends on query type, setup and bindings.',
            }),
          ),
          pagination: Schema.optionalKey(
            Schema.Struct({
              page: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The page which has been returned from a previous query.',
                }),
              ),
              limit: Schema.optionalKey(
                Schema.Number.annotate({ description: 'The number of rows to return per page.' }),
              ),
            }).annotate({
              description:
                'For supported query types (currently on REST) pagination can be performed using these properties.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExecuteQueryOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueriesSearch: t.procedure
    .input(Schema.toStandardSchemaV1(NameSearchSchema))
    .output(Schema.toStandardSchemaV1(QuerySearchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
