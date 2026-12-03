import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPermissions = os.postPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePermissions = os.deletePermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
