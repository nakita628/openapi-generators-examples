import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetContextKeysForPrincipalPolicy =
  os.getActionGetContextKeysForPrincipalPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetContextKeysForPrincipalPolicy =
  os.postActionGetContextKeysForPrincipalPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
