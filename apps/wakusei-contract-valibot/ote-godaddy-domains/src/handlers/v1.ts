import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Domains = os.getV1Domains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DomainsAgreements = os.getV1DomainsAgreements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DomainsAvailable = os.getV1DomainsAvailable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DomainsAvailable = os.postV1DomainsAvailable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DomainsContactsValidate = os.postV1DomainsContactsValidate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DomainsPurchase = os.postV1DomainsPurchase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DomainsPurchaseSchemaTld = os.getV1DomainsPurchaseSchemaTld.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DomainsPurchaseValidate = os.postV1DomainsPurchaseValidate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1DomainsSuggest = os.getV1DomainsSuggest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DomainsTlds = os.getV1DomainsTlds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DomainsDomain = os.getV1DomainsDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1DomainsDomain = os.deleteV1DomainsDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1DomainsDomain = os.patchV1DomainsDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1DomainsDomainContacts = os.patchV1DomainsDomainContacts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1DomainsDomainPrivacy = os.deleteV1DomainsDomainPrivacy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DomainsDomainPrivacyPurchase = os.postV1DomainsDomainPrivacyPurchase.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1DomainsDomainRecords = os.putV1DomainsDomainRecords.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1DomainsDomainRecords = os.patchV1DomainsDomainRecords.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1DomainsDomainRecordsType = os.putV1DomainsDomainRecordsType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1DomainsDomainRecordsTypeName = os.getV1DomainsDomainRecordsTypeName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1DomainsDomainRecordsTypeName = os.putV1DomainsDomainRecordsTypeName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1DomainsDomainRecordsTypeName = os.deleteV1DomainsDomainRecordsTypeName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DomainsDomainRenew = os.postV1DomainsDomainRenew.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DomainsDomainTransfer = os.postV1DomainsDomainTransfer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DomainsDomainVerifyRegistrantEmail =
  os.postV1DomainsDomainVerifyRegistrantEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
