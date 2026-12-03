import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMemories = os.getMemories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMemories = os.postMemories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMemoriesStatistics = os.getMemoriesStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMemoriesId = os.getMemoriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMemoriesId = os.putMemoriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMemoriesId = os.deleteMemoriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMemoriesIdAssets = os.putMemoriesIdAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMemoriesIdAssets = os.deleteMemoriesIdAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
