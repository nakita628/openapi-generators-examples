import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeregisterDBProxyTargets = os.getActionDeregisterDBProxyTargets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeregisterDBProxyTargets = os.postActionDeregisterDBProxyTargets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
