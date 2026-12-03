import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribePlacementGroups = os.getActionDescribePlacementGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribePlacementGroups = os.postActionDescribePlacementGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
