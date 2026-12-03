import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRoles = os.getRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRoles = os.postRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRolesRoleId = os.getRolesRoleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRolesRoleId = os.deleteRolesRoleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRolesRoleId = os.patchRolesRoleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRolesRoleIdMembers = os.getRolesRoleIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRolesRoleIdMembers = os.postRolesRoleIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRolesRoleIdMembersMemberId = os.deleteRolesRoleIdMembersMemberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
