import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.pipe(v.array(MediaUpdateInfoDtoSchema), v.description('A list of updated media paths.')))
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
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Optional. Filter by folders that are marked hidden, or not.'),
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
  .input(
    v.object({
      tmdbId: v.optional(v.pipe(v.nullable(v.string()), v.description('The tmdbId.'))),
      imdbId: v.optional(v.pipe(v.nullable(v.string()), v.description('The imdbId.'))),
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
    v.object({
      tmdbId: v.optional(v.pipe(v.nullable(v.string()), v.description('The tmdbId.'))),
      imdbId: v.optional(v.pipe(v.nullable(v.string()), v.description('The imdbId.'))),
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
  .output(v.array(v.string()))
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
    v.object({ tvdbId: v.optional(v.pipe(v.nullable(v.string()), v.description('The tvdbId.'))) }),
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
    v.object({ tvdbId: v.optional(v.pipe(v.nullable(v.string()), v.description('The tvdbId.'))) }),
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
      name: v.optional(
        v.pipe(v.nullable(v.string()), v.description('The name of the virtual folder.')),
      ),
      collectionType: v.optional(
        v.pipe(v.nullable(v.string()), v.description('The type of the collection.')),
      ),
      paths: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ),
          ),
          v.description('The paths of the virtual folder.'),
        ),
      ),
      refreshLibrary: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Whether to refresh the library.'),
        ),
      ),
      LibraryOptions: v.optional(LibraryOptionsSchema),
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
      name: v.optional(v.pipe(v.nullable(v.string()), v.description('The name of the folder.'))),
      refreshLibrary: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Whether to refresh the library.'),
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
    v.object({
      name: v.optional(
        v.pipe(v.nullable(v.string()), v.description('The name of the virtual folder.')),
      ),
      newName: v.optional(v.pipe(v.nullable(v.string()), v.description('The new name.'))),
      refreshLibrary: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Whether to refresh the library.'),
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
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Whether to refresh the library.'),
        ),
      ),
      Name: v.pipe(v.string(), v.description('Gets or sets the name of the library.')),
      Path: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the path to add.')),
      ),
      PathInfo: v.optional(MediaPathInfoSchema),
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
      name: v.optional(v.pipe(v.nullable(v.string()), v.description('The name of the library.'))),
      path: v.optional(v.pipe(v.nullable(v.string()), v.description('The path to remove.'))),
      refreshLibrary: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Whether to refresh the library.'),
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
  .input(
    v.object({
      name: v.optional(v.pipe(v.nullable(v.string()), v.description('The name of the library.'))),
      NetworkPath: v.optional(v.nullable(v.string())),
      Path: v.optional(v.nullable(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
