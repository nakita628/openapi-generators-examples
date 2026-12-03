import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiKeys = os.getApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiKeys = os.postApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiKeysApiKeyId = os.getApiKeysApiKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiKeysApiKeyId = os.putApiKeysApiKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiKeysApiKeyId = os.deleteApiKeysApiKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiKeysApiKeyId = os.patchApiKeysApiKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
