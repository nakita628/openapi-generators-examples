import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAuthorizeSecurityGroupIngress =
  os.getActionAuthorizeSecurityGroupIngress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAuthorizeSecurityGroupIngress =
  os.postActionAuthorizeSecurityGroupIngress.handler(async ({ input }) => { throw new Error('Not implemented') })
