import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FilterSchema, ListWorldsResponseSchema } from '../components'

const t = initTRPC.create()

export const listWorldsRouter = t.router({
  postListWorlds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(FilterSchema)
              .check(Schema.isBetweenLength(1, 1))
              .annotate({
                description: 'Optional filters to limit results. You can use <code>status</code>.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWorldsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
