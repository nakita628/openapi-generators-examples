import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPartnerCustomerCreate = os.postPartnerCustomerCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPartnerCustomerGet = os.postPartnerCustomerGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPartnerCustomerEnable = os.postPartnerCustomerEnable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPartnerCustomerRemove = os.postPartnerCustomerRemove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPartnerCustomerOauthInstitutionsGet =
  os.postPartnerCustomerOauthInstitutionsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
