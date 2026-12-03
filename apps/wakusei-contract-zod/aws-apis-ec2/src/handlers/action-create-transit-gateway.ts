import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateTransitGateway = os.getActionCreateTransitGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateTransitGateway = os.postActionCreateTransitGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
