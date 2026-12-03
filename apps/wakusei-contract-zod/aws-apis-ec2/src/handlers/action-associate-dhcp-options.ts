import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAssociateDhcpOptions = os.getActionAssociateDhcpOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAssociateDhcpOptions = os.postActionAssociateDhcpOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
