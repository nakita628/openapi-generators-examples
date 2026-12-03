import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeBundleTasks = os.getActionDescribeBundleTasks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeBundleTasks = os.postActionDescribeBundleTasks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
