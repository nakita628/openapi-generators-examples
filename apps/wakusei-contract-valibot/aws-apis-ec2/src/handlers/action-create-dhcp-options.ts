import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateDhcpOptions = os.getActionCreateDhcpOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateDhcpOptions = os.postActionCreateDhcpOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
