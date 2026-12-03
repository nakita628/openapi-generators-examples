import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyIpamResourceCidr = os.getActionModifyIpamResourceCidr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyIpamResourceCidr = os.postActionModifyIpamResourceCidr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
