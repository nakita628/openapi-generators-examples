import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionEnableVpcClassicLink = os.getActionEnableVpcClassicLink.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionEnableVpcClassicLink = os.postActionEnableVpcClassicLink.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
