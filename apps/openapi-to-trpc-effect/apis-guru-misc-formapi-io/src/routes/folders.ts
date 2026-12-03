import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const foldersRouter = t.router({
  getFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ parent_folder_id: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            parent_folder_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
            path: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.Struct({
            name: Schema.String,
            parent_folder_id: Schema.optionalKey(Schema.String),
          }),
        }).annotate({ jsonSchemaExamples: [{ folder: { name: 'Folder 3' } }] }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          parent_folder_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFoldersFolderId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ folder_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          parent_folder_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoldersFolderIdMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder_id: Schema.String,
          parent_folder_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          parent_folder_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoldersFolderIdRename: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ folder_id: Schema.String, name: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
