import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyScheduledAction = os.getActionModifyScheduledAction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyScheduledAction = os.postActionModifyScheduledAction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
