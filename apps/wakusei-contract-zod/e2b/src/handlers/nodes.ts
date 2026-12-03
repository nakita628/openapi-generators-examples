import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNodes = os.getNodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodesNodeID = os.getNodesNodeID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNodesNodeID = os.postNodesNodeID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodesNodeIDSandboxes = os.getNodesNodeIDSandboxes.handler(async ({ input }) => { throw new Error('Not implemented') })
