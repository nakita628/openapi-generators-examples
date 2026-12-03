import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFile = os.getFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFile = os.postFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFileId = os.getFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFileId = os.deleteFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFileId = os.patchFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
