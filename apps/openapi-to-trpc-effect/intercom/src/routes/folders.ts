import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeletedFolderObjectSchema, FolderSchema, PagesLinkSchema } from '../components'

const t = initTRPC.create()

export const foldersRouter = t.router({
  getFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [50] }),
          ),
          parent_folder_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literal('list').annotate({ jsonSchemaExamples: ['list'] }),
          ),
          data: Schema.optionalKey(
            Schema.Array(FolderSchema).annotate({
              description:
                'The folders on this page. Unlike when you retrieve a single folder, the keys `description`, `emoji` and `parent_folder_id` are omitted when they are `null`.',
            }),
          ),
          total_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of folders',
              jsonSchemaExamples: [2],
            }),
          ),
          pages: Schema.optionalKey(PagesLinkSchema),
        }),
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
            name: Schema.String.annotate({
              description: 'The name of the folder',
              jsonSchemaExamples: ['Product Documentation'],
            }),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The description of the folder',
                jsonSchemaExamples: ['Internal product documentation'],
              }),
            ),
            emoji: Schema.optionalKey(
              Schema.String.annotate({
                description: 'An emoji for the folder',
                jsonSchemaExamples: ['📚'],
              }),
            ),
            parent_folder_id: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'The ID of the parent folder',
                jsonSchemaExamples: [null],
              }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FolderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoldersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(FolderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFoldersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          folder: Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name of the folder',
                jsonSchemaExamples: ['Updated Product Documentation'],
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The description of the folder',
                jsonSchemaExamples: ['Updated internal product documentation'],
              }),
            ),
            emoji: Schema.optionalKey(
              Schema.String.annotate({
                description: 'An emoji for the folder',
                jsonSchemaExamples: ['📖'],
              }),
            ),
            parent_folder_id: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  'The ID of the parent folder. Send `null` to move the folder to the top level. If omitted, the parent folder is unchanged.',
                jsonSchemaExamples: [null],
              }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FolderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFoldersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(DeletedFolderObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
