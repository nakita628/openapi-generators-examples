import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAddressesAddress = os.getAddressesAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAddressesAddressExtended = os.getAddressesAddressExtended.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAddressesAddressTotal = os.getAddressesAddressTotal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAddressesAddressUtxos = os.getAddressesAddressUtxos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAddressesAddressUtxosAsset = os.getAddressesAddressUtxosAsset.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAddressesAddressTxs = os.getAddressesAddressTxs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAddressesAddressTransactions = os.getAddressesAddressTransactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
