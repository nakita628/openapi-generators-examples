import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAttachInternetGateway = os.getActionAttachInternetGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAttachInternetGateway = os.postActionAttachInternetGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
