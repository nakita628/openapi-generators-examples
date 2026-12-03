import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getClientRoles = os.getClientRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClientRoles = os.postClientRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClientRolesId = os.getClientRolesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putClientRolesId = os.putClientRolesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchClientRolesId = os.patchClientRolesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClientRolesIdNotify = os.postClientRolesIdNotify.handler(async ({ input }) => { throw new Error('Not implemented') })
