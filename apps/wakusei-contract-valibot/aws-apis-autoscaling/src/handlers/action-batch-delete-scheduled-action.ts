import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionBatchDeleteScheduledAction = os.getActionBatchDeleteScheduledAction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionBatchDeleteScheduledAction = os.postActionBatchDeleteScheduledAction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
