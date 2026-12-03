import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateOpenIDConnectProvider = os.getActionCreateOpenIDConnectProvider.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateOpenIDConnectProvider =
  os.postActionCreateOpenIDConnectProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
