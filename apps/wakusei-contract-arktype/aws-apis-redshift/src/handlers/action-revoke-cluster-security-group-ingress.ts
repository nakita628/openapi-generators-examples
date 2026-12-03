import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRevokeClusterSecurityGroupIngress =
  os.getActionRevokeClusterSecurityGroupIngress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRevokeClusterSecurityGroupIngress =
  os.postActionRevokeClusterSecurityGroupIngress.handler(async ({ input }) => { throw new Error('Not implemented') })
