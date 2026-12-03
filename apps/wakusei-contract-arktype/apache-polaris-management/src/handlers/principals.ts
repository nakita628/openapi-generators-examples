import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPrincipals = os.getPrincipals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPrincipals = os.postPrincipals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrincipalsPrincipalName = os.getPrincipalsPrincipalName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPrincipalsPrincipalName = os.putPrincipalsPrincipalName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePrincipalsPrincipalName = os.deletePrincipalsPrincipalName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPrincipalsPrincipalNameRotate = os.postPrincipalsPrincipalNameRotate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPrincipalsPrincipalNameReset = os.postPrincipalsPrincipalNameReset.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPrincipalsPrincipalNamePrincipalRoles =
  os.getPrincipalsPrincipalNamePrincipalRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPrincipalsPrincipalNamePrincipalRoles =
  os.putPrincipalsPrincipalNamePrincipalRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePrincipalsPrincipalNamePrincipalRolesPrincipalRoleName =
  os.deletePrincipalsPrincipalNamePrincipalRolesPrincipalRoleName.handler(async ({ input }) => { throw new Error('Not implemented') })
