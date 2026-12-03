import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRoles = os.getRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRoles = os.postRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRolesRoleGid = os.getRolesRoleGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRolesRoleGid = os.putRolesRoleGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRolesRoleGid = os.deleteRolesRoleGid.handler(async ({ input }) => { throw new Error('Not implemented') })
