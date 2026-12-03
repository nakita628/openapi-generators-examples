import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postLibraryMediaUpdated = os.postLibraryMediaUpdated.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLibraryMediaFolders = os.getLibraryMediaFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLibraryMoviesAdded = os.postLibraryMoviesAdded.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLibraryMoviesUpdated = os.postLibraryMoviesUpdated.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLibraryPhysicalPaths = os.getLibraryPhysicalPaths.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLibraryRefresh = os.postLibraryRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLibrarySeriesAdded = os.postLibrarySeriesAdded.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLibrarySeriesUpdated = os.postLibrarySeriesUpdated.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLibraryVirtualFolders = os.getLibraryVirtualFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLibraryVirtualFolders = os.postLibraryVirtualFolders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteLibraryVirtualFolders = os.deleteLibraryVirtualFolders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postLibraryVirtualFoldersLibraryOptions =
  os.postLibraryVirtualFoldersLibraryOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLibraryVirtualFoldersName = os.postLibraryVirtualFoldersName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postLibraryVirtualFoldersPaths = os.postLibraryVirtualFoldersPaths.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteLibraryVirtualFoldersPaths = os.deleteLibraryVirtualFoldersPaths.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postLibraryVirtualFoldersPathsUpdate = os.postLibraryVirtualFoldersPathsUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
