import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAuthorizeCacheSecurityGroupIngress =
  os.getActionAuthorizeCacheSecurityGroupIngress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAuthorizeCacheSecurityGroupIngress =
  os.postActionAuthorizeCacheSecurityGroupIngress.handler(async ({ input }) => { throw new Error('Not implemented') })
