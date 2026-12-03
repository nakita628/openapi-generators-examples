import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyUsageLimit = os.getActionModifyUsageLimit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyUsageLimit = os.postActionModifyUsageLimit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
