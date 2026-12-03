import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDecodeAuthorizationMessage = os.getActionDecodeAuthorizationMessage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDecodeAuthorizationMessage = os.postActionDecodeAuthorizationMessage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
