import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRoles = os.getRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRoles = os.postRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRolesRoleName = os.getRolesRoleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRolesRoleName = os.deleteRolesRoleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRolesRoleName = os.patchRolesRoleName.handler(async ({ input }) => { throw new Error('Not implemented') })
