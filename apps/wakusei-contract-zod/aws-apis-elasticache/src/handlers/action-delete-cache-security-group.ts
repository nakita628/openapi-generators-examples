import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteCacheSecurityGroup = os.getActionDeleteCacheSecurityGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteCacheSecurityGroup = os.postActionDeleteCacheSecurityGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
