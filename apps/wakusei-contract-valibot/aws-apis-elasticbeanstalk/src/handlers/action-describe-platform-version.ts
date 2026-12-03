import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribePlatformVersion = os.getActionDescribePlatformVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribePlatformVersion = os.postActionDescribePlatformVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
