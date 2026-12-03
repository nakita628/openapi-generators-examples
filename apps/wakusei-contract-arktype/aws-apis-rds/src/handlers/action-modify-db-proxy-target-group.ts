import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyDBProxyTargetGroup = os.getActionModifyDBProxyTargetGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyDBProxyTargetGroup = os.postActionModifyDBProxyTargetGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
