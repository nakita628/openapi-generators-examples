import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFlows = os.getFlows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFlows = os.postFlows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFlows = os.deleteFlows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFlows = os.patchFlows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFlowsId = os.getFlowsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFlowsId = os.deleteFlowsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFlowsId = os.patchFlowsId.handler(async ({ input }) => { throw new Error('Not implemented') })
