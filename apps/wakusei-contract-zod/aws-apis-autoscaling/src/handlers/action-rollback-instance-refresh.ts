import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRollbackInstanceRefresh = os.getActionRollbackInstanceRefresh.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRollbackInstanceRefresh = os.postActionRollbackInstanceRefresh.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
