import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV0CustomersCustomerIdCustomColumns =
  os.getV0CustomersCustomerIdCustomColumns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV0CustomersCustomerIdSearchAds360Search =
  os.postV0CustomersCustomerIdSearchAds360Search.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV0CustomersCustomerIdSearchAds360SearchStream =
  os.postV0CustomersCustomerIdSearchAds360SearchStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV0SearchAds360FieldsSearch = os.postV0SearchAds360FieldsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV0ResourceName = os.getV0ResourceName.handler(async ({ input }) => { throw new Error('Not implemented') })
