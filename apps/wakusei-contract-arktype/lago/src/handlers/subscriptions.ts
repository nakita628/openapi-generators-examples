import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSubscriptions = os.getSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubscriptions = os.postSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsExternalId = os.getSubscriptionsExternalId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSubscriptionsExternalId = os.putSubscriptionsExternalId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSubscriptionsExternalId = os.deleteSubscriptionsExternalId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSubscriptionsExternalIdLifetimeUsage =
  os.getSubscriptionsExternalIdLifetimeUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSubscriptionsExternalIdLifetimeUsage =
  os.putSubscriptionsExternalIdLifetimeUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsExternalIdAlerts = os.getSubscriptionsExternalIdAlerts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSubscriptionsExternalIdAlerts = os.postSubscriptionsExternalIdAlerts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSubscriptionsExternalIdAlerts = os.deleteSubscriptionsExternalIdAlerts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSubscriptionsExternalIdAlertsCode = os.getSubscriptionsExternalIdAlertsCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSubscriptionsExternalIdAlertsCode = os.putSubscriptionsExternalIdAlertsCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSubscriptionsExternalIdAlertsCode =
  os.deleteSubscriptionsExternalIdAlertsCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsExternalIdEntitlements =
  os.getSubscriptionsExternalIdEntitlements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSubscriptionsExternalIdEntitlements =
  os.patchSubscriptionsExternalIdEntitlements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSubscriptionsExternalIdEntitlementsFeatureCode =
  os.deleteSubscriptionsExternalIdEntitlementsFeatureCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSubscriptionsExternalIdEntitlementsFeatureCodePrivilegesPrivilegeCode =
  os.deleteSubscriptionsExternalIdEntitlementsFeatureCodePrivilegesPrivilegeCode.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSubscriptionsExternalIdFixedCharges =
  os.getSubscriptionsExternalIdFixedCharges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsExternalIdCharges = os.getSubscriptionsExternalIdCharges.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSubscriptionsExternalIdChargesChargeCode =
  os.getSubscriptionsExternalIdChargesChargeCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSubscriptionsExternalIdChargesChargeCode =
  os.putSubscriptionsExternalIdChargesChargeCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsExternalIdChargesChargeCodeFilters =
  os.getSubscriptionsExternalIdChargesChargeCodeFilters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubscriptionsExternalIdChargesChargeCodeFilters =
  os.postSubscriptionsExternalIdChargesChargeCodeFilters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsExternalIdChargesChargeCodeFiltersFilterId =
  os.getSubscriptionsExternalIdChargesChargeCodeFiltersFilterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSubscriptionsExternalIdChargesChargeCodeFiltersFilterId =
  os.putSubscriptionsExternalIdChargesChargeCodeFiltersFilterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSubscriptionsExternalIdChargesChargeCodeFiltersFilterId =
  os.deleteSubscriptionsExternalIdChargesChargeCodeFiltersFilterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsExternalIdFixedChargesFixedChargeCode =
  os.getSubscriptionsExternalIdFixedChargesFixedChargeCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSubscriptionsExternalIdFixedChargesFixedChargeCode =
  os.putSubscriptionsExternalIdFixedChargesFixedChargeCode.handler(async ({ input }) => { throw new Error('Not implemented') })
