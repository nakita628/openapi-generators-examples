import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRequestSpotFleet = os.getActionRequestSpotFleet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRequestSpotFleet = os.postActionRequestSpotFleet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
