import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPlans = os.getPlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPlans = os.postPlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlansCode = os.getPlansCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPlansCode = os.putPlansCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePlansCode = os.deletePlansCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlansCodeEntitlements = os.getPlansCodeEntitlements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPlansCodeEntitlements = os.postPlansCodeEntitlements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPlansCodeEntitlements = os.patchPlansCodeEntitlements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPlansCodeEntitlementsFeatureCode = os.getPlansCodeEntitlementsFeatureCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePlansCodeEntitlementsFeatureCode =
  os.deletePlansCodeEntitlementsFeatureCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePlansCodeEntitlementsFeatureCodePrivilegesPrivilegeCode =
  os.deletePlansCodeEntitlementsFeatureCodePrivilegesPrivilegeCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPlansCodeMetadata = os.postPlansCodeMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePlansCodeMetadata = os.deletePlansCodeMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPlansCodeMetadata = os.patchPlansCodeMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePlansCodeMetadataKey = os.deletePlansCodeMetadataKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPlansCodeCharges = os.getPlansCodeCharges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPlansCodeCharges = os.postPlansCodeCharges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlansCodeChargesChargeCode = os.getPlansCodeChargesChargeCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPlansCodeChargesChargeCode = os.putPlansCodeChargesChargeCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePlansCodeChargesChargeCode = os.deletePlansCodeChargesChargeCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPlansCodeChargesChargeCodeFilters = os.getPlansCodeChargesChargeCodeFilters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPlansCodeChargesChargeCodeFilters =
  os.postPlansCodeChargesChargeCodeFilters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlansCodeChargesChargeCodeFiltersFilterId =
  os.getPlansCodeChargesChargeCodeFiltersFilterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPlansCodeChargesChargeCodeFiltersFilterId =
  os.putPlansCodeChargesChargeCodeFiltersFilterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePlansCodeChargesChargeCodeFiltersFilterId =
  os.deletePlansCodeChargesChargeCodeFiltersFilterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlansCodeFixedCharges = os.getPlansCodeFixedCharges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPlansCodeFixedCharges = os.postPlansCodeFixedCharges.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPlansCodeFixedChargesFixedChargeCode =
  os.getPlansCodeFixedChargesFixedChargeCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPlansCodeFixedChargesFixedChargeCode =
  os.putPlansCodeFixedChargesFixedChargeCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePlansCodeFixedChargesFixedChargeCode =
  os.deletePlansCodeFixedChargesFixedChargeCode.handler(async ({ input }) => { throw new Error('Not implemented') })
