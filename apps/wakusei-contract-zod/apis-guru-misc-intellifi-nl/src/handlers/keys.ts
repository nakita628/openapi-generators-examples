import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getKeys = os.getKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKeys = os.postKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKeysId = os.getKeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putKeysId = os.putKeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteKeysId = os.deleteKeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
