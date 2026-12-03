import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateOpenIDConnectProviderThumbprint =
  os.getActionUpdateOpenIDConnectProviderThumbprint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionUpdateOpenIDConnectProviderThumbprint =
  os.postActionUpdateOpenIDConnectProviderThumbprint.handler(async ({ input }) => { throw new Error('Not implemented') })
