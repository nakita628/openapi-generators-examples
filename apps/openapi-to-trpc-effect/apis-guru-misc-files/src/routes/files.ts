import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FileEntitySchema } from '../components'

const t = initTRPC.create()

export const filesRouter = t.router({
  getFilesPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.String,
          action: Schema.optionalKey(Schema.String),
          preview_size: Schema.optionalKey(Schema.String),
          with_previews: Schema.optionalKey(Schema.Boolean),
          with_priority_color: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesPath: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })))
    .output(Schema.toStandardSchemaV1(FileEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ path: Schema.String, recursive: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFilesPath: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })))
    .output(Schema.toStandardSchemaV1(FileEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
