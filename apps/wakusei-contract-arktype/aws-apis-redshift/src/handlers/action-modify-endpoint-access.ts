import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyEndpointAccess = os.getActionModifyEndpointAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyEndpointAccess = os.postActionModifyEndpointAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
