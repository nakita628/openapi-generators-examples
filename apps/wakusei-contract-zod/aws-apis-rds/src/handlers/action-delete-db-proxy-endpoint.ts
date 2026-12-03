import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteDBProxyEndpoint = os.getActionDeleteDBProxyEndpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteDBProxyEndpoint = os.postActionDeleteDBProxyEndpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
