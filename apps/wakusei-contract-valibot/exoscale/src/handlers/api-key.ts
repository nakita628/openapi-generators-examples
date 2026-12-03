import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiKey = os.getApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiKey = os.postApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiKeyId = os.getApiKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiKeyId = os.deleteApiKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
