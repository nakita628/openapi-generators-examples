import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFlows = os.getFlows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFlowsFlowId = os.getFlowsFlowId.handler(async ({ input }) => { throw new Error('Not implemented') })
