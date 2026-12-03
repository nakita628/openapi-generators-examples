import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAuthApiKey = os.getAuthApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthApiKey = os.postAuthApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuthApiKeyKey = os.deleteAuthApiKeyKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthToken = os.postAuthToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuthToken = os.deleteAuthToken.handler(async ({ input }) => { throw new Error('Not implemented') })
