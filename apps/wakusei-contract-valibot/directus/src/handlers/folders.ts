import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFolders = os.getFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFolders = os.postFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFolders = os.deleteFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFolders = os.patchFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFoldersId = os.getFoldersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFoldersId = os.deleteFoldersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFoldersId = os.patchFoldersId.handler(async ({ input }) => { throw new Error('Not implemented') })
