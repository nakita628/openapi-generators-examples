import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteNetworkInterface = os.getActionDeleteNetworkInterface.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteNetworkInterface = os.postActionDeleteNetworkInterface.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
