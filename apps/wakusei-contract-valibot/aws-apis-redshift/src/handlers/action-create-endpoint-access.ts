import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateEndpointAccess = os.getActionCreateEndpointAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateEndpointAccess = os.postActionCreateEndpointAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
