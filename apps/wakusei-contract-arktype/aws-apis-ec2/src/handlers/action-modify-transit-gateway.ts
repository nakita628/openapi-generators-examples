import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyTransitGateway = os.getActionModifyTransitGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyTransitGateway = os.postActionModifyTransitGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
