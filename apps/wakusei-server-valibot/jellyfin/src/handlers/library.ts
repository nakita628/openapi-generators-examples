import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.pipe(MediaUpdateInfoDtoSchema, v.description('Media Update Info Dto.')))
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
    v.object({
      isHidden: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .input(v.object({ tmdbId: v.optional(v.string()), imdbId: v.optional(v.string()) }))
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
  .input(v.object({ tmdbId: v.optional(v.string()), imdbId: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLibraryPhysicalPaths = os
  .route({
    method: 'GET',
    path: '/Library/PhysicalPaths',
    tags: ['Library'],
    summary: 'Gets a list of physical paths from virtual folders.',
    successDescription: 'Physical paths returned.',
  })
  .output(v.array(v.string()))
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
  .input(v.object({ tvdbId: v.optional(v.string()) }))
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
  .input(v.object({ tvdbId: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLibraryVirtualFolders = os
  .route({
    method: 'GET',
    path: '/Library/VirtualFolders',
    tags: ['LibraryStructure'],
    summary: 'Gets all virtual folders.',
    successDescription: 'Virtual folders retrieved.',
  })
  .output(v.array(VirtualFolderInfoSchema))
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
    v.object({
      name: v.optional(v.pipe(v.string(), v.regex(/^(?:\S(?:.*\S)?)$/))),
      collectionType: v.optional(CollectionTypeOptionsSchema),
      paths: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      refreshLibrary: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      name: v.optional(v.string()),
      refreshLibrary: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .input(v.pipe(UpdateLibraryOptionsDtoSchema, v.description('Update library options dto.')))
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
    v.object({
      name: v.optional(v.string()),
      newName: v.optional(v.string()),
      refreshLibrary: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      refreshLibrary: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      name: v.optional(v.string()),
      path: v.optional(v.string()),
      refreshLibrary: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .input(v.pipe(UpdateMediaPathRequestDtoSchema, v.description('Update library options dto.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
