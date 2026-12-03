import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCatalogs = os.getCatalogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCatalogs = os.postCatalogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCatalogsCatalogName = os.getCatalogsCatalogName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCatalogsCatalogName = os.putCatalogsCatalogName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCatalogsCatalogName = os.deleteCatalogsCatalogName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCatalogsCatalogNameCatalogRoles = os.getCatalogsCatalogNameCatalogRoles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCatalogsCatalogNameCatalogRoles = os.postCatalogsCatalogNameCatalogRoles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCatalogsCatalogNameCatalogRolesCatalogRoleName =
  os.getCatalogsCatalogNameCatalogRolesCatalogRoleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCatalogsCatalogNameCatalogRolesCatalogRoleName =
  os.putCatalogsCatalogNameCatalogRolesCatalogRoleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCatalogsCatalogNameCatalogRolesCatalogRoleName =
  os.deleteCatalogsCatalogNameCatalogRolesCatalogRoleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRoles =
  os.getCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRoles.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants =
  os.getCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants =
  os.postCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants =
  os.putCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants.handler(async ({ input }) => { throw new Error('Not implemented') })
