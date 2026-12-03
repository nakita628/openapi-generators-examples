import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFolders = os.getFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFolders = os.postFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFoldersFolderId = os.getFoldersFolderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFoldersFolderId = os.putFoldersFolderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFoldersFolderId = os.deleteFoldersFolderId.handler(async ({ input }) => { throw new Error('Not implemented') })
