import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getKey = os.getKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKey = os.postKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteKeyKey = os.deleteKeyKey.handler(async ({ input }) => { throw new Error('Not implemented') })
