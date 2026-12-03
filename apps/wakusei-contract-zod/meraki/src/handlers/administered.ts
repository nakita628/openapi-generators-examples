import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAdministeredIdentitiesMe = os.getAdministeredIdentitiesMe.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdministeredIdentitiesMeApiKeys = os.getAdministeredIdentitiesMeApiKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdministeredIdentitiesMeApiKeysGenerate =
  os.postAdministeredIdentitiesMeApiKeysGenerate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdministeredIdentitiesMeApiKeysSuffixRevoke =
  os.postAdministeredIdentitiesMeApiKeysSuffixRevoke.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdministeredLicensingSubscriptionEntitlements =
  os.getAdministeredLicensingSubscriptionEntitlements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdministeredLicensingSubscriptionSubscriptions =
  os.getAdministeredLicensingSubscriptionSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdministeredLicensingSubscriptionSubscriptionsClaim =
  os.postAdministeredLicensingSubscriptionSubscriptionsClaim.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdministeredLicensingSubscriptionSubscriptionsClaimKeyValidate =
  os.postAdministeredLicensingSubscriptionSubscriptionsClaimKeyValidate.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getAdministeredLicensingSubscriptionSubscriptionsComplianceStatuses =
  os.getAdministeredLicensingSubscriptionSubscriptionsComplianceStatuses.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postAdministeredLicensingSubscriptionSubscriptionsSubscriptionIdBind =
  os.postAdministeredLicensingSubscriptionSubscriptionsSubscriptionIdBind.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
