import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(MediaUpdateInfoDtoSchema.meta({ description: 'Media Update Info Dto.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibraryMediaFolders: t.procedure
    .input(z.object({ isHidden: z.boolean().exactOptional() }))
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryMoviesAdded: t.procedure
    .input(z.object({ tmdbId: z.string().exactOptional(), imdbId: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryMoviesUpdated: t.procedure
    .input(z.object({ tmdbId: z.string().exactOptional(), imdbId: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibraryPhysicalPaths: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibraryRefresh: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibrarySeriesAdded: t.procedure
    .input(z.object({ tvdbId: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibrarySeriesUpdated: t.procedure
    .input(z.object({ tvdbId: z.string().exactOptional() }))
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
          .regex(/^(?:\S(?:.*\S)?)$/)
          .exactOptional(),
        collectionType: CollectionTypeOptionsSchema.exactOptional(),
        paths: z.array(z.string()).exactOptional(),
        refreshLibrary: z.boolean().default(false).exactOptional(),
        body: AddVirtualFolderDtoSchema.meta({ description: 'Add virtual folder dto.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLibraryVirtualFolders: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        refreshLibrary: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersLibraryOptions: t.procedure
    .input(UpdateLibraryOptionsDtoSchema.meta({ description: 'Update library options dto.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersName: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        newName: z.string().exactOptional(),
        refreshLibrary: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersPaths: t.procedure
    .input(
      z.object({
        refreshLibrary: z.boolean().default(false).exactOptional(),
        body: MediaPathDtoSchema.meta({ description: 'Media Path dto.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLibraryVirtualFoldersPaths: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        path: z.string().exactOptional(),
        refreshLibrary: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersPathsUpdate: t.procedure
    .input(UpdateMediaPathRequestDtoSchema.meta({ description: 'Update library options dto.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
