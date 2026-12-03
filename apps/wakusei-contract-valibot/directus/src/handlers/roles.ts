import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRoles = os.getRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRoles = os.postRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRoles = os.deleteRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRoles = os.patchRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRolesId = os.getRolesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRolesId = os.deleteRolesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRolesId = os.patchRolesId.handler(async ({ input }) => { throw new Error('Not implemented') })
