import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRemoveClientIDFromOpenIDConnectProvider =
  os.getActionRemoveClientIDFromOpenIDConnectProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRemoveClientIDFromOpenIDConnectProvider =
  os.postActionRemoveClientIDFromOpenIDConnectProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
