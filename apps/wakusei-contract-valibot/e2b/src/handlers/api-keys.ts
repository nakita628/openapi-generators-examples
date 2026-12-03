import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiKeys = os.getApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiKeys = os.postApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiKeysApiKeyID = os.deleteApiKeysApiKeyID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiKeysApiKeyID = os.patchApiKeysApiKeyID.handler(async ({ input }) => { throw new Error('Not implemented') })
