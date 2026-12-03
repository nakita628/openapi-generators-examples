import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteInternetGateway = os.getActionDeleteInternetGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteInternetGateway = os.postActionDeleteInternetGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
