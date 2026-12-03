import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteTransitGateway = os.getActionDeleteTransitGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteTransitGateway = os.postActionDeleteTransitGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
