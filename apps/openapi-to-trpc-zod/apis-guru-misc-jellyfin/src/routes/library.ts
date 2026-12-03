import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.array(MediaUpdateInfoDtoSchema).meta({ description: 'A list of updated media paths.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibraryMediaFolders: t.procedure
    .input(
      z.object({
        isHidden: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter by folders that are marked hidden, or not.' })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryMoviesAdded: t.procedure
    .input(
      z.object({
        tmdbId: z.string().nullable().meta({ description: 'The tmdbId.' }).exactOptional(),
        imdbId: z.string().nullable().meta({ description: 'The imdbId.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryMoviesUpdated: t.procedure
    .input(
      z.object({
        tmdbId: z.string().nullable().meta({ description: 'The tmdbId.' }).exactOptional(),
        imdbId: z.string().nullable().meta({ description: 'The imdbId.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibraryPhysicalPaths: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLibraryRefresh: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibrarySeriesAdded: t.procedure
    .input(
      z.object({
        tvdbId: z.string().nullable().meta({ description: 'The tvdbId.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibrarySeriesUpdated: t.procedure
    .input(
      z.object({
        tvdbId: z.string().nullable().meta({ description: 'The tvdbId.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibraryVirtualFolders: t.procedure.output(z.array(VirtualFolderInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibraryVirtualFolders: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the virtual folder.' })
          .exactOptional(),
        collectionType: z
          .string()
          .nullable()
          .meta({ description: 'The type of the collection.' })
          .exactOptional(),
        paths: z
          .array(z.string())
          .nullable()
          .meta({ description: 'The paths of the virtual folder.' })
          .exactOptional(),
        refreshLibrary: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to refresh the library.' })
          .exactOptional(),
        LibraryOptions: LibraryOptionsSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLibraryVirtualFolders: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the folder.' })
          .exactOptional(),
        refreshLibrary: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to refresh the library.' })
          .exactOptional(),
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
      z.object({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the virtual folder.' })
          .exactOptional(),
        newName: z.string().nullable().meta({ description: 'The new name.' }).exactOptional(),
        refreshLibrary: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to refresh the library.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersPaths: t.procedure
    .input(
      z.object({
        refreshLibrary: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to refresh the library.' })
          .exactOptional(),
        Name: z.string().meta({ description: 'Gets or sets the name of the library.' }),
        Path: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the path to add.' })
          .exactOptional(),
        PathInfo: MediaPathInfoSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLibraryVirtualFoldersPaths: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the library.' })
          .exactOptional(),
        path: z.string().nullable().meta({ description: 'The path to remove.' }).exactOptional(),
        refreshLibrary: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to refresh the library.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersPathsUpdate: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the library.' })
          .exactOptional(),
        NetworkPath: z.string().nullable().exactOptional(),
        Path: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
