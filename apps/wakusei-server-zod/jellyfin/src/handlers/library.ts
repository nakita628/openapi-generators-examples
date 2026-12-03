import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  CollectionTypeOptionsSchema,
  MediaUpdateInfoDtoSchema,
  UpdateLibraryOptionsDtoSchema,
  UpdateMediaPathRequestDtoSchema,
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
  .input(MediaUpdateInfoDtoSchema.meta({ description: 'Media Update Info Dto.' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLibraryMediaFolders = os
  .route({
    method: 'GET',
    path: '/Library/MediaFolders',
    tags: ['Library'],
    summary: 'Gets all user media folders.',
    successDescription: 'Media folders returned.',
  })
  .input(z.object({ isHidden: z.stringbool().exactOptional() }))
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
  .input(z.object({ tmdbId: z.string().exactOptional(), imdbId: z.string().exactOptional() }))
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
  .input(z.object({ tmdbId: z.string().exactOptional(), imdbId: z.string().exactOptional() }))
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

export const postLibraryRefresh = os
  .route({
    method: 'POST',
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
  .input(z.object({ tvdbId: z.string().exactOptional() }))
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
  .input(z.object({ tvdbId: z.string().exactOptional() }))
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
        .regex(/^(?:\S(?:.*\S)?)$/)
        .exactOptional(),
      collectionType: CollectionTypeOptionsSchema.exactOptional(),
      paths: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      refreshLibrary: z.stringbool().default(false).exactOptional(),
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
      name: z.string().exactOptional(),
      refreshLibrary: z.stringbool().default(false).exactOptional(),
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
  .input(UpdateLibraryOptionsDtoSchema.meta({ description: 'Update library options dto.' }))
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
      name: z.string().exactOptional(),
      newName: z.string().exactOptional(),
      refreshLibrary: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ refreshLibrary: z.stringbool().default(false).exactOptional() }))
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
      name: z.string().exactOptional(),
      path: z.string().exactOptional(),
      refreshLibrary: z.stringbool().default(false).exactOptional(),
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
  .input(UpdateMediaPathRequestDtoSchema.meta({ description: 'Update library options dto.' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
