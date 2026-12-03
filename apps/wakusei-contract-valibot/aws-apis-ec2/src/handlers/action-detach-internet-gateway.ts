import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDetachInternetGateway = os.getActionDetachInternetGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDetachInternetGateway = os.postActionDetachInternetGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
