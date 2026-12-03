import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateCacheSubnetGroup = os.getActionCreateCacheSubnetGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateCacheSubnetGroup = os.postActionCreateCacheSubnetGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
