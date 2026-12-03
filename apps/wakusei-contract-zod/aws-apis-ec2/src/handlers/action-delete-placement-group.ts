import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeletePlacementGroup = os.getActionDeletePlacementGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeletePlacementGroup = os.postActionDeletePlacementGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
