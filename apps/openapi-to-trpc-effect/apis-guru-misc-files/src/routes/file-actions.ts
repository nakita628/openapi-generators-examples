import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FileActionEntitySchema, FileEntitySchema, FileUploadPartEntitySchema } from '../components'

const t = initTRPC.create()

export const fileActionsRouter = t.router({
  postFileActionsBeginUploadPath: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(FileUploadPartEntitySchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileActionsCopyPath: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })))
    .output(Schema.toStandardSchemaV1(FileActionEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileActionsMetadataPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.String,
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
  postFileActionsMovePath: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })))
    .output(Schema.toStandardSchemaV1(FileActionEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
