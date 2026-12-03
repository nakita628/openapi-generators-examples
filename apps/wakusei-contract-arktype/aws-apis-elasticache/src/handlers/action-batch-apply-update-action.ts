import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionBatchApplyUpdateAction = os.getActionBatchApplyUpdateAction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionBatchApplyUpdateAction = os.postActionBatchApplyUpdateAction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
