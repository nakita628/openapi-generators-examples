import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FilterSchema, ListFleetsResponseSchema } from '../components'

const t = initTRPC.create()

export const listFleetsRouter = t.router({
  postListFleets: t.procedure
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
                  '<p>Optional filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFleetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
