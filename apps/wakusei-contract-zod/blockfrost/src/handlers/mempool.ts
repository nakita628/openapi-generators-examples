import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMempool = os.getMempool.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMempoolHash = os.getMempoolHash.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMempoolAddressesAddress = os.getMempoolAddressesAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
