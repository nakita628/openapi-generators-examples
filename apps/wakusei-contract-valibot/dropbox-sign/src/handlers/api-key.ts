import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiKey = os.getApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiKey = os.postApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiKeyApiKeyId = os.getApiKeyApiKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiKeyApiKeyId = os.putApiKeyApiKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiKeyApiKeyId = os.deleteApiKeyApiKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
