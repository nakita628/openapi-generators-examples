import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListPlatformBranches = os.getActionListPlatformBranches.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListPlatformBranches = os.postActionListPlatformBranches.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
