import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRoleSets = os.getRoleSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRoleSets = os.postRoleSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRoleSetsRoleSetKeyOrId = os.getRoleSetsRoleSetKeyOrId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchRoleSetsRoleSetKeyOrId = os.patchRoleSetsRoleSetKeyOrId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRoleSetsRoleSetKeyOrIdReplace = os.postRoleSetsRoleSetKeyOrIdReplace.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRoleSetsRoleSetKeyOrIdRoles = os.postRoleSetsRoleSetKeyOrIdRoles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRoleSetsRoleSetKeyOrIdRolesReplace =
  os.postRoleSetsRoleSetKeyOrIdRolesReplace.handler(async ({ input }) => { throw new Error('Not implemented') })
