import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiKeys = os.getApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiKeys = os.postApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiKeysCurrent = os.getApiKeysCurrent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiKeysName = os.getApiKeysName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiKeysName = os.deleteApiKeysName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiKeysUserIdName = os.deleteApiKeysUserIdName.handler(async ({ input }) => { throw new Error('Not implemented') })
