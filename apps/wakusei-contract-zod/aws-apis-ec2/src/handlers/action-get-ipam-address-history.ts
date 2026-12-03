import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetIpamAddressHistory = os.getActionGetIpamAddressHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetIpamAddressHistory = os.postActionGetIpamAddressHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
