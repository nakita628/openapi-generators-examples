import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteScheduledAction = os.getActionDeleteScheduledAction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteScheduledAction = os.postActionDeleteScheduledAction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
