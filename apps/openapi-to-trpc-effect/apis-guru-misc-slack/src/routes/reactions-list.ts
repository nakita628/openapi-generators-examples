import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema, ObjsPagingSchema, ObjsResponseMetadataSchema } from '../components'

const t = initTRPC.create()

export const reactionsListRouter = t.router({
  getReactionsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          user: Schema.optionalKey(Schema.String),
          full: Schema.optionalKey(Schema.Boolean),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            items: Schema.Array(Schema.Unknown),
            ok: DefsOkTrueSchema,
            paging: Schema.optionalKey(ObjsPagingSchema),
            response_metadata: Schema.optionalKey(ObjsResponseMetadataSchema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['items', 'ok', 'paging', 'response_metadata'].includes(key),
              ),
            ),
          )
          .annotate({ description: 'Schema for successful response from reactions.list method' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
