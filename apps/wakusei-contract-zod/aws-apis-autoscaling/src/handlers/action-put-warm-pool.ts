import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPutWarmPool = os.getActionPutWarmPool.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionPutWarmPool = os.postActionPutWarmPool.handler(async ({ input }) => { throw new Error('Not implemented') })
