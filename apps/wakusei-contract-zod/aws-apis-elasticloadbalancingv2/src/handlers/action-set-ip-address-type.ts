import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSetIpAddressType = os.getActionSetIpAddressType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionSetIpAddressType = os.postActionSetIpAddressType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
