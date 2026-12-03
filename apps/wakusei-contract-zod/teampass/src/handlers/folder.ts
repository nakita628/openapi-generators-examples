import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFolderListFolders = os.getFolderListFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFolderWritableFolders = os.getFolderWritableFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFolderCreate = os.postFolderCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFolderUpdate = os.putFolderUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFolderDelete = os.deleteFolderDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
