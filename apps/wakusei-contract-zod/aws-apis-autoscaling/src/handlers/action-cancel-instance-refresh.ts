import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCancelInstanceRefresh = os.getActionCancelInstanceRefresh.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCancelInstanceRefresh = os.postActionCancelInstanceRefresh.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
