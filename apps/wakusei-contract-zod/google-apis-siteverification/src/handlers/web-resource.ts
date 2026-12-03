import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWebResource = os.getWebResource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebResource = os.postWebResource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebResourceId = os.getWebResourceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWebResourceId = os.putWebResourceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWebResourceId = os.deleteWebResourceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchWebResourceId = os.patchWebResourceId.handler(async ({ input }) => { throw new Error('Not implemented') })
