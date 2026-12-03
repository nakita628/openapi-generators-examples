import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getContactAddresses = os.getContactAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactAddresses = os.postContactAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactAddressesId = os.getContactAddressesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putContactAddressesId = os.putContactAddressesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchContactAddressesId = os.patchContactAddressesId.handler(async ({ input }) => { throw new Error('Not implemented') })
