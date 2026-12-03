import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiKeys = os.getApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiKeys = os.postApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiKeysMe = os.getApiKeysMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiKeysId = os.getApiKeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiKeysId = os.putApiKeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiKeysId = os.deleteApiKeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiKeysIdRotate = os.postApiKeysIdRotate.handler(async ({ input }) => { throw new Error('Not implemented') })
