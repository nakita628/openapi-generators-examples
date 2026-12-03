import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAutocompleteAddresses = os.getAutocompleteAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAutocompleteAddressesAddressGbr = os.getAutocompleteAddressesAddressGbr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAutocompleteAddressesAddressUsa = os.getAutocompleteAddressesAddressUsa.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
