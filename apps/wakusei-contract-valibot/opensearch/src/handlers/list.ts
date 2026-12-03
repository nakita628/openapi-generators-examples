import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getList = os.getList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListIndices = os.getListIndices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListIndicesIndex = os.getListIndicesIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListShards = os.getListShards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListShardsIndex = os.getListShardsIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
