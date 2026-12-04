import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFolders = os.getFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFolders = os.postFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFoldersName = os.getFoldersName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFoldersName = os.putFoldersName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFoldersName = os.deleteFoldersName.handler(async ({ input }) => { throw new Error('Not implemented') })
