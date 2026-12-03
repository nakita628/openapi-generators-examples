import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMerchantsMerchantIdGeneratePaymentsAppBoardingToken =
  os.postMerchantsMerchantIdGeneratePaymentsAppBoardingToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMerchantsMerchantIdPaymentsApps = os.getMerchantsMerchantIdPaymentsApps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMerchantsMerchantIdPaymentsAppsInstallationIdRevoke =
  os.postMerchantsMerchantIdPaymentsAppsInstallationIdRevoke.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMerchantsMerchantIdStoresStoreIdGeneratePaymentsAppBoardingToken =
  os.postMerchantsMerchantIdStoresStoreIdGeneratePaymentsAppBoardingToken.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getMerchantsMerchantIdStoresStoreIdPaymentsApps =
  os.getMerchantsMerchantIdStoresStoreIdPaymentsApps.handler(async ({ input }) => { throw new Error('Not implemented') })
