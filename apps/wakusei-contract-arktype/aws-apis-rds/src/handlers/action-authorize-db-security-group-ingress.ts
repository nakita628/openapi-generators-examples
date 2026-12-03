import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAuthorizeDBSecurityGroupIngress =
  os.getActionAuthorizeDBSecurityGroupIngress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAuthorizeDBSecurityGroupIngress =
  os.postActionAuthorizeDBSecurityGroupIngress.handler(async ({ input }) => { throw new Error('Not implemented') })
