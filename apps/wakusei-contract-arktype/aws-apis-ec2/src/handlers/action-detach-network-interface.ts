import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDetachNetworkInterface = os.getActionDetachNetworkInterface.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDetachNetworkInterface = os.postActionDetachNetworkInterface.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
