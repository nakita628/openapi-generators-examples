import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCompleteLifecycleAction = os.getActionCompleteLifecycleAction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCompleteLifecycleAction = os.postActionCompleteLifecycleAction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
