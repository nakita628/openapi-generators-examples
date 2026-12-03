import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionResetAddressAttribute = os.getActionResetAddressAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionResetAddressAttribute = os.postActionResetAddressAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
