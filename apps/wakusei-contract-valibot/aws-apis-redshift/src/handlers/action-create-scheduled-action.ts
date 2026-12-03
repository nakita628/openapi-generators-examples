import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateScheduledAction = os.getActionCreateScheduledAction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateScheduledAction = os.postActionCreateScheduledAction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
