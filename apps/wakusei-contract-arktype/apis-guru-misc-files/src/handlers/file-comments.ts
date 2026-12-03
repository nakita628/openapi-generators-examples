import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postFileComments = os.postFileComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFileCommentsFilesPath = os.getFileCommentsFilesPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFileCommentsId = os.deleteFileCommentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFileCommentsId = os.patchFileCommentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
