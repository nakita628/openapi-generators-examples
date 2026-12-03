import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeregisterTargets = os.getActionDeregisterTargets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeregisterTargets = os.postActionDeregisterTargets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
