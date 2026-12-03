import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRevokeSecurityGroupIngress = os.getActionRevokeSecurityGroupIngress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRevokeSecurityGroupIngress = os.postActionRevokeSecurityGroupIngress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
