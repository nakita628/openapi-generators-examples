import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteUsageLimit = os.getActionDeleteUsageLimit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteUsageLimit = os.postActionDeleteUsageLimit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
