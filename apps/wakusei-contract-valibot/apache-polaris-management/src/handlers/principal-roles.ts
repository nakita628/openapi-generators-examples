import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPrincipalRoles = os.getPrincipalRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPrincipalRoles = os.postPrincipalRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrincipalRolesPrincipalRoleName = os.getPrincipalRolesPrincipalRoleName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPrincipalRolesPrincipalRoleName = os.putPrincipalRolesPrincipalRoleName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePrincipalRolesPrincipalRoleName =
  os.deletePrincipalRolesPrincipalRoleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrincipalRolesPrincipalRoleNamePrincipals =
  os.getPrincipalRolesPrincipalRoleNamePrincipals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrincipalRolesPrincipalRoleNameCatalogRolesCatalogName =
  os.getPrincipalRolesPrincipalRoleNameCatalogRolesCatalogName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPrincipalRolesPrincipalRoleNameCatalogRolesCatalogName =
  os.putPrincipalRolesPrincipalRoleNameCatalogRolesCatalogName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameCatalogRoleName =
  os.deletePrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameCatalogRoleName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
