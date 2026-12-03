import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFiles = os.getFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFiles = os.postFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFiles = os.deleteFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFiles = os.patchFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFilesId = os.getFilesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFilesId = os.deleteFilesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFilesId = os.patchFilesId.handler(async ({ input }) => { throw new Error('Not implemented') })
