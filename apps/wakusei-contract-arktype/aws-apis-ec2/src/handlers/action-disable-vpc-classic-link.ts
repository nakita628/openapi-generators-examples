import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisableVpcClassicLink = os.getActionDisableVpcClassicLink.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDisableVpcClassicLink = os.postActionDisableVpcClassicLink.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
