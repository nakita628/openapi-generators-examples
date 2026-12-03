import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRevokeCacheSecurityGroupIngress =
  os.getActionRevokeCacheSecurityGroupIngress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRevokeCacheSecurityGroupIngress =
  os.postActionRevokeCacheSecurityGroupIngress.handler(async ({ input }) => { throw new Error('Not implemented') })
