import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAddresses = os.getAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAddresses = os.postAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAddressesAddress = os.deleteAddressesAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAddressesAddressKeys = os.getAddressesAddressKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAddressesAddressKeys = os.postAddressesAddressKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAddressesAddressKeysKey = os.getAddressesAddressKeysKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAddressesAddressKeysKey = os.putAddressesAddressKeysKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAddressesAddressKeysKey = os.deleteAddressesAddressKeysKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
