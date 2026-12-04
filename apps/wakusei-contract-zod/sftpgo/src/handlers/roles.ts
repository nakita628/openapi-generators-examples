import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRoles = os.getRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRoles = os.postRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRolesName = os.getRolesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRolesName = os.putRolesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRolesName = os.deleteRolesName.handler(async ({ input }) => { throw new Error('Not implemented') })
