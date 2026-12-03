import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionStopStackSetOperation = os.getActionStopStackSetOperation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionStopStackSetOperation = os.postActionStopStackSetOperation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
