import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRevokeSecurityGroupEgress = os.getActionRevokeSecurityGroupEgress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRevokeSecurityGroupEgress = os.postActionRevokeSecurityGroupEgress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
