import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateInternetGateway = os.getActionCreateInternetGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateInternetGateway = os.postActionCreateInternetGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
