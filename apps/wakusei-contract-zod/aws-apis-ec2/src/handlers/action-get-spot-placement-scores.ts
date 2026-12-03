import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetSpotPlacementScores = os.getActionGetSpotPlacementScores.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetSpotPlacementScores = os.postActionGetSpotPlacementScores.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
