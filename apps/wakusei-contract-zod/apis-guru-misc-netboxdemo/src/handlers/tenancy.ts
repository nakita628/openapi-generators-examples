import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTenancyTenantGroups = os.getTenancyTenantGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTenancyTenantGroups = os.postTenancyTenantGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTenancyTenantGroupsId = os.getTenancyTenantGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTenancyTenantGroupsId = os.putTenancyTenantGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTenancyTenantGroupsId = os.deleteTenancyTenantGroupsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchTenancyTenantGroupsId = os.patchTenancyTenantGroupsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTenancyTenants = os.getTenancyTenants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTenancyTenants = os.postTenancyTenants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTenancyTenantsId = os.getTenancyTenantsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTenancyTenantsId = os.putTenancyTenantsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTenancyTenantsId = os.deleteTenancyTenantsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTenancyTenantsId = os.patchTenancyTenantsId.handler(async ({ input }) => { throw new Error('Not implemented') })
