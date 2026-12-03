import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeCacheParameters = os.getActionDescribeCacheParameters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeCacheParameters = os.postActionDescribeCacheParameters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
