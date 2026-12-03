import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPermissions = os.getPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPermissionsId = os.getPermissionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
