import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyAddressAttribute = os.getActionModifyAddressAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyAddressAttribute = os.postActionModifyAddressAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
