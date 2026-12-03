import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetEndpointAttributes = os.getActionGetEndpointAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetEndpointAttributes = os.postActionGetEndpointAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
