import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAgentAgentIdConfiguration = os.getAgentAgentIdConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAgent = os.postAgent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAgentAgentId = os.putAgentAgentId.handler(async ({ input }) => { throw new Error('Not implemented') })
