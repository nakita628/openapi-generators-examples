import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAuthorizeEndpointAccess = os.getActionAuthorizeEndpointAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAuthorizeEndpointAccess = os.postActionAuthorizeEndpointAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
