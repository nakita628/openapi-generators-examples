import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPutLifecycleHook = os.getActionPutLifecycleHook.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionPutLifecycleHook = os.postActionPutLifecycleHook.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
