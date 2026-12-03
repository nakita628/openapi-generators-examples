import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateDBProxyEndpoint = os.getActionCreateDBProxyEndpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateDBProxyEndpoint = os.postActionCreateDBProxyEndpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
