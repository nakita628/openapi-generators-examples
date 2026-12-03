import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAuthorizeSecurityGroupEgress =
  os.getActionAuthorizeSecurityGroupEgress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAuthorizeSecurityGroupEgress =
  os.postActionAuthorizeSecurityGroupEgress.handler(async ({ input }) => { throw new Error('Not implemented') })
