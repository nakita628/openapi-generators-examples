import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postVendorAddons = os.postVendorAddons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVendorAppsAddonIdLogscollector = os.getVendorAppsAddonIdLogscollector.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVendorApps = os.getVendorApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVendorAppsAddonId = os.getVendorAppsAddonId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putVendorAppsAddonId = os.putVendorAppsAddonId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVendorAppsAddonIdConsumptions = os.postVendorAppsAddonIdConsumptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putVendorAppsAddonIdMigrationCallback =
  os.putVendorAppsAddonIdMigrationCallback.handler(async ({ input }) => { throw new Error('Not implemented') })
