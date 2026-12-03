import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSalesReverb = os.getSalesReverb.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSalesSeller = os.getSalesSeller.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSalesSaleIdListings = os.postSalesSaleIdListings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSalesSaleIdListings = os.deleteSalesSaleIdListings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSalesSlug = os.getSalesSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
