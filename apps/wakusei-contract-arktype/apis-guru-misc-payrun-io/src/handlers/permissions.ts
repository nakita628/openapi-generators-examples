import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPermissions = os.getPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPermissions = os.postPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPermissionsTagTagId = os.getPermissionsTagTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPermissionsTags = os.getPermissionsTags.handler(async ({ input }) => { throw new Error('Not implemented') })
