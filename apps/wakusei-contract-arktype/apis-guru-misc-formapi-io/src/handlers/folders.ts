import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFolders = os.getFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFolders = os.postFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFoldersFolderId = os.deleteFoldersFolderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFoldersFolderIdMove = os.postFoldersFolderIdMove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFoldersFolderIdRename = os.postFoldersFolderIdRename.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
