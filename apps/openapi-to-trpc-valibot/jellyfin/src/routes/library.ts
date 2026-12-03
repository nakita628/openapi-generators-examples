import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.pipe(MediaUpdateInfoDtoSchema, v.description('Media Update Info Dto.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibraryMediaFolders: t.procedure
    .input(v.partial(v.object({ isHidden: v.boolean() })))
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryMoviesAdded: t.procedure
    .input(v.partial(v.object({ tmdbId: v.string(), imdbId: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryMoviesUpdated: t.procedure
    .input(v.partial(v.object({ tmdbId: v.string(), imdbId: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibraryPhysicalPaths: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibraryRefresh: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibrarySeriesAdded: t.procedure
    .input(v.partial(v.object({ tvdbId: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibrarySeriesUpdated: t.procedure
    .input(v.partial(v.object({ tvdbId: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibraryVirtualFolders: t.procedure.output(v.array(VirtualFolderInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibraryVirtualFolders: t.procedure
    .input(
      v.object({
        name: v.optional(v.pipe(v.string(), v.regex(/^(?:\S(?:.*\S)?)$/))),
        collectionType: v.optional(CollectionTypeOptionsSchema),
        paths: v.optional(v.array(v.string())),
        refreshLibrary: v.optional(v.boolean(), false),
        body: v.pipe(AddVirtualFolderDtoSchema, v.description('Add virtual folder dto.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLibraryVirtualFolders: t.procedure
    .input(
      v.object({ name: v.optional(v.string()), refreshLibrary: v.optional(v.boolean(), false) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersLibraryOptions: t.procedure
    .input(v.pipe(UpdateLibraryOptionsDtoSchema, v.description('Update library options dto.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersName: t.procedure
    .input(
      v.object({
        name: v.optional(v.string()),
        newName: v.optional(v.string()),
        refreshLibrary: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersPaths: t.procedure
    .input(
      v.object({
        refreshLibrary: v.optional(v.boolean(), false),
        body: v.pipe(MediaPathDtoSchema, v.description('Media Path dto.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLibraryVirtualFoldersPaths: t.procedure
    .input(
      v.object({
        name: v.optional(v.string()),
        path: v.optional(v.string()),
        refreshLibrary: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersPathsUpdate: t.procedure
    .input(v.pipe(UpdateMediaPathRequestDtoSchema, v.description('Update library options dto.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
