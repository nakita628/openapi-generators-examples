import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getKeys = os.getKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKeys = os.postKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKeysKeyId = os.getKeysKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteKeysKeyId = os.deleteKeysKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
