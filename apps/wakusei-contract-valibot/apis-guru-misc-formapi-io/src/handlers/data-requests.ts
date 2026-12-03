import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDataRequestsDataRequestId = os.getDataRequestsDataRequestId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDataRequestsDataRequestId = os.putDataRequestsDataRequestId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDataRequestsDataRequestIdTokens = os.postDataRequestsDataRequestIdTokens.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
