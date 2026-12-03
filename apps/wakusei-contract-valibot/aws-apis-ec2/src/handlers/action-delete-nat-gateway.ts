import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteNatGateway = os.getActionDeleteNatGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteNatGateway = os.postActionDeleteNatGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
