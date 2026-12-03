import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreatePlacementGroup = os.getActionCreatePlacementGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreatePlacementGroup = os.postActionCreatePlacementGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
