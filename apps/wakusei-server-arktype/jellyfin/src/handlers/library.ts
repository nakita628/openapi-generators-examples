import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(MediaUpdateInfoDtoSchema.describe('Media Update Info Dto.'))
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
    type({
      'isHidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ 'tmdbId?': type('string'), 'imdbId?': type('string') }))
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
  .input(type({ 'tmdbId?': type('string'), 'imdbId?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLibraryPhysicalPaths = os
  .route({
    method: 'GET',
    path: '/Library/PhysicalPaths',
    tags: ['Library'],
    summary: 'Gets a list of physical paths from virtual folders.',
    successDescription: 'Physical paths returned.',
  })
  .output(type('string[]'))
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
  .input(type({ 'tvdbId?': type('string') }))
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
  .input(type({ 'tvdbId?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLibraryVirtualFolders = os
  .route({
    method: 'GET',
    path: '/Library/VirtualFolders',
    tags: ['LibraryStructure'],
    summary: 'Gets all virtual folders.',
    successDescription: 'Virtual folders retrieved.',
  })
  .output(type(VirtualFolderInfoSchema).array())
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
    type({
      'name?': type('string').and(/^(?:\S(?:.*\S)?)$/),
      'collectionType?': CollectionTypeOptionsSchema,
      'paths?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      'name?': type('string'),
      'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(UpdateLibraryOptionsDtoSchema.describe('Update library options dto.'))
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
    type({
      'name?': type('string'),
      'newName?': type('string'),
      'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      'name?': type('string'),
      'path?': type('string'),
      'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(UpdateMediaPathRequestDtoSchema.describe('Update library options dto.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
