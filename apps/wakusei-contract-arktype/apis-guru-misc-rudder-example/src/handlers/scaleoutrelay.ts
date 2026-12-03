import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postScaleoutrelayDemoteNodeId = os.postScaleoutrelayDemoteNodeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postScaleoutrelayPromoteNodeId = os.postScaleoutrelayPromoteNodeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
