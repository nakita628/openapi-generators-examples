import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AddVirtualFolderDtoSchema,
  BaseItemDtoQueryResultSchema,
  CollectionTypeOptionsSchema,
  MediaPathDtoSchema,
  MediaUpdateInfoDtoSchema,
  UpdateLibraryOptionsDtoSchema,
  UpdateMediaPathRequestDtoSchema,
  VirtualFolderInfoSchema,
} from '../components'

const t = initTRPC.create()

export const LibraryRouter = t.router({
  postLibraryMediaUpdated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        MediaUpdateInfoDtoSchema.annotate({ description: 'Media Update Info Dto.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibraryMediaFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ isHidden: Schema.optionalKey(Schema.Boolean) })),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryMoviesAdded: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tmdbId: Schema.optionalKey(Schema.String),
          imdbId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryMoviesUpdated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tmdbId: Schema.optionalKey(Schema.String),
          imdbId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibraryPhysicalPaths: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryRefresh: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibrarySeriesAdded: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tvdbId: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibrarySeriesUpdated: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tvdbId: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibraryVirtualFolders: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(VirtualFolderInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^(?:\S(?:.*\S)?)$/))),
          collectionType: Schema.optionalKey(CollectionTypeOptionsSchema),
          paths: Schema.optionalKey(Schema.Array(Schema.String)),
          refreshLibrary: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: AddVirtualFolderDtoSchema.annotate({ description: 'Add virtual folder dto.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLibraryVirtualFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          refreshLibrary: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersLibraryOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        UpdateLibraryOptionsDtoSchema.annotate({ description: 'Update library options dto.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          newName: Schema.optionalKey(Schema.String),
          refreshLibrary: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersPaths: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refreshLibrary: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: MediaPathDtoSchema.annotate({ description: 'Media Path dto.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLibraryVirtualFoldersPaths: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          refreshLibrary: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersPathsUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        UpdateMediaPathRequestDtoSchema.annotate({ description: 'Update library options dto.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
