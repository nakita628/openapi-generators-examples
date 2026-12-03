import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDetachClassicLinkVpc = os.getActionDetachClassicLinkVpc.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDetachClassicLinkVpc = os.postActionDetachClassicLinkVpc.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
