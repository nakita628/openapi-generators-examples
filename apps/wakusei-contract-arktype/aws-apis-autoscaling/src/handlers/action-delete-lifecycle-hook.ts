import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteLifecycleHook = os.getActionDeleteLifecycleHook.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteLifecycleHook = os.postActionDeleteLifecycleHook.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
