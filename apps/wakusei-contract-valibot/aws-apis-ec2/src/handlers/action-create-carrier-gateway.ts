import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateCarrierGateway = os.getActionCreateCarrierGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateCarrierGateway = os.postActionCreateCarrierGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
