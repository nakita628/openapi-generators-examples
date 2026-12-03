import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeCacheSubnetGroups = os.getActionDescribeCacheSubnetGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeCacheSubnetGroups = os.postActionDescribeCacheSubnetGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
