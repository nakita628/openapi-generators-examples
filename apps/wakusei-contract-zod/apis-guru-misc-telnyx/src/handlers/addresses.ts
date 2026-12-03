import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAddresses = os.getAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAddresses = os.postAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAddressesActionsValidate = os.postAddressesActionsValidate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAddressesId = os.getAddressesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAddressesId = os.deleteAddressesId.handler(async ({ input }) => { throw new Error('Not implemented') })
