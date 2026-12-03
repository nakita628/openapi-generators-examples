import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStatusCodes = os.getStatusCodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStatusCodes = os.postStatusCodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putStatusCodes = os.putStatusCodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteStatusCodes = os.deleteStatusCodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchStatusCodes = os.patchStatusCodes.handler(async ({ input }) => { throw new Error('Not implemented') })
