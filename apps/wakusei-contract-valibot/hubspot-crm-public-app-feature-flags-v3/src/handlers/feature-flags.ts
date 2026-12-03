import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFeatureFlags202609AppIdFlagsAll = os.getFeatureFlags202609AppIdFlagsAll.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFeatureFlags202609AppIdFlagsFlagName =
  os.getFeatureFlags202609AppIdFlagsFlagName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFeatureFlags202609AppIdFlagsFlagName =
  os.putFeatureFlags202609AppIdFlagsFlagName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFeatureFlags202609AppIdFlagsFlagName =
  os.deleteFeatureFlags202609AppIdFlagsFlagName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFeatureFlags202609AppIdFlagsFlagNamePortals =
  os.getFeatureFlags202609AppIdFlagsFlagNamePortals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFeatureFlags202609AppIdFlagsFlagNamePortalsBatchDelete =
  os.postFeatureFlags202609AppIdFlagsFlagNamePortalsBatchDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFeatureFlags202609AppIdFlagsFlagNamePortalsBatchUpsert =
  os.postFeatureFlags202609AppIdFlagsFlagNamePortalsBatchUpsert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId =
  os.getFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId =
  os.putFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId =
  os.deleteFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId.handler(async ({ input }) => { throw new Error('Not implemented') })
