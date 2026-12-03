import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyDBProxyEndpoint = os.getActionModifyDBProxyEndpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyDBProxyEndpoint = os.postActionModifyDBProxyEndpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
