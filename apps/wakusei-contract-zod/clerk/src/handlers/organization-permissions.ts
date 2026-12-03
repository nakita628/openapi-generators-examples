import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrganizationPermissions = os.getOrganizationPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrganizationPermissions = os.postOrganizationPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrganizationPermissionsPermissionId =
  os.getOrganizationPermissionsPermissionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOrganizationPermissionsPermissionId =
  os.deleteOrganizationPermissionsPermissionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOrganizationPermissionsPermissionId =
  os.patchOrganizationPermissionsPermissionId.handler(async ({ input }) => { throw new Error('Not implemented') })
