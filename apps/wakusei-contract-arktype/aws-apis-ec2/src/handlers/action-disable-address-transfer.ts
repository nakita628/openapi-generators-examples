import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisableAddressTransfer = os.getActionDisableAddressTransfer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDisableAddressTransfer = os.postActionDisableAddressTransfer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
