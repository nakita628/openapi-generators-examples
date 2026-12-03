import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTrashEmpty = os.postTrashEmpty.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTrashRestore = os.postTrashRestore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTrashRestoreAssets = os.postTrashRestoreAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
