import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  LibraryOptionsSchema,
  MediaPathInfoSchema,
  MediaUpdateInfoDtoSchema,
  UpdateLibraryOptionsDtoSchema,
  VirtualFolderInfoSchema,
} from '../components'

export const postLibraryMediaUpdated = os
  .route({
    method: 'POST',
    path: '/Library/Media/Updated',
    tags: ['Library'],
    summary: 'Reports that new movies have been added by an external source.',
    successStatus: 204,
    successDescription: 'Report success.',
  })
  .input(z.array(MediaUpdateInfoDtoSchema).meta({ description: 'A list of updated media paths.' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLibraryMediaFolders = os
  .route({
    method: 'GET',
    path: '/Library/MediaFolders',
    tags: ['Library'],
    summary: 'Gets all user media folders.',
    successDescription: 'Media folders returned.',
  })
  .input(
    z.object({
      isHidden: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional. Filter by folders that are marked hidden, or not.' }),
        )
        .exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLibraryMoviesAdded = os
  .route({
    method: 'POST',
    path: '/Library/Movies/Added',
    tags: ['Library'],
    summary: 'Reports that new movies have been added by an external source.',
    successStatus: 204,
    successDescription: 'Report success.',
  })
  .input(
    z.object({
      tmdbId: z.string().nullable().meta({ description: 'The tmdbId.' }).exactOptional(),
      imdbId: z.string().nullable().meta({ description: 'The imdbId.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLibraryMoviesUpdated = os
  .route({
    method: 'POST',
    path: '/Library/Movies/Updated',
    tags: ['Library'],
    summary: 'Reports that new movies have been added by an external source.',
    successStatus: 204,
    successDescription: 'Report success.',
  })
  .input(
    z.object({
      tmdbId: z.string().nullable().meta({ description: 'The tmdbId.' }).exactOptional(),
      imdbId: z.string().nullable().meta({ description: 'The imdbId.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLibraryPhysicalPaths = os
  .route({
    method: 'GET',
    path: '/Library/PhysicalPaths',
    tags: ['Library'],
    summary: 'Gets a list of physical paths from virtual folders.',
    successDescription: 'Physical paths returned.',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLibraryRefresh = os
  .route({
    method: 'GET',
    path: '/Library/Refresh',
    tags: ['Library'],
    summary: 'Starts a library scan.',
    successStatus: 204,
    successDescription: 'Library scan started.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLibrarySeriesAdded = os
  .route({
    method: 'POST',
    path: '/Library/Series/Added',
    tags: ['Library'],
    summary: 'Reports that new episodes of a series have been added by an external source.',
    successStatus: 204,
    successDescription: 'Report success.',
  })
  .input(
    z.object({
      tvdbId: z.string().nullable().meta({ description: 'The tvdbId.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLibrarySeriesUpdated = os
  .route({
    method: 'POST',
    path: '/Library/Series/Updated',
    tags: ['Library'],
    summary: 'Reports that new episodes of a series have been added by an external source.',
    successStatus: 204,
    successDescription: 'Report success.',
  })
  .input(
    z.object({
      tvdbId: z.string().nullable().meta({ description: 'The tvdbId.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLibraryVirtualFolders = os
  .route({
    method: 'GET',
    path: '/Library/VirtualFolders',
    tags: ['LibraryStructure'],
    summary: 'Gets all virtual folders.',
    successDescription: 'Virtual folders retrieved.',
  })
  .output(z.array(VirtualFolderInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLibraryVirtualFolders = os
  .route({
    method: 'POST',
    path: '/Library/VirtualFolders',
    tags: ['LibraryStructure'],
    summary: 'Adds a virtual folder.',
    successStatus: 204,
    successDescription: 'Folder added.',
  })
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
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({ description: 'The paths of the virtual folder.' }),
        )
        .exactOptional(),
      refreshLibrary: z
        .stringbool()
        .default(false)
        .meta({ description: 'Whether to refresh the library.' })
        .exactOptional(),
      LibraryOptions: LibraryOptionsSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLibraryVirtualFolders = os
  .route({
    method: 'DELETE',
    path: '/Library/VirtualFolders',
    tags: ['LibraryStructure'],
    summary: 'Removes a virtual folder.',
    successStatus: 204,
    successDescription: 'Folder removed.',
  })
  .input(
    z.object({
      name: z.string().nullable().meta({ description: 'The name of the folder.' }).exactOptional(),
      refreshLibrary: z
        .stringbool()
        .default(false)
        .meta({ description: 'Whether to refresh the library.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLibraryVirtualFoldersLibraryOptions = os
  .route({
    method: 'POST',
    path: '/Library/VirtualFolders/LibraryOptions',
    tags: ['LibraryStructure'],
    summary: 'Update library options.',
    successStatus: 204,
    successDescription: 'Library updated.',
  })
  .input(UpdateLibraryOptionsDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLibraryVirtualFoldersName = os
  .route({
    method: 'POST',
    path: '/Library/VirtualFolders/Name',
    tags: ['LibraryStructure'],
    summary: 'Renames a virtual folder.',
    successStatus: 204,
    successDescription: 'Folder renamed.',
  })
  .input(
    z.object({
      name: z
        .string()
        .nullable()
        .meta({ description: 'The name of the virtual folder.' })
        .exactOptional(),
      newName: z.string().nullable().meta({ description: 'The new name.' }).exactOptional(),
      refreshLibrary: z
        .stringbool()
        .default(false)
        .meta({ description: 'Whether to refresh the library.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLibraryVirtualFoldersPaths = os
  .route({
    method: 'POST',
    path: '/Library/VirtualFolders/Paths',
    tags: ['LibraryStructure'],
    summary: 'Add a media path to a library.',
    successStatus: 204,
    successDescription: 'Media path added.',
  })
  .input(
    z.object({
      refreshLibrary: z
        .stringbool()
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLibraryVirtualFoldersPaths = os
  .route({
    method: 'DELETE',
    path: '/Library/VirtualFolders/Paths',
    tags: ['LibraryStructure'],
    summary: 'Remove a media path.',
    successStatus: 204,
    successDescription: 'Media path removed.',
  })
  .input(
    z.object({
      name: z.string().nullable().meta({ description: 'The name of the library.' }).exactOptional(),
      path: z.string().nullable().meta({ description: 'The path to remove.' }).exactOptional(),
      refreshLibrary: z
        .stringbool()
        .default(false)
        .meta({ description: 'Whether to refresh the library.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLibraryVirtualFoldersPathsUpdate = os
  .route({
    method: 'POST',
    path: '/Library/VirtualFolders/Paths/Update',
    tags: ['LibraryStructure'],
    summary: 'Updates a media path.',
    successStatus: 204,
    successDescription: 'Media path updated.',
  })
  .input(
    z.object({
      name: z.string().nullable().meta({ description: 'The name of the library.' }).exactOptional(),
      NetworkPath: z.string().nullable().exactOptional(),
      Path: z.string().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
