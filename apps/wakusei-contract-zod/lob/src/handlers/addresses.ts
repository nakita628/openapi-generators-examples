import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAddresses = os.getAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAddresses = os.postAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAddressesAdrId = os.getAddressesAdrId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAddressesAdrId = os.deleteAddressesAdrId.handler(async ({ input }) => { throw new Error('Not implemented') })
