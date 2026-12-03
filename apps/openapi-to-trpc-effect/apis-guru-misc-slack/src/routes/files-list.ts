import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema, ObjsFileSchema, ObjsPagingSchema } from '../components'

const t = initTRPC.create()

export const filesListRouter = t.router({
  getFilesList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
          channel: Schema.optionalKey(Schema.String),
          ts_from: Schema.optionalKey(Schema.Number),
          ts_to: Schema.optionalKey(Schema.Number),
          types: Schema.optionalKey(Schema.String),
          count: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.String),
          show_files_hidden_by_limit: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            files: Schema.Array(ObjsFileSchema).check(Schema.isMinLength(0), Schema.isUnique()),
            ok: DefsOkTrueSchema,
            paging: ObjsPagingSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['files', 'ok', 'paging'].includes(key)),
            ),
          )
          .annotate({ description: 'Schema for successful response from files.list method' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
