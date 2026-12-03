import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFilesPath = os.getFilesPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFilesPath = os.postFilesPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFilesPath = os.deleteFilesPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFilesPath = os.patchFilesPath.handler(async ({ input }) => { throw new Error('Not implemented') })
