import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCancelUpdateStack = os.getActionCancelUpdateStack.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCancelUpdateStack = os.postActionCancelUpdateStack.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
