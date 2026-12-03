import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeCacheSecurityGroups = os.getActionDescribeCacheSecurityGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeCacheSecurityGroups =
  os.postActionDescribeCacheSecurityGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
