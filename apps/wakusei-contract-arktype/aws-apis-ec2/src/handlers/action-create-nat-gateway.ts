import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateNatGateway = os.getActionCreateNatGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateNatGateway = os.postActionCreateNatGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
