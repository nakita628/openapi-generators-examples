import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrganizationRoles = os.getOrganizationRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationRoles = os.postOrganizationRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrganizationRolesOrganizationRoleId =
  os.getOrganizationRolesOrganizationRoleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOrganizationRolesOrganizationRoleId =
  os.deleteOrganizationRolesOrganizationRoleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOrganizationRolesOrganizationRoleId =
  os.patchOrganizationRolesOrganizationRoleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrganizationRolesOrganizationRoleIdPermissionsPermissionId =
  os.postOrganizationRolesOrganizationRoleIdPermissionsPermissionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOrganizationRolesOrganizationRoleIdPermissionsPermissionId =
  os.deleteOrganizationRolesOrganizationRoleIdPermissionsPermissionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
