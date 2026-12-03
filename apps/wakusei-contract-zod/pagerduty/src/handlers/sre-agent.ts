import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSreAgentMemories = os.getSreAgentMemories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSreAgentMemoriesId = os.putSreAgentMemoriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSreAgentMemoriesId = os.deleteSreAgentMemoriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
