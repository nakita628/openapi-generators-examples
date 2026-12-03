import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DefsOkTrueSchema,
  DefsUserIdSchema,
  ObjsCommentsSchema,
  ObjsFileSchema,
  ObjsPagingSchema,
  ObjsResponseMetadataSchema,
} from '../components'

const t = initTRPC.create()

export const filesInfoRouter = t.router({
  getFilesInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          file: Schema.optionalKey(Schema.String),
          count: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            comments: ObjsCommentsSchema,
            content_html: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
            editor: Schema.optionalKey(DefsUserIdSchema),
            file: ObjsFileSchema,
            ok: DefsOkTrueSchema,
            paging: Schema.optionalKey(ObjsPagingSchema),
            response_metadata: Schema.optionalKey(ObjsResponseMetadataSchema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'comments',
                  'content_html',
                  'editor',
                  'file',
                  'ok',
                  'paging',
                  'response_metadata',
                ].includes(key),
              ),
            ),
          )
          .annotate({ description: 'Schema for successful response from files.info method' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
