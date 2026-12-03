import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteDhcpOptions = os.getActionDeleteDhcpOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteDhcpOptions = os.postActionDeleteDhcpOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
