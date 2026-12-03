import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Products = os.getV1Products.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountListSubscribers = os.getV1AccountListSubscribers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AccountRegister = os.postV1AccountRegister.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AccountUnregister = os.postV1AccountUnregister.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CustomerListPurchasableOffers = os.getV1CustomerListPurchasableOffers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1CustomerListPurchasableSkus = os.getV1CustomerListPurchasableSkus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CustomerProvisionCloudIdentity = os.postV1CustomerProvisionCloudIdentity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1EntitlementLookupOffer = os.getV1EntitlementLookupOffer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameActivate = os.postV1NameActivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCancel = os.postV1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameChangeOffer = os.postV1NameChangeOffer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameChangeParameters = os.postV1NameChangeParameters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1NameChangeRenewalSettings = os.postV1NameChangeRenewalSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1NameRun = os.postV1NameRun.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameStartPaidService = os.postV1NameStartPaidService.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1NameSuspend = os.postV1NameSuspend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentChannelPartnerLinks = os.getV1ParentChannelPartnerLinks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentChannelPartnerLinks = os.postV1ParentChannelPartnerLinks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentChannelPartnerRepricingConfigs =
  os.getV1ParentChannelPartnerRepricingConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentChannelPartnerRepricingConfigs =
  os.postV1ParentChannelPartnerRepricingConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentCustomerRepricingConfigs = os.getV1ParentCustomerRepricingConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentCustomerRepricingConfigs = os.postV1ParentCustomerRepricingConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentCustomers = os.getV1ParentCustomers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentCustomers = os.postV1ParentCustomers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentCustomersImport = os.postV1ParentCustomersImport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentEntitlements = os.getV1ParentEntitlements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentEntitlements = os.postV1ParentEntitlements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentOffers = os.getV1ParentOffers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentReports = os.getV1ParentReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentSkus = os.getV1ParentSkus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentCheckCloudIdentityAccountsExist =
  os.postV1ParentCheckCloudIdentityAccountsExist.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentListEntitlementChanges = os.getV1ParentListEntitlementChanges.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentListTransferableOffers = os.postV1ParentListTransferableOffers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentListTransferableSkus = os.postV1ParentListTransferableSkus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentTransferEntitlements = os.postV1ParentTransferEntitlements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentTransferEntitlementsToGoogle =
  os.postV1ParentTransferEntitlementsToGoogle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ReportJobFetchReportResults = os.postV1ReportJobFetchReportResults.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
