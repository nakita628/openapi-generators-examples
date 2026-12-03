import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateCacheSecurityGroup = os.getActionCreateCacheSecurityGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateCacheSecurityGroup = os.postActionCreateCacheSecurityGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
