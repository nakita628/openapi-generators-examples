import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAddClientIDToOpenIDConnectProvider =
  os.getActionAddClientIDToOpenIDConnectProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAddClientIDToOpenIDConnectProvider =
  os.postActionAddClientIDToOpenIDConnectProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
