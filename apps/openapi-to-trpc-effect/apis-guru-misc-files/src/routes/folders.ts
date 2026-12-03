import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FileEntitySchema } from '../components'

const t = initTRPC.create()

export const foldersRouter = t.router({
  getFoldersPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          path: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          preview_size: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          search_all: Schema.optionalKey(Schema.Boolean),
          with_previews: Schema.optionalKey(Schema.Boolean),
          with_priority_color: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FileEntitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoldersPath: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })))
    .output(Schema.toStandardSchemaV1(FileEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
