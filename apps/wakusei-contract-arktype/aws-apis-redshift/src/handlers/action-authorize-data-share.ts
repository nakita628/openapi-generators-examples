import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAuthorizeDataShare = os.getActionAuthorizeDataShare.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAuthorizeDataShare = os.postActionAuthorizeDataShare.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
