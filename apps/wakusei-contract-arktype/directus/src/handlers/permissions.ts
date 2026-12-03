import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPermissions = os.getPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPermissions = os.postPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePermissions = os.deletePermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPermissions = os.patchPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPermissionsMe = os.getPermissionsMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPermissionsId = os.getPermissionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePermissionsId = os.deletePermissionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPermissionsId = os.patchPermissionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
