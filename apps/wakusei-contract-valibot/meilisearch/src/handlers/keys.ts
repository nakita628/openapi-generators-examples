import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getKeys = os.getKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKeys = os.postKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKeysUidOrKey = os.getKeysUidOrKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteKeysUidOrKey = os.deleteKeysUidOrKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchKeysUidOrKey = os.patchKeysUidOrKey.handler(async ({ input }) => { throw new Error('Not implemented') })
