import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCancelSpotFleetRequests = os.getActionCancelSpotFleetRequests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCancelSpotFleetRequests = os.postActionCancelSpotFleetRequests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
