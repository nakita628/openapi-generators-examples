import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAttachClassicLinkVpc = os.getActionAttachClassicLinkVpc.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAttachClassicLinkVpc = os.postActionAttachClassicLinkVpc.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
