import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteOpenIDConnectProvider = os.getActionDeleteOpenIDConnectProvider.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteOpenIDConnectProvider =
  os.postActionDeleteOpenIDConnectProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
