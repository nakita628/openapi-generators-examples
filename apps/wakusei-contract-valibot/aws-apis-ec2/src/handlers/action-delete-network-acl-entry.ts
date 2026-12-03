import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteNetworkAclEntry = os.getActionDeleteNetworkAclEntry.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteNetworkAclEntry = os.postActionDeleteNetworkAclEntry.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
