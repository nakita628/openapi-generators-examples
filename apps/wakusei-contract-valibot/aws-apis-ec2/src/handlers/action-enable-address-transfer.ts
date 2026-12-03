import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionEnableAddressTransfer = os.getActionEnableAddressTransfer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionEnableAddressTransfer = os.postActionEnableAddressTransfer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
