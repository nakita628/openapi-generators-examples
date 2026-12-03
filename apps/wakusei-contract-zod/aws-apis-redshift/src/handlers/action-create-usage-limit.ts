import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateUsageLimit = os.getActionCreateUsageLimit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateUsageLimit = os.postActionCreateUsageLimit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
