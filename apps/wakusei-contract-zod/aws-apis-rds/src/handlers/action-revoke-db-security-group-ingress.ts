import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRevokeDBSecurityGroupIngress =
  os.getActionRevokeDBSecurityGroupIngress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRevokeDBSecurityGroupIngress =
  os.postActionRevokeDBSecurityGroupIngress.handler(async ({ input }) => { throw new Error('Not implemented') })
