import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const deleteV1AftermarketListings = os.deleteV1AftermarketListings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AftermarketListingsExpiry = os.postV1AftermarketListingsExpiry.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
