import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const refreshRouter = t.router({
  postRefresh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            authorizationToken: Schema.optionalKey(Schema.String),
            entityRef: Schema.String.annotate({
              description: 'The reference to a single entity that should be refreshed',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['authorizationToken', 'entityRef'].includes(key)),
            ),
          )
          .annotate({
            description: 'Options for requesting a refresh of entities in the catalog.',
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
