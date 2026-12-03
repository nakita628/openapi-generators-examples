import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeCacheParameterGroups =
  os.getActionDescribeCacheParameterGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeCacheParameterGroups =
  os.postActionDescribeCacheParameterGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
