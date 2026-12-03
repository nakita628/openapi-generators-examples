import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.pipe(v.array(MediaUpdateInfoDtoSchema), v.description('A list of updated media paths.')),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibraryMediaFolders: t.procedure
    .input(
      v.partial(
        v.object({
          isHidden: v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. Filter by folders that are marked hidden, or not.'),
          ),
        }),
      ),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryMoviesAdded: t.procedure
    .input(
      v.partial(
        v.object({
          tmdbId: v.pipe(v.nullable(v.string()), v.description('The tmdbId.')),
          imdbId: v.pipe(v.nullable(v.string()), v.description('The imdbId.')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryMoviesUpdated: t.procedure
    .input(
      v.partial(
        v.object({
          tmdbId: v.pipe(v.nullable(v.string()), v.description('The tmdbId.')),
          imdbId: v.pipe(v.nullable(v.string()), v.description('The imdbId.')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibraryPhysicalPaths: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLibraryRefresh: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibrarySeriesAdded: t.procedure
    .input(
      v.partial(v.object({ tvdbId: v.pipe(v.nullable(v.string()), v.description('The tvdbId.')) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibrarySeriesUpdated: t.procedure
    .input(
      v.partial(v.object({ tvdbId: v.pipe(v.nullable(v.string()), v.description('The tvdbId.')) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibraryVirtualFolders: t.procedure.output(v.array(VirtualFolderInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibraryVirtualFolders: t.procedure
    .input(
      v.object({
        name: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The name of the virtual folder.')),
        ),
        collectionType: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The type of the collection.')),
        ),
        paths: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('The paths of the virtual folder.'),
          ),
        ),
        refreshLibrary: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to refresh the library.'),
        ),
        LibraryOptions: v.optional(LibraryOptionsSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLibraryVirtualFolders: t.procedure
    .input(
      v.object({
        name: v.optional(v.pipe(v.nullable(v.string()), v.description('The name of the folder.'))),
        refreshLibrary: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to refresh the library.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersLibraryOptions: t.procedure
    .input(UpdateLibraryOptionsDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersName: t.procedure
    .input(
      v.object({
        name: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The name of the virtual folder.')),
        ),
        newName: v.optional(v.pipe(v.nullable(v.string()), v.description('The new name.'))),
        refreshLibrary: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to refresh the library.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersPaths: t.procedure
    .input(
      v.object({
        refreshLibrary: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to refresh the library.'),
        ),
        Name: v.pipe(v.string(), v.description('Gets or sets the name of the library.')),
        Path: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the path to add.')),
        ),
        PathInfo: v.optional(MediaPathInfoSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLibraryVirtualFoldersPaths: t.procedure
    .input(
      v.object({
        name: v.optional(v.pipe(v.nullable(v.string()), v.description('The name of the library.'))),
        path: v.optional(v.pipe(v.nullable(v.string()), v.description('The path to remove.'))),
        refreshLibrary: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to refresh the library.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersPathsUpdate: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.pipe(v.nullable(v.string()), v.description('The name of the library.')),
          NetworkPath: v.nullable(v.string()),
          Path: v.nullable(v.string()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
