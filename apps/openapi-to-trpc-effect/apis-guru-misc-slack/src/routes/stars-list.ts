import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema, ObjsPagingSchema } from '../components'

const t = initTRPC.create()

export const starsListRouter = t.router({
  getStarsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          count: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.String),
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
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['items', 'ok', 'paging'].includes(key)),
            ),
          )
          .annotate({ description: 'Schema for successful response from stars.list method' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
