import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionResetCacheParameterGroup = os.getActionResetCacheParameterGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionResetCacheParameterGroup = os.postActionResetCacheParameterGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
