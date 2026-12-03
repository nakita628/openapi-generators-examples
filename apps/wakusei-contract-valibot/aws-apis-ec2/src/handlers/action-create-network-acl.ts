import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateNetworkAcl = os.getActionCreateNetworkAcl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateNetworkAcl = os.postActionCreateNetworkAcl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
