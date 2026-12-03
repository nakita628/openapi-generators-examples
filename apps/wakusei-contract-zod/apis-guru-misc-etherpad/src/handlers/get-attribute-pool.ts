import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGetAttributePool = os.getGetAttributePool.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGetAttributePool = os.postGetAttributePool.handler(async ({ input }) => { throw new Error('Not implemented') })
