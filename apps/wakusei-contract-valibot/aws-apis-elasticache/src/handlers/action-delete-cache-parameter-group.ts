import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteCacheParameterGroup = os.getActionDeleteCacheParameterGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteCacheParameterGroup = os.postActionDeleteCacheParameterGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
