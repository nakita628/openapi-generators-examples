import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BaseItemDtoQueryResultSchema,
  LibraryOptionsSchema,
  MediaPathInfoSchema,
  MediaUpdateInfoDtoSchema,
  UpdateLibraryOptionsDtoSchema,
  VirtualFolderInfoSchema,
} from '../components'

const t = initTRPC.create()

export const LibraryRouter = t.router({
  postLibraryMediaUpdated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(MediaUpdateInfoDtoSchema).annotate({
          description: 'A list of updated media paths.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibraryMediaFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isHidden: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Filter by folders that are marked hidden, or not.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryMoviesAdded: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tmdbId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The tmdbId.' }),
          ),
          imdbId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The imdbId.' }),
          ),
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
          tmdbId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The tmdbId.' }),
          ),
          imdbId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The imdbId.' }),
          ),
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
  getLibraryRefresh: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibrarySeriesAdded: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tvdbId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The tvdbId.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibrarySeriesUpdated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tvdbId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The tvdbId.' }),
          ),
        }),
      ),
    )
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
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The name of the virtual folder.',
            }),
          ),
          collectionType: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The type of the collection.' }),
          ),
          paths: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'The paths of the virtual folder.',
            }),
          ),
          refreshLibrary: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether to refresh the library.' }),
          LibraryOptions: Schema.optionalKey(LibraryOptionsSchema),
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
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The name of the folder.' }),
          ),
          refreshLibrary: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether to refresh the library.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersLibraryOptions: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateLibraryOptionsDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The name of the virtual folder.',
            }),
          ),
          newName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The new name.' }),
          ),
          refreshLibrary: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether to refresh the library.' }),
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
          refreshLibrary: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether to refresh the library.' }),
          Name: Schema.String.annotate({ description: 'Gets or sets the name of the library.' }),
          Path: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the path to add.' }),
          ),
          PathInfo: Schema.optionalKey(MediaPathInfoSchema),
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
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The name of the library.' }),
          ),
          path: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The path to remove.' }),
          ),
          refreshLibrary: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether to refresh the library.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersPathsUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The name of the library.' }),
          ),
          NetworkPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          Path: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
