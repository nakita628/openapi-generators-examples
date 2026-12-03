import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getViewFolder = os.getViewFolder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getViewFolderUniquePaths = os.getViewFolderUniquePaths.handler(async ({ input }) => { throw new Error('Not implemented') })
