import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConfigV1Agents = os.getConfigV1Agents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConfigV1Agents = os.postConfigV1Agents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConfigV1RumAgents = os.getConfigV1RumAgents.handler(async ({ input }) => { throw new Error('Not implemented') })
