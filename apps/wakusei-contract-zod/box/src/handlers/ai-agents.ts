import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAiAgents = os.getAiAgents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAiAgents = os.postAiAgents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAiAgentsAgentId = os.getAiAgentsAgentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAiAgentsAgentId = os.putAiAgentsAgentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAiAgentsAgentId = os.deleteAiAgentsAgentId.handler(async ({ input }) => { throw new Error('Not implemented') })
