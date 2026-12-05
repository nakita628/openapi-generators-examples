import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FolderSchema } from '../components'

const t = initTRPC.create()

export const FoldersRouter = t.router({
  getFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(
            Schema.Literals(['Name', 'Size', 'CreatedDateUTC']).annotate({
              jsonSchemaExamples: ['CreatedDateUTC DESC'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FolderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFolders: t.procedure
    .input(Schema.toStandardSchemaV1(FolderSchema))
    .output(Schema.toStandardSchemaV1(FolderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoldersFolderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FolderId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FolderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFoldersFolderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            FolderId: Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
            }),
            Name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name of the folder',
                jsonSchemaExamples: ['assets'],
              }),
            ),
            FileCount: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of files in the folder',
                jsonSchemaExamples: [5],
              }),
            ),
            Email: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The email address used to email files to the inbox. Only the inbox will have this element.',
                jsonSchemaExamples: ['foo@bar.com'],
              }),
            ),
            IsInbox: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'to indicate if the folder is the Inbox. The Inbox cannot be renamed or deleted.',
                jsonSchemaExamples: [true],
              }),
            ),
            Id: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Xero unique identifier for a folder  Files',
                jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['name'].every((key) => Object.hasOwn(input, key)))),
      ),
    )
    .output(Schema.toStandardSchemaV1(FolderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFoldersFolderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FolderId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
