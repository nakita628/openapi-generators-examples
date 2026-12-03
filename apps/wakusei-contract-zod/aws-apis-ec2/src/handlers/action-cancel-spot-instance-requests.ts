import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCancelSpotInstanceRequests = os.getActionCancelSpotInstanceRequests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCancelSpotInstanceRequests = os.postActionCancelSpotInstanceRequests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
