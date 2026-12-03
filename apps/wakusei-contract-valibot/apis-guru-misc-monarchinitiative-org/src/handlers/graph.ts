import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGraphEdgesFromId = os.getGraphEdgesFromId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGraphNodeId = os.getGraphNodeId.handler(async ({ input }) => { throw new Error('Not implemented') })
