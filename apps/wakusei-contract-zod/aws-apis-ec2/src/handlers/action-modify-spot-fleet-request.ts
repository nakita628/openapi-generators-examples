import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifySpotFleetRequest = os.getActionModifySpotFleetRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifySpotFleetRequest = os.postActionModifySpotFleetRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
