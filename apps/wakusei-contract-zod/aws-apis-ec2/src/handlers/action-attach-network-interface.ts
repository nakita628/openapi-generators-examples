import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAttachNetworkInterface = os.getActionAttachNetworkInterface.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAttachNetworkInterface = os.postActionAttachNetworkInterface.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
