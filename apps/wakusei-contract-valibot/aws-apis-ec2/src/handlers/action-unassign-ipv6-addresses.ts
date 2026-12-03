import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUnassignIpv6Addresses = os.getActionUnassignIpv6Addresses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUnassignIpv6Addresses = os.postActionUnassignIpv6Addresses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
