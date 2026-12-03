import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetFederationToken = os.getActionGetFederationToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetFederationToken = os.postActionGetFederationToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
