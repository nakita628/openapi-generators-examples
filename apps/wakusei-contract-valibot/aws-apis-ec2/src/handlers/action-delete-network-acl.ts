import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteNetworkAcl = os.getActionDeleteNetworkAcl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteNetworkAcl = os.postActionDeleteNetworkAcl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
