import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIpAddresses = os.getIpAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIpAddressesExavaultReserved = os.getIpAddressesExavaultReserved.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIpAddressesReserved = os.getIpAddressesReserved.handler(async ({ input }) => { throw new Error('Not implemented') })
