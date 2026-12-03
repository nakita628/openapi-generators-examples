import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateCacheParameterGroup = os.getActionCreateCacheParameterGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateCacheParameterGroup = os.postActionCreateCacheParameterGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
